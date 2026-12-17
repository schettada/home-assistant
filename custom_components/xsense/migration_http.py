"""Admin-only migration endpoints using Home Assistant registry APIs."""

from __future__ import annotations

import asyncio
import hashlib
from copy import deepcopy
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import (
    HomeAssistantView,
    StaticPathConfig,
    require_admin,
)
from homeassistant.config import AUTOMATION_CONFIG_PATH, async_hass_config_yaml
from homeassistant.core_config import DATA_CUSTOMIZE
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import area_registry as ar
from homeassistant.helpers import category_registry as cr
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers import instance_id
from homeassistant.helpers import label_registry as lr
from homeassistant.util.yaml import load_yaml

from .migration import (
    DEVICE_FIELDS,
    ENTITY_FIELDS,
    FORMAT,
    VERSION,
    MigrationError,
    build_plan,
    legacy_alarm_snapshot,
    remap_references,
    settings,
)
from .migration_mode import EXPORT_ONLY, async_migration_notice
from .frontend import PANEL_ASSET_VERSION


def _json_value(value):
    if isinstance(value, (set, frozenset, tuple)):
        return sorted(value)
    return getattr(value, "value", value)


def _fields(item, fields):
    result = {name: _json_value(getattr(item, name, None)) for name in fields}
    # Parent/config-entry disablement is derived by Core. Restore the parent
    # preference rather than treating its effect as an entity customization.
    if result.get("disabled_by") in ("device", "config_entry"):
        result["disabled_by"] = None
    if "aliases" in result:
        computed = getattr(er, "COMPUTED_NAME", object())
        result["aliases"] = [None if value is computed else value for value in item.aliases]
    if "categories" in result:
        result["categories"] = dict(result["categories"] or {})
    return result


async def snapshot(hass, entry):
    """Snapshot one account without including its password or runtime tokens."""
    from .config_flow import _effective_options, _normalized_options

    instance = await instance_id.async_get(hass)
    for _attempt in range(3):
        original_options = deepcopy(_effective_options(entry))
        normalized = await hass.async_add_executor_job(_normalized_options, original_options)
        if original_options == _effective_options(entry):
            break
    else:
        raise MigrationError("Settings are changing; retry the export after configuration finishes")
    # No awaits below: metadata and registry customizations share one snapshot.
    entities = er.async_entries_for_config_entry(er.async_get(hass), entry.entry_id)
    devices = dr.async_entries_for_config_entry(dr.async_get(hass), entry.entry_id)
    email = str(entry.data.get("email", "")).strip().casefold()
    if not email:
        raise MigrationError("The account has no stable login identity")
    exported_options = settings(normalized)
    exported_options.setdefault("local_mqtt_only", {})
    exported_options.setdefault("local_mqtt_stations", [])
    exported_options.setdefault("backup_panel_enabled", False)
    return {
        "format": FORMAT, "version": VERSION, "instance": instance, "title": entry.title,
        "account": hashlib.sha256(email.encode()).hexdigest(),
        # Validate exports made before the account fingerprint was decoupled
        # from the HA instance. Importers use this only for legacy files.
        "legacy_account": hashlib.sha256(f"{instance}:{email}".encode()).hexdigest(),
        "settings": exported_options,
        "preferences": {"pref_disable_new_entities": entry.pref_disable_new_entities,
                        "pref_disable_polling": entry.pref_disable_polling},
        "yaml_customizations": {
            item.entity_id: dict(hass.data[DATA_CUSTOMIZE].get(item.entity_id))
            for item in entities if DATA_CUSTOMIZE in hass.data
        },
        "entities": [dict(
            _fields(item, ENTITY_FIELDS), id=item.id, entity_id=item.entity_id,
            unique_id=item.unique_id, device_id=item.device_id,
            options={key: dict(value) for key, value in item.options.items()},
        ) for item in entities if item.platform == "xsense"],
        "devices": [dict(
            _fields(item, DEVICE_FIELDS), id=item.id,
            identifiers=sorted(item.identifiers),
        ) for item in devices],
    }


def _references(value, identifiers):
    """Include blueprint inputs and template references without rewriting them."""
    if isinstance(value, str):
        return any(identifier in value for identifier in identifiers)
    if isinstance(value, dict):
        return any(_references(item, identifiers) for item in value.values())
    if isinstance(value, list):
        return any(_references(item, identifiers) for item in value)
    return False


def _read_editable_automations(path):
    """Read the same file as Core's automation editor, once rather than per ID."""
    return load_yaml(path) if Path(path).is_file() else []


def _automation_exports(config, editable, identifiers):
    if not isinstance(editable, list):
        raise MigrationError("The automation editor configuration is not a list")
    saved = {}
    for item in editable:
        if not isinstance(item, dict):
            raise MigrationError("An automation configuration is invalid")
        if identifier := item.get("id"):
            identifier = str(identifier)
            if identifier in saved:
                raise MigrationError("Duplicate automation IDs require review before export")
            saved[identifier] = item
    # Core merges packages and resolves includes before this point. Registry-only
    # stale entries are not configurations and must not prevent a valid export.
    candidates = list(editable)
    for key, value in config.items():
        if key.split(" ", 1)[0] == "automation":
            candidates.extend(value if isinstance(value, list) else [value])
    exported = {}
    for item in candidates:
        if not _references(item, identifiers):
            continue
        identifier = str(item.get("id", "")) if isinstance(item, dict) else ""
        if not identifier or saved.get(identifier) != item:
            raise MigrationError(
                "An X-Sense automation is YAML/package-managed and needs manual review before migration"
            )
        exported[identifier] = {"id": identifier, "config": deepcopy(item)}
    return list(exported.values())


async def export_snapshot(hass, entry):
    """Collect configuration without downloading registries or N YAML rereads."""
    try:
        config = await async_hass_config_yaml(hass)
        editable = await hass.async_add_executor_job(
            _read_editable_automations, hass.config.path(AUTOMATION_CONFIG_PATH)
        )
        source = await snapshot(hass, entry)
        identifiers = [item["id"] for item in source["devices"]]
        identifiers.extend(value for item in source["entities"]
                           for value in (item["id"], item["entity_id"]))
        source["automations"] = await hass.async_add_executor_job(
            _automation_exports, config, editable, identifiers
        )
        return source
    except (HomeAssistantError, OSError, ValueError) as error:
        if isinstance(error, MigrationError):
            raise
        raise MigrationError("Home Assistant configuration could not be read; check its YAML configuration") from error


class MigrationView(HomeAssistantView):
    """Export, preview, and restore account options; registry edits use WS APIs."""

    url = "/api/xsense/migration"
    name = "api:xsense:migration"

    def __init__(self, hass):
        self.hass = hass

    def _entry(self, identifier):
        entry = self.hass.config_entries.async_get_entry(identifier)
        if entry is None or entry.domain != "xsense":
            raise MigrationError("Select an X-Sense account")
        return entry

    @require_admin
    async def get(self, request):
        if identifier := request.query.get("entry_id"):
            try:
                return self.json(await export_snapshot(self.hass, self._entry(identifier)))
            except MigrationError as error:
                return self.json_message(str(error), 400)
        return self.json({"export_only": EXPORT_ONLY, "entries": [
            {"id": entry.entry_id, "title": entry.title,
             "account_label": str(entry.data.get("email", "")).strip() or entry.title}
            for entry in self.hass.config_entries.async_entries("xsense")
        ]})

    @require_admin
    async def post(self, request):
        if EXPORT_ONLY:
            return self.json_message("This version only exports", 403)
        if request.content_length and request.content_length > 8 * 1024 * 1024:
            return self.json_message("Migration file too large", 413)
        try:
            body = await request.json()
            if not isinstance(body, dict) or not isinstance(body.get("source"), dict):
                raise MigrationError("Choose a valid X-Sense backup file")
            entry = self._entry(body["entry_id"])
            current = await snapshot(self.hass, entry)
            source = body["source"]
            if not isinstance(source.get("title", entry.title), str):
                raise MigrationError("Invalid account title")
            for record in [*source.get("devices", []), *source.get("entities", [])]:
                if record.get("area_id") and ar.async_get(self.hass).async_get_area(record["area_id"]) is None:
                    raise MigrationError("An exported area no longer exists; restore it before importing")
                for label in record.get("labels", []):
                    if lr.async_get(self.hass).async_get_label(label) is None:
                        raise MigrationError("An exported label no longer exists; restore it before importing")
                for scope, category in record.get("categories", {}).items():
                    if cr.async_get(self.hass).async_get_category(scope=scope, category_id=category) is None:
                        raise MigrationError("An exported category no longer exists; restore it before importing")
            for entity_id, custom in source.get("yaml_customizations", {}).items():
                current_custom = (self.hass.data[DATA_CUSTOMIZE].get(entity_id)
                                  if DATA_CUSTOMIZE in self.hass.data else {})
                if current_custom != custom:
                    raise MigrationError(f"YAML customizations changed for {entity_id}; restore them from the export before importing")
            preferences = source.get("preferences", {})
            if (set(preferences) - {"pref_disable_new_entities", "pref_disable_polling"}
                    or any(type(value) is not bool for value in preferences.values())):
                raise MigrationError("Invalid integration preferences")
            registry = er.async_get(self.hass)
            from .entity import coordinator_stations
            coordinator = self.hass.data.get("xsense", {}).get(entry.entry_id)
            stations = list(coordinator_stations(coordinator).values()) if coordinator else []
            planned, legacy = legacy_alarm_snapshot(source, current, stations, set(registry.entities))
            plan = build_plan(source, planned, set(registry.entities))
            plan["automations"] = [
                {"id": item["id"], "before": item["config"],
                 "after": remap_references(item["config"], plan["replacements"])}
                for item in source.get("automations", [])
            ]
            await validate_settings(self.hass, plan["settings"])
            if body.get("action") == "restore_plan":
                current = await snapshot(self.hass, entry)
                stations = list(coordinator_stations(coordinator).values()) if coordinator else []
                planned, legacy = legacy_alarm_snapshot(source, current, stations, set(registry.entities))
                build_plan(source, planned, set(registry.entities))
                created = []
                try:
                    for record in legacy:
                        if registry.async_get_entity_id("alarm_control_panel", "xsense", record["unique_id"]):
                            raise MigrationError("The alarm identity is already registered; check the account before importing")
                        restored = registry.async_get_or_create(
                            "alarm_control_panel", "xsense", record["unique_id"],
                            config_entry=entry, device_id=record["device_id"],
                            suggested_object_id=record["entity_id"].split(".", 1)[1],
                        )
                        created.append(restored.entity_id)
                        record.update(
                            _fields(restored, ENTITY_FIELDS), id=restored.id, entity_id=restored.entity_id,
                            options={key: dict(value) for key, value in restored.options.items()},
                        )
                    plan = build_plan(source, planned, set(registry.entities))
                    plan["automations"] = [
                        {"id": item["id"], "before": item["config"],
                         "after": remap_references(item["config"], plan["replacements"])}
                        for item in source.get("automations", [])
                    ]
                except BaseException:
                    for entity_id in reversed(created):
                        registry.async_remove(entity_id)
                    raise
                plan["created_entities"] = created
                return self.json(plan)
            plan["legacy_alarm_entities"] = [item["entity_id"] for item in legacy]
            if body.get("action") == "settings":
                if legacy:
                    raise MigrationError("Restore the legacy registry entries before applying settings")
                restored = plan["settings"]
                options = dict(entry.options)
                options.update(restored)
                self.hass.config_entries.async_update_entry(
                    entry, title=source.get("title", entry.title), options=options, **preferences
                )
                from homeassistant.helpers import issue_registry as ir
                ir.async_delete_issue(self.hass, "xsense", "repository_migration")
                return self.json({"restored": True})
            if body.get("action") != "preview":
                raise MigrationError("Unsupported migration action")
            return self.json(plan)
        except (MigrationError, KeyError, TypeError, ValueError) as error:
            return self.json_message(str(error), 400)


async def validate_settings(hass, restored):
    """Validate before any registry edit; do filesystem validation off-loop."""
    from .config_flow import _validated_options, options_schema
    from .local_transport import restore_local_devices

    if "backup_panel_enabled" in restored and type(restored["backup_panel_enabled"]) is not bool:
        raise MigrationError("Invalid backup panel setting")

    camera = {key: value for key, value in restored.items() if key.startswith("recording_")}
    try:
        validated = options_schema(camera)(camera)
    except Exception as error:
        raise MigrationError("Invalid recording settings") from error
    if not await hass.async_add_executor_job(_validated_options, validated):
        raise MigrationError("Recording storage path is not valid")
    local = restored.get("local_mqtt_only", {})
    if not isinstance(local, dict) or len(restore_local_devices(restored)) != len(local):
        raise MigrationError("Invalid local MQTT device settings")
    stations = restored.get("local_mqtt_stations", [])
    if not isinstance(stations, list) or not all(isinstance(item, str) for item in stations):
        raise MigrationError("Invalid local MQTT station settings")


async def async_register_migration(hass):
    """Register an admin migration panel without changing the live account."""
    async_migration_notice(hass)
    hass.http.register_view(MigrationView(hass))
    await hass.http.async_register_static_paths([
        StaticPathConfig("/xsense_migration_static", str(Path(__file__).parent / "frontend"), False),
    ])
    await async_refresh_backup_panel(hass)


async def async_refresh_backup_panel(hass):
    """Keep the direct route available; the option controls sidebar visibility."""
    data = hass.data.setdefault("xsense_backup", {})
    async with data.setdefault("lock", asyncio.Lock()):
        visible = EXPORT_ONLY or any(
            entry.options.get("backup_panel_enabled", False)
            for entry in hass.config_entries.async_entries("xsense")
        )
        if data.get("visible") == visible:
            return
        route = "xsense-migration" if EXPORT_ONLY else "xsense-backup"
        if "visible" in data:
            frontend.async_remove_panel(hass, route)
        await panel_custom.async_register_panel(
            hass=hass, frontend_url_path=route,
            webcomponent_name=f"xsense-backup-panel-{PANEL_ASSET_VERSION.replace('.', '-')}",
            sidebar_title=("X-Sense Migration" if EXPORT_ONLY else "X-Sense Backup") if visible else None,
            sidebar_icon="mdi:backup-restore",
            module_url=f"/xsense_migration_static/migration-panel.js?v={PANEL_ASSET_VERSION}",
            embed_iframe=False, require_admin=True,
        )
        data["visible"] = visible
