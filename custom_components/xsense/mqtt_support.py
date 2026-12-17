"""Owned cloud-client subscription and cooldown primitives."""

from __future__ import annotations

import asyncio
import contextlib
import logging
from collections.abc import Callable, Coroutine
from dataclasses import dataclass, field
from typing import Any

from homeassistant.components.mqtt import ReceiveMessage
from homeassistant.core import HassJob
from paho.mqtt.matcher import MQTTMatcher

_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True, slots=True)
class Subscription:
    """Cloud subscription intent independent of HA's broker implementation."""

    topic: str
    is_simple_match: bool
    complex_matcher: Callable[[str], bool] | None
    job: HassJob
    qos: int
    encoding: str | None
    subscription_id: int = field(default=0, compare=False)


def matcher_for_topic(topic: str) -> Callable[[str], bool]:
    """Use Paho's public matcher, including MQTT system-topic semantics."""
    matcher = MQTTMatcher()
    matcher[topic] = True
    return lambda incoming: next(matcher.iter_match(incoming), False)


class EnsureJobAfterCooldown:
    """Coalesce unsubscribe requests without concurrent jobs or orphan timers."""

    def __init__(self, timeout: float, callback_job: Callable[[], Coroutine[Any, Any, None]]) -> None:
        self._loop = asyncio.get_running_loop()
        self._timeout = timeout
        self._callback = callback_job
        self._task: asyncio.Task | None = None
        self._timer: asyncio.TimerHandle | None = None
        self._deadline = 0.0
        self._pending = False

    def set_timeout(self, timeout: float) -> None:
        self._timeout = timeout

    def async_schedule(self) -> None:
        self._pending = True
        self._deadline = self._loop.time() + self._timeout
        if self._timer is not None:
            self._timer.cancel()
            self._timer = None
        if self._task is None:
            self._timer = self._loop.call_at(self._deadline, self._start)

    def _start(self) -> None:
        self._timer = None
        self._pending = False
        self._task = self._loop.create_task(self._run())
        self._task.add_done_callback(self._done)

    async def _run(self) -> None:
        try:
            await self._callback()
        except Exception:
            _LOGGER.exception("X-Sense MQTT unsubscribe job failed")

    def _done(self, task: asyncio.Task) -> None:
        if self._task is not task:
            return
        self._task = None
        if self._pending:
            self._timer = self._loop.call_at(max(self._deadline, self._loop.time()), self._start)

    async def async_cleanup(self) -> None:
        self._pending = False
        if self._timer is not None:
            self._timer.cancel()
            self._timer = None
        task, self._task = self._task, None
        if task is not None and task is not asyncio.current_task():
            task.cancel()
            with contextlib.suppress(asyncio.CancelledError):
                await task


__all__ = ["EnsureJobAfterCooldown", "ReceiveMessage", "Subscription", "matcher_for_topic"]
