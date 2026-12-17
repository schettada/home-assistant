"""Match native MQTT entities without interpreting or inventing device payloads."""

from __future__ import annotations

import logging
import math
import re

from homeassistant.const import STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.util.unit_conversion import TemperatureConverter

_LOGGER = logging.getLogger(__name__)

_CLASSES = {
    ("sensor", "temperature"): "temperature",
    ("sensor", "humidity"): "humidity",
    ("sensor", "battery"): "battery",
    ("sensor", "carbon_monoxide"): "co",
    ("sensor", "signal_strength"): "wifi_rssi",
    ("binary_sensor", "connectivity"): "connected",
    ("binary_sensor", "battery"): "battery_low",
    ("binary_sensor", "moisture"): "alarm_status",
    ("binary_sensor", "motion"): "alarm_status",
    ("binary_sensor", "door"): "alarm_status",
    ("binary_sensor", "window"): "alarm_status",
    ("binary_sensor", "opening"): "alarm_status",
    ("binary_sensor", "smoke"): "alarm_status",
    ("binary_sensor", "carbon_monoxide"): "alarm_status",
    ("binary_sensor", "heat"): "alarm_status",
}
_NAMES = {
    ("sensor", "report_time"): "time",
    ("sensor", "last_report"): "time",
    ("sensor", "last_self_test_time"): "last_self_test_time",
    ("button", "test"): "test",
    ("button", "self_test"): "test",
    ("button", "selftest"): "test",
    ("button", "mute"): "mute",
    ("button", "silence"): "mute",
    ("number", "alarm_volume"): "alarm_volume",
    ("select", "alarm_tone"): "alarm_tone",
    ("switch", "alarm_enabled"): "alarm_enabled",
    ("binary_sensor", "fault"): "fault_status",
    ("binary_sensor", "heat_fault"): "fault_status",
    ("binary_sensor", "smoke_fault"): "fault_status",
    ("binary_sensor", "co_fault"): "fault_status",
    ("binary_sensor", "end_of_life"): "is_life_end",
    ("binary_sensor", "mute"): "mute",
}

_ALARM_CLASSES = {
    "smoke": {"smoke"},
    "co": {"carbon_monoxide"},
    "heat": {"heat"},
    "water": {"moisture"},
    "door": {"door", "window", "opening"},
    "motion": {"motion"},
    "mailbox": {"opening"},
}

_PRIMARY_FIELDS = {
    **{
        family: (("binary_sensor", "alarm_status"), ("binary_sensor", "connected"))
        for family in _ALARM_CLASSES
    },
    "temperature": (
        ("sensor", "temperature"),
        ("sensor", "humidity"),
        ("binary_sensor", "connected"),
    ),
}


def _identity(device):
    station = getattr(device, "station", None)
    serials = (getattr(station, "sn", None), getattr(device, "sn", None))
    if getattr(station, "type", None) != "SBS50" or not all(
        isinstance(value, str) and re.fullmatch(r"[0-9a-fA-F]{8}", value)
        for value in serials
    ):
        return None
    return f"SBS50{serials[0]}_{serials[1]}", device.type


class NativeMQTTIndex:
    """Cache registry identity lookup; state and command handling belong to HA."""

    def __init__(self, hass):
        self.hass = hass
        self._index = None
        self._source_ids = set()
        self._source_classes = {}
        self._listeners = set()
        self._registry_listeners = set()
        for event in ("entity_registry_updated", "device_registry_updated"):
            hass.bus.async_listen(event, self._registry_changed)
        hass.bus.async_listen("state_changed", self._state_changed)

    @callback
    def _registry_changed(self, event):
        if event.event_type == "entity_registry_updated":
            entity_id = event.data.get("entity_id")
            registry_entry = (
                er.async_get(self.hass).async_get(entity_id) if entity_id else None
            )
            if registry_entry is not None and registry_entry.platform != "mqtt":
                return
        self._index = None
        for listener in tuple(self._registry_listeners):
            listener()
        for listener in tuple(self._listeners):
            listener(None)

    @callback
    def _state_changed(self, event):
        if not self._listeners:
            return
        self._entries()
        entity_id = event.data.get("entity_id", "")
        if entity_id not in self._source_ids:
            return
        old, new = event.data.get("old_state"), event.data.get("new_state")
        if (
            old is not None
            and new is not None
            and old.state == new.state
            and old.attributes == new.attributes
        ):
            return
        for listener in tuple(self._listeners):
            listener(entity_id)

    def listen(self, listener):
        self._listeners.add(listener)
        return lambda: self._listeners.discard(listener)

    def listen_registry(self, listener):
        self._registry_listeners.add(listener)
        return lambda: self._registry_listeners.discard(listener)

    def _entries(self):
        if self._index is None:
            result = {}
            classes = {}
            devices = dr.async_get(self.hass)
            for entry in er.async_get(self.hass).entities.values():
                if entry.platform != "mqtt" or not entry.device_id or entry.disabled_by:
                    continue
                device = devices.async_get(entry.device_id)
                if device is None:
                    continue
                domain = entry.entity_id.split(".", 1)[0]
                name = re.sub(
                    r"[^a-z0-9]+", "_", (entry.original_name or "").casefold()
                ).strip("_")
                key = _CLASSES.get((domain, entry.original_device_class)) or _NAMES.get(
                    (domain, name)
                )
                if (
                    domain == "sensor"
                    and key == "co"
                    and name in {"co_peak", "peak_co_level"}
                ):
                    key = "co_peak"
                if key is None:
                    continue
                if (
                    domain == "sensor"
                    and key in {"time", "last_self_test_time"}
                    and entry.original_device_class != "timestamp"
                ):
                    continue
                classes[entry.entity_id] = entry.original_device_class
                for provider, node in device.identifiers:
                    if provider == "mqtt" and re.fullmatch(
                        r"SBS50[0-9a-fA-F]{8}_[0-9a-fA-F]{8}", node
                    ):
                        result.setdefault((node, device.model, domain, key), []).append(
                            entry.entity_id
                        )
            self._index = result
            self._source_classes = classes
            self._source_ids = {
                entity_id for matches in result.values() for entity_id in matches
            }
            _LOGGER.debug(
                "Native MQTT capability index rebuilt: %s unique matches, %s ambiguous matches",
                sum(len(matches) == 1 for matches in result.values()),
                sum(len(matches) > 1 for matches in result.values()),
            )
        return self._index

    def find(self, device, domain, key):
        identity = _identity(device)
        if identity is None:
            return None
        matches = self._entries().get((*identity, domain, key), ())
        if len(matches) != 1:
            return None
        if domain == "binary_sensor" and key == "alarm_status":
            from .python_xsense.entity_map import entities

            family = getattr(entities.get(device.type, {}).get("type"), "value", None)
            if self._source_classes[matches[0]] not in _ALARM_CLASSES.get(family, ()):
                return None
        return matches[0]


def index(hass):
    if not hasattr(hass, "bus"):
        return None
    data = hass.data.setdefault("xsense_native_mqtt", {})
    if "_native_mqtt_index" not in data:
        data["_native_mqtt_index"] = NativeMQTTIndex(hass)
    return data["_native_mqtt_index"]


def binding(hass, device, domain, key):
    from .local_transport import local_state_mapping, supports_local_only_discovery

    if (
        domain == "binary_sensor"
        and device is not None
        and (
            local_state_mapping(device.type, key) is not None
            or supports_local_only_discovery(device, key)
        )
    ):
        return None  # Preserve the alarm transport's stricter replay/clear rules.
    manager = index(hass)
    return manager.find(device, domain, key) if manager is not None else None


def mark_device(hass, device):
    """Permit additional models only after matching native discovery exists."""
    manager = index(hass)
    identity = _identity(device)
    if identity is not None and manager is not None:
        from .python_xsense.entity_map import entities

        family = getattr(entities.get(device.type, {}).get("type"), "value", None)
        required = _PRIMARY_FIELDS.get(family)
        if required is not None:
            if all(manager.find(device, domain, key) for domain, key in required):
                device.native_mqtt_verified = True
    return device


class NativeMQTTEntity:
    """Expose native MQTT state on an existing X-Sense entity in local-only mode."""

    _accepts_local_only = True
    _native_domain = ""

    def __init__(self, coordinator, entity, *args, **kwargs):
        self._native_local_only = bool(getattr(entity, "local_mqtt_only", False))
        super().__init__(coordinator, entity, *args, **kwargs)

    @property
    def _native_local(self):
        return getattr(self, "_native_local_only", False)

    def _native_target(self):
        return binding(
            self.hass,
            self._current_entity(),
            self._native_domain,
            self.entity_description.key,
        )

    def _native_state(self):
        target = self._native_target()
        return self.hass.states.get(target) if target else None

    def _native_available(self):
        state = self._native_state()
        return (
            state is not None
            and state.state != STATE_UNAVAILABLE
            and (self._native_domain == "button" or state.state != STATE_UNKNOWN)
        )

    def _native_value(self):
        state = self._native_state()
        if state is None or state.state in {STATE_UNAVAILABLE, STATE_UNKNOWN}:
            return None
        if self._native_domain in {"switch", "binary_sensor"}:
            return {"on": True, "off": False}.get(state.state)
        if self._native_domain == "select":
            return state.state
        try:
            if self.entity_description.key in {"time", "last_self_test_time"}:
                from homeassistant.util.dt import parse_datetime

                value = parse_datetime(state.state)
                return value if value is not None and value.tzinfo is not None else None
            value = float(state.state)
            if not math.isfinite(value):
                return None
            if self.entity_description.key == "temperature":
                value = TemperatureConverter.convert(
                    value, state.attributes.get("unit_of_measurement"), "°C"
                )
            elif self.entity_description.key in {
                "humidity",
                "battery",
                "co",
                "co_peak",
            }:
                expected_unit = (
                    "ppm" if self.entity_description.key in {"co", "co_peak"} else "%"
                )
                if state.attributes.get("unit_of_measurement") != expected_unit:
                    return None
            elif (
                self.entity_description.key == "wifi_rssi"
                and state.attributes.get("unit_of_measurement") != "dBm"
            ):
                return None
            return value
        except (ValueError, TypeError):
            return None

    def _native_attribute(self, name, default=None):
        state = self._native_state()
        return state.attributes.get(name, default) if state else default

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        if not self._native_local:
            return
        manager = index(self.hass)
        if manager is None:
            return

        @callback
        def changed(entity_id):
            if self._native_local and (
                entity_id is None or entity_id == self._native_target()
            ):
                self.async_write_ha_state()

        self.async_on_remove(manager.listen(changed))

    async def _native_command(self, service, data=None):
        if not self._native_available() or (target := self._native_target()) is None:
            raise HomeAssistantError("The matching local MQTT control is unavailable")
        await self.hass.services.async_call(
            self._native_domain,
            service,
            {"entity_id": target, **(data or {})},
            blocking=True,
        )
