"""Einrichtung: ein Eintrag für das Add-on MOVA Local, Adresse der Add-on-API prüfen.

Die Roboter erkennt die Integration selbst (Geräte `mova_local_<did>` aus MQTT). Das Formular nennt
die gefundenen; ohne Roboter wird nichts angelegt.
"""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlowWithReload,
)
from homeassistant.core import callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)
import probatio

from . import regeln
from .const import (
    ALT_DOMAIN,
    CONF_EREIGNISSE,
    CONF_URL,
    CONF_ZIELE,
    DEFAULT_URL,
    DOMAIN,
)
from .geraet import DEMO, AddonApi, AddonFehler
from .roboter import roboter_finden

TITLE = "MOVA Local"
ADDON_URL = "https://github.com/JustAnotherPU/mova-local-ha"


def _schema(defaults: Mapping[str, Any]) -> probatio.Schema:
    return probatio.Schema(
        {
            probatio.Required(CONF_URL, default=defaults.get(CONF_URL, DEFAULT_URL)): TextSelector(
                TextSelectorConfig(type=TextSelectorType.URL)
            ),
        }
    )


class MovaConfigFlow(ConfigFlow, domain=DOMAIN):
    """Ein Eintrag für das Add-on, die Roboter darunter erkennt die Integration."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> MeldungenFlow:
        return MeldungenFlow()

    async def _async_check(self, user_input: dict[str, Any]) -> dict[str, str]:
        errors: dict[str, str] = {}
        url = user_input[CONF_URL].strip()
        user_input[CONF_URL] = url
        api = AddonApi(url, None if url == DEMO else async_get_clientsession(self.hass))
        try:
            await api.async_status()
        except AddonFehler:
            errors[CONF_URL] = "cannot_connect"
        if not roboter_finden(self.hass):
            errors["base"] = "no_robots"
        return errors

    def _platzhalter(self) -> dict[str, str]:
        namen = [r.name for r in roboter_finden(self.hass)]
        return {"addon_url": ADDON_URL, "roboter": ", ".join(namen) or "–"}

    def _vorgabe(self) -> dict[str, Any]:
        """Adresse aus „MOVA Vacuum Card“ übernehmen, falls es die noch gibt."""
        for entry in self.hass.config_entries.async_entries(ALT_DOMAIN):
            if url := entry.data.get(CONF_URL):
                return {CONF_URL: url}
        return {}

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            errors = await self._async_check(user_input)
            if not errors:
                return self.async_create_entry(title=TITLE, data=user_input)
        return self.async_show_form(
            step_id="user",
            data_schema=_schema(user_input or self._vorgabe()),
            errors=errors,
            description_placeholders=self._platzhalter(),
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        entry = self._get_reconfigure_entry()
        errors: dict[str, str] = {}
        if user_input is not None:
            errors = await self._async_check(user_input)
            if not errors:
                return self.async_update_reload_and_abort(entry, data=user_input)
        return self.async_show_form(
            step_id="reconfigure",
            data_schema=_schema(user_input or entry.data),
            errors=errors,
            description_placeholders=self._platzhalter(),
        )


# Dienste, die keine Meldung an eine Person sind (Entitäten-Dienst, keine Ziele).
KEINE_ZIELE = frozenset({"send_message"})


class MeldungenFlow(OptionsFlowWithReload):
    """Optionen: wohin Meldungen gehen und welche (für alle Roboter)."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        dienste = sorted(
            f"notify.{name}"
            for name in self.hass.services.async_services_for_domain("notify")
            if name not in KEINE_ZIELE
        )
        options = self.config_entry.options
        schema = probatio.Schema(
            {
                probatio.Optional(CONF_ZIELE, default=list(options.get(CONF_ZIELE, []))): (
                    SelectSelector(
                        SelectSelectorConfig(
                            options=dienste,
                            multiple=True,
                            custom_value=True,
                            mode=SelectSelectorMode.DROPDOWN,
                        )
                    )
                ),
                probatio.Optional(
                    CONF_EREIGNISSE,
                    default=list(options.get(CONF_EREIGNISSE, regeln.STANDARD_EREIGNISSE)),
                ): SelectSelector(
                    SelectSelectorConfig(
                        options=list(regeln.EREIGNISSE),
                        multiple=True,
                        mode=SelectSelectorMode.LIST,
                        translation_key=CONF_EREIGNISSE,
                    )
                ),
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
