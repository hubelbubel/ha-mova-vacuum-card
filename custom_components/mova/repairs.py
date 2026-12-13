"""Reparatur: alte Einträge von „MOVA Vacuum Card“ entfernen."""

from __future__ import annotations

from homeassistant.components.repairs import ConfirmRepairFlow, RepairsFlow, RepairsFlowResult
from homeassistant.core import HomeAssistant

from .reparatur import async_alte_eintraege_entfernen


class AlteEintraegeEntfernen(ConfirmRepairFlow):
    async def async_step_confirm(
        self, user_input: dict[str, str] | None = None
    ) -> RepairsFlowResult:
        if user_input is not None:
            await async_alte_eintraege_entfernen(self.hass)
        return await super().async_step_confirm(user_input)


async def async_create_fix_flow(
    hass: HomeAssistant, issue_id: str, data: dict[str, str | int | float | None] | None
) -> RepairsFlow:
    return AlteEintraegeEntfernen()
