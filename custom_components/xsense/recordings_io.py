"""Executor entry point for recording work and HA's configured FFmpeg."""

from __future__ import annotations

import asyncio
from contextvars import ContextVar
from types import SimpleNamespace
from typing import Any

from homeassistant.components.ffmpeg import get_ffmpeg_manager

_ffmpeg_binary: ContextVar[str] = ContextVar("xsense_recording_ffmpeg", default="ffmpeg")


def recording_config_snapshot(hass, index: dict) -> SimpleNamespace:
    """Capture only recording options; workers never call HA config-entry APIs."""
    entries = {}
    getter = getattr(getattr(hass, "config_entries", None), "async_get_entry", None)
    for camera in index.get("cameras", []):
        entry_id = str(camera.get("entry_id") or "")
        if entry_id in entries:
            continue
        entry = getter(entry_id) if callable(getter) else None
        if entry is not None:
            entries[entry_id] = SimpleNamespace(
                options=dict(getattr(entry, "options", {})),
                data=dict(getattr(entry, "data", {})),
            )
    return SimpleNamespace(config_entries=SimpleNamespace(async_get_entry=entries.get))


def recording_ffmpeg_binary() -> str:
    """Return the binary supplied to this recording worker."""
    return _ffmpeg_binary.get()


def _run_recording_job(binary: str, function, args: tuple):
    token = _ffmpeg_binary.set(binary)
    try:
        return function(*args)
    finally:
        _ffmpeg_binary.reset(token)


async def async_recording_job(hass, function, *args: Any):
    """Run recording filesystem/subprocess work with the configured binary."""
    try:
        binary = get_ffmpeg_manager(hass).binary
    except (KeyError, AttributeError, ValueError):
        # Isolated media-source consumers may not have set up FFmpeg yet.
        binary = "ffmpeg"
    if not isinstance(binary, str) or not binary:
        binary = "ffmpeg"
    executor = getattr(hass, "async_add_executor_job", None)
    if callable(executor):
        return await executor(_run_recording_job, binary, function, args)
    return await asyncio.to_thread(_run_recording_job, binary, function, args)
