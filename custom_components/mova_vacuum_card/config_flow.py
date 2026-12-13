"""Einrichtung: Sauger des Add-ons wählen, Adresse der Add-on-API prüfen, anlegen.

Je Roboter ein Eintrag. Zwei Roboter brauchen zwei Instanzen des Add-ons mit verschiedenen
Gerätenamen und Ports; die Adresse unterscheidet sie.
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
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    EntitySelector,
    EntitySelectorConfig,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)
import probatio

from . import regeln
from .const import CONF_EREIGNISSE, CONF_URL, CONF_VACUUM, CONF_ZIELE, DEFAULT_URL, DOMAIN
from .geraet import DEMO, AddonApi, AddonFehler

FALLBACK_TITLE = "MOVA"
ADDON_URL = "https://github.com/JustAnotherPU/mova-local-ha"


def _schema(defaults: Mapping[str, Any]) -> probatio.Schema:
    return probatio.Schema(
        {
            probatio.Required(
                CONF_VACUUM, default=defaults.get(CONF_VACUUM, probatio.UNDEFINED)
            ): EntitySelector(EntitySelectorConfig(domain="vacuum")),
            probatio.Required(CONF_URL, default=defaults.get(CONF_URL, DEFAULT_URL)): TextSelector(
                TextSelectorConfig(type=TextSelectorType.URL)
            ),
        }
    )


class MovaVacuumCardConfigFlow(ConfigFlow, domain=DOMAIN):
    """Verbindet einen Sauger mit seiner Add-on-Instanz."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> MeldungenFlow:
        return MeldungenFlow()

    async def _async_check(self, user_input: dict[str, Any]) -> tuple[str, dict[str, str]]:
        """Gibt (Unique ID, Fehler) zurück."""
        errors: dict[str, str] = {}
        vacuum = user_input[CONF_VACUUM]
        if self.hass.states.get(vacuum) is None:
            errors[CONF_VACUUM] = "vacuum_missing"
        url = user_input[CONF_URL].strip()
        api = AddonApi(url, None if url == DEMO else async_get_clientsession(self.hass))
        try:
            await api.async_status()
        except AddonFehler:
            errors[CONF_URL] = "cannot_connect"
        registry_entry = er.async_get(self.hass).async_get(vacuum)
        unique_id = registry_entry.unique_id if registry_entry else vacuum
        return unique_id, errors

    def _title(self, vacuum: str) -> str:
        state = self.hass.states.get(vacuum)
        return str(state.attributes.get("friendly_name", vacuum)) if state else FALLBACK_TITLE

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            unique_id, errors = await self._async_check(user_input)
            if not errors:
                await self.async_set_unique_id(unique_id)
                self._abort_if_unique_id_configured(updates=user_input)
                return self.async_create_entry(
                    title=self._title(user_input[CONF_VACUUM]), data=user_input
                )
        return self.async_show_form(
            step_id="user",
            data_schema=_schema(user_input or {}),
            errors=errors,
            description_placeholders={"addon_url": ADDON_URL},
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        entry = self._get_reconfigure_entry()
        errors: dict[str, str] = {}
        if user_input is not None:
            unique_id, errors = await self._async_check(user_input)
            if not errors:
                await self.async_set_unique_id(unique_id)
                self._abort_if_unique_id_mismatch()
                return self.async_update_reload_and_abort(entry, data=user_input)
        return self.async_show_form(
            step_id="reconfigure", data_schema=_schema(user_input or entry.data), errors=errors
        )


# Dienste, die keine Meldung an eine Person sind (Entitäten-Dienst, keine Ziele).
KEINE_ZIELE = frozenset({"send_message"})


class MeldungenFlow(OptionsFlowWithReload):
    """Optionen: wohin Meldungen gehen und welche."""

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
