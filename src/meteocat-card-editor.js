// Traducciones embebidas
const translations = {
  en: {
    title_default: "Meteocat",
    card_name: "Meteocat Card",
    card_description: "Custom card to display Meteocat integration weather data.",
    editor_not_available: "Visual editor not available. Please use the YAML editor.",
    entity: "Forecast",
    daily: "Daily",
    hourly: "Hourly",
    default_forecast_view: "Default forecast view",
    option_static_icons: "Static icons",
    header_style: "Header",
    header_style_classic: "Classic",
    header_style_classic_effects: "Classic (with effects)",
    header_style_realistic: "Realistic",
    icon_path_type: "Icons path",
    icon_path_type_marketplace: "Marketplace installation",
    icon_path_type_manual: "Manual installation",
    debug: "Enable debug logging",
    option_show_sun_times: "Sunrise / Sunset",
    option_show_moon_times: "Moonrise / Moonset",
    option_show_sun_info: "State / Azimuth",
    option_show_moon_info: "Phase / Illumination",
    option_show_eto: "Evapotranspiration",
    option_show_astronomy: "Show Astronomy tab",
    option_show_chart: "Show forecast trend",
    option_detail_tap_more_info: "Open entity on click",
    option_show_alert_badges: "Alert level badges",
    option_alert_details_collapsed: "Collapse alert details by default",
    option_highlight_alert_details: "Highlight alert details in color",
    section_card: "Card",
    section_card_sub: "Entity, forecasts and trend chart",
    section_header: "Header & icons",
    section_header_sub: "Header style and icon installation",
    section_alerts: "Alerts",
    section_alerts_sub: "Badges and alert details",
    section_details: "Current details",
    section_details_sub: "Sun, moon and evapotranspiration",
    subsection_sun: "Sun",
    subsection_moon: "Moon",
    subsection_other: "Other",
    helper_default_forecast_view: "Forecast view shown when the card opens.",
    helper_header_style: "Classic uses SVG icons; Classic (with effects) adds subtle vector weather effects; Realistic uses a photoreal header icon with photorealistic clouds, fog, rain, lightning and soft particles (CSS fallback if effect assets are missing).",
    helper_icon_path_type: "Where the card's SVG icons are installed.",
    helper_static_icons: "Classic SVG icons and CSS weather effects stay still (particles, clouds and stars remain visible; storms show a static bolt). Photoreal icons are always static.",
    helper_show_astronomy: "Adds the Astronomy tab with sun, moon and next events.",
    helper_show_chart: "Shows the temperature and rain trend chart above the forecasts.",
    helper_detail_tap_more_info: "Clicking details, temperature or feels-like opens the entity more-info dialog.",
  },
  es: {
    title_default: "Meteocat",
    card_name: "Tarjeta Meteocat",
    card_description: "Tarjeta personalizada para mostrar datos del tiempo de la integración Meteocat.",
    editor_not_available: "Editor visual no disponible. Por favor, usa el editor YAML.",
    entity: "Previsión",
    daily: "Diario",
    hourly: "Horario",
    default_forecast_view: "Vista de previsión por defecto",
    option_static_icons: "Iconos estáticos",
    header_style: "Cabecera",
    header_style_classic: "Clásica",
    header_style_classic_effects: "Clásica (con efectos)",
    header_style_realistic: "Realista",
    icon_path_type: "Ruta de iconos",
    icon_path_type_marketplace: "Instalación Marketplace",
    icon_path_type_manual: "Instalación manual",
    debug: "Habilitar registro de depuración",
    option_show_sun_times: "Amanecer / Atardecer",
    option_show_moon_times: "Salida / Puesta",
    option_show_sun_info: "Estado / Acimut",
    option_show_moon_info: "Fase / Iluminación",
    option_show_eto: "Evapotranspiración",
    option_show_astronomy: "Mostrar pestaña Astronomía",
    option_show_chart: "Mostrar gráfico de tendencia",
    option_detail_tap_more_info: "Abrir entidad al hacer clic",
    option_show_alert_badges: "Indicadores de nivel de alerta",
    option_alert_details_collapsed: "Contraer detalles de alertas por defecto",
    option_highlight_alert_details: "Resaltar detalles de alertas en color",
    section_card: "Tarjeta",
    section_card_sub: "Entidad, previsión y gráfica de tendencia",
    section_header: "Cabecera e iconos",
    section_header_sub: "Estilo de cabecera e instalación de iconos",
    section_alerts: "Alertas",
    section_alerts_sub: "Indicadores y detalles de alertas",
    section_details: "Detalles actuales",
    section_details_sub: "Sol, luna y evapotranspiración",
    subsection_sun: "Sol",
    subsection_moon: "Luna",
    subsection_other: "Otros",
    helper_default_forecast_view: "Vista de previsión que se muestra al abrir la tarjeta.",
    helper_header_style: "Clásica usa iconos SVG; Clásica (con efectos) añade efectos vectoriales sutiles; Realista usa un icono fotorrealista en la cabecera con nubes, niebla, lluvia y rayos fotorrealistas y partículas suaves (fallback CSS si faltan los assets).",
    helper_icon_path_type: "Dónde están instalados los iconos SVG de la tarjeta.",
    helper_static_icons: "Los iconos SVG clásicos y los efectos CSS quedan quietos (partículas, nubes y estrellas siguen visibles; las tormentas muestran un rayo estático). Los fotorrealistas son siempre estáticos.",
    helper_show_astronomy: "Añade la pestaña Astronomía con sol, luna y próximos eventos.",
    helper_show_chart: "Muestra la gráfica de tendencia de temperatura y lluvia sobre las previsiones.",
    helper_detail_tap_more_info: "Al pulsar detalles, temperatura o sensación térmica se abre el diálogo de más información de la entidad.",
  },
  ca: {
    title_default: "Meteocat",
    card_name: "Targeta Meteocat",
    card_description: "Targeta personalitzada per mostrar dades del temps de la integració Meteocat.",
    editor_not_available: "Editor visual no disponible. Si us plau, usa l'editor YAML.",
    entity: "Previsió",
    daily: "Diari",
    hourly: "Horari",
    default_forecast_view: "Vista de previsió per defecte",
    option_static_icons: "Icones estàtiques",
    header_style: "Capçalera",
    header_style_classic: "Clàssica",
    header_style_classic_effects: "Clàssica (amb efectes)",
    header_style_realistic: "Realista",
    icon_path_type: "Ruta d'icones",
    icon_path_type_marketplace: "Instal·lació Marketplace",
    icon_path_type_manual: "Instal·lació manual",
    debug: "Habilitar registre de depuració",
    option_show_sun_times: "Sortida / Posta de sol",
    option_show_moon_times: "Sortida / Posta",
    option_show_sun_info: "Estat / Azimut",
    option_show_moon_info: "Fase / Il·luminació",
    option_show_eto: "Evapotranspiració",
    option_show_astronomy: "Mostrar pestanya Astronomia",
    option_show_chart: "Mostrar gràfic de tendència",
    option_detail_tap_more_info: "Obrir entitat en fer clic",
    option_show_alert_badges: "Indicadors de nivell d'alerta",
    option_alert_details_collapsed: "Replegar detalls d'alertes per defecte",
    option_highlight_alert_details: "Ressaltar detalls d'alertes en color",
    section_card: "Targeta",
    section_card_sub: "Entitat, previsió i gràfic de tendència",
    section_header: "Capçalera i icones",
    section_header_sub: "Estil de capçalera i instal·lació d'icones",
    section_alerts: "Alertes",
    section_alerts_sub: "Indicadors i detalls d'alertes",
    section_details: "Detalls actuals",
    section_details_sub: "Sol, lluna i evapotranspiració",
    subsection_sun: "Sol",
    subsection_moon: "Lluna",
    subsection_other: "Altres",
    helper_default_forecast_view: "Vista de previsió que es mostra en obrir la targeta.",
    helper_header_style: "Clàssica fa servir icones SVG; Clàssica (amb efectes) afegeix efectes vectorials subtils; Realista fa servir una icona fotorrealista a la capçalera amb núvols, boira, pluja i llamps fotorrealistes i partícules suaus (fallback CSS si falten els assets).",
    helper_icon_path_type: "On estan instal·lades les icones SVG de la targeta.",
    helper_static_icons: "Les icones SVG clàssiques i els efectes CSS queden quiets (partícules, núvols i estrelles segueixen visibles; les tempestes mostren un llamp estàtic). Les fotorrealistes són sempre estàtiques.",
    helper_show_astronomy: "Afegeix la pestanya Astronomia amb sol, lluna i propers esdeveniments.",
    helper_show_chart: "Mostra el gràfic de tendència de temperatura i pluja sobre les previsions.",
    helper_detail_tap_more_info: "En prémer detalls, temperatura o sensació tèrmica s'obre el diàleg de més informació de l'entitat.",
  },
};

const MARKETPLACE_ICON_PATH = "/local/community/meteocat-card/icons/";
const MANUAL_ICON_PATH = "/local/meteocat-card/icons/";
const LEGACY_HACS_ICON_PREFIX = "/hacsfiles/meteocat-card";

const SECTION_ICONS = {
  card: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M3.5 10h17M7.5 15h4"/>',
  header: '<circle cx="8" cy="8" r="2.8"/><path d="M5.5 18h10.5a3 3 0 0 0 .4-6A5 5 0 0 0 7 13.5 2.5 2.5 0 0 0 5.5 18z"/>',
  alerts: '<path d="M12 4l8.5 15H3.5z"/><path d="M12 10v4"/><circle cx="12" cy="16.4" r="0.9" fill="currentColor" stroke="none"/>',
  details: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.9" fill="currentColor" stroke="none"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M3 12h2M19 12h2M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  other: '<path d="M12 3.5s6 6.1 6 10.5a6 6 0 0 1-12 0c0-4.4 6-10.5 6-10.5z"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
};

function sectionIconSvg(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${SECTION_ICONS[name] || ""}</svg>`;
}

function normalizeIconPathType(type) {
  return type === "manual" ? "manual" : "marketplace";
}

function normalizeWeatherEffects(value) {
  return value === "subtle" || value === "full" ? value : "off";
}

function getHeaderStyle(config) {
  if (config?.icon_pack === "photoreal_header" || config?.icon_pack === "photoreal") {
    return "realistic";
  }
  return normalizeWeatherEffects(config?.option_weather_effects) !== "off"
    ? "classic_effects"
    : "classic";
}

function isLegacyHacsIconPath(path) {
  return typeof path === "string" && path.startsWith(LEGACY_HACS_ICON_PREFIX);
}

function withIconFolder(path) {
  if (typeof path !== "string" || !path) return path;
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  if (withSlash.endsWith("/icons/")) return withSlash;
  if (/\/meteocat-card\/$/.test(withSlash)) return `${withSlash}icons/`;
  return withSlash;
}

function resolveIconPath(config) {
  const type = normalizeIconPathType(config.icon_path_type);
  if (isLegacyHacsIconPath(config.iconPath)) {
    return MARKETPLACE_ICON_PATH;
  }
  if (config.iconPath) {
    return withIconFolder(config.iconPath);
  }
  return type === "manual" ? MANUAL_ICON_PATH : MARKETPLACE_ICON_PATH;
}

// Helper de traducciones
function getTranslation(hass, key, params = {}, fallback = key) {
  const lang = hass?.locale?.language || hass?.language || "en";
  let text = translations[lang]?.[key] || translations.en[key] || fallback;
  for (const [param, value] of Object.entries(params)) {
    text = text.replace(`{${param}}`, value);
  }
  return text;
}

// ==============================
// 🔹 Clase principal
// ==============================
class MeteocatCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = {};
    this._hass = null;
    this._form = null;
    this._openSections = {
      card: true,
      header: true,
      alerts: false,
      details: false,
    };
    this.attachShadow({ mode: "open" });
  }

  // ------------------------------
  // 🔹 Configuración inicial
  // ------------------------------
  setConfig(config) {
    this._config = {
      type: "custom:meteocat-card",
      entity: "weather.home",
      default_forecast_view: "daily",
      option_static_icons: false,
      icon_pack: "classic",
      option_weather_effects: "off",
      icon_path_type: "marketplace",
      option_show_sun_info: true,
      option_show_sun_times: true,
      option_show_moon_info: true,
      option_show_moon_times: true,
      option_show_eto: true,
      option_show_astronomy: false,
      option_show_chart: true,
      option_detail_tap_more_info: true,
      option_show_alert_badges: true,
      option_alert_details_collapsed: true,
      option_highlight_alert_details: true,
      debug: false,
      ...config,
    };

    this._config.icon_path_type = normalizeIconPathType(
      this._config.icon_path_type
    );
    this._config.icon_pack =
      this._config.icon_pack === "photoreal" ||
      this._config.icon_pack === "photoreal_header"
        ? this._config.icon_pack
        : "classic";
    this._config.option_weather_effects = normalizeWeatherEffects(
      this._config.option_weather_effects
    );
    this._config.iconPath = resolveIconPath(this._config);

    // Limpieza de claves no necesarias
    delete this._config.title;
    delete this._config.icons;
    delete this._config.sunrise_entity;
    delete this._config.sunset_entity;

    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) {
      Object.values(this._form).forEach((form) => {
        form.hass = hass;
      });
    } else if (this.isConnected) {
      this._render();
    }
  }

  connectedCallback() {
    if (!this.shadowRoot.innerHTML) this._render();
  }

  _compactEditorForm(form) {
    try {
      const addStyle = (root, cssText) => {
        if (!root || root.querySelector("style[data-meteocat-compact]")) return;
        const style = document.createElement("style");
        style.dataset.meteocatCompact = "true";
        style.textContent = cssText;
        root.appendChild(style);
      };

      const applyFormSpacing = () => {
        addStyle(
          form.shadowRoot,
          `.root > *:not([own-margin]):not(:last-child) { margin-bottom: 8px; }
           .root > *.meteocat-boolean-row:not([own-margin]):not(:last-child) { margin-bottom: 4px; }
           .root > *:last-child { margin-bottom: 0; }`
        );
      };

      const applyBooleanRow = (selector) => {
        const apply = () => {
          if (
            !selector.selector ||
            !Object.prototype.hasOwnProperty.call(selector.selector, "boolean")
          ) {
            return;
          }

          selector.classList.add("meteocat-boolean-row");
          const booleanSelector = selector.shadowRoot?.querySelector("ha-selector-boolean");
          if (!booleanSelector) return;

          const applySwitchHeight = () => {
            addStyle(booleanSelector.shadowRoot, `ha-switch { min-height: 40px; }`);
          };

          if (typeof booleanSelector.updateComplete?.then === "function") {
            booleanSelector.updateComplete.then(applySwitchHeight).catch(() => {});
          } else {
            applySwitchHeight();
          }
        };

        if (typeof selector.updateComplete?.then === "function") {
          selector.updateComplete.then(apply).catch(() => {});
        } else {
          apply();
        }
      };

      const apply = () => {
        applyFormSpacing();
        form.shadowRoot?.querySelectorAll("ha-selector").forEach(applyBooleanRow);
      };

      if (typeof form.updateComplete?.then === "function") {
        form.updateComplete.then(() => {
          apply();
          if (typeof requestAnimationFrame === "function") requestAnimationFrame(apply);
        }).catch(() => {});
      } else {
        apply();
      }
    } catch (err) {
      console.debug("MeteocatCardEditor: compact form styles skipped", err);
    }
  }

  // ------------------------------
  // 🔹 Renderizado del formulario
  // ------------------------------
  _render() {
    if (!this.shadowRoot) return;
    this.shadowRoot.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "mc-editor";
    const style = document.createElement("style");
    style.textContent = `
      :host {
        display: block;
        --mc-label-font-size: 0.9rem;
      }

      * { box-sizing: border-box; }

      .mc-editor {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 2px 0 8px;
      }

      .mc-section {
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.24));
        border-radius: 14px;
        background: var(--ha-card-background, var(--card-background-color, transparent));
        overflow: hidden;
        transition: border-color 0.2s ease, box-shadow 0.2s ease;
      }

      .mc-section[open] {
        border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 35%, var(--divider-color, rgba(127, 127, 127, 0.24)));
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.07);
      }

      .mc-section-summary {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 14px;
        cursor: pointer;
        list-style: none;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: background-color 0.15s ease;
      }

      .mc-section-summary::-webkit-details-marker { display: none; }
      .mc-section-summary::marker { content: ""; }

      .mc-section-summary:hover {
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
      }

      .mc-section-summary:focus-visible {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: -2px;
        border-radius: 14px;
      }

      .mc-section-icon {
        flex: 0 0 auto;
        width: 34px;
        height: 34px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        color: var(--primary-color, #03a9f4);
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
      }

      .mc-section-icon svg {
        width: 20px;
        height: 20px;
      }

      .mc-section-titles {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .mc-section-title {
        font-size: 0.98rem;
        font-weight: 600;
        color: var(--primary-text-color);
        line-height: 1.25;
      }

      .mc-section-sub {
        font-size: 0.78rem;
        color: var(--secondary-text-color);
        line-height: 1.3;
      }

      .mc-section-meta {
        flex: 0 0 auto;
        min-width: 34px;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
        color: var(--secondary-text-color);
        font-size: 0.72rem;
        font-weight: 600;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }

      .mc-section-chevron {
        flex: 0 0 auto;
        width: 20px;
        height: 20px;
        color: var(--secondary-text-color);
        transition: transform 0.2s ease;
      }

      .mc-section-chevron svg {
        width: 20px;
        height: 20px;
      }

      .mc-section[open] .mc-section-chevron {
        transform: rotate(180deg);
      }

      .mc-section-body {
        padding: 0 14px 12px;
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.14));
      }

      .mc-section-body ha-form {
        display: block;
        padding-top: 8px;
      }

      .mc-section-body ha-form ha-formfield {
        min-height: 36px;
      }

      .mc-subsection {
        padding-top: 10px;
      }

      .mc-subsection + .mc-subsection {
        margin-top: 6px;
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.14));
      }

      .mc-subsection-title {
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0 0 2px;
        font-size: 0.95rem;
        font-weight: 600;
        letter-spacing: 0;
        color: var(--primary-text-color);
        line-height: 1.3;
      }

      .mc-subsection-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        width: 28px;
        height: 28px;
        border-radius: 8px;
        color: var(--primary-color, #03a9f4);
        background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
      }

      .mc-subsection-icon svg {
        width: 18px;
        height: 18px;
      }

      .error {
        color: var(--error-color);
        padding: 16px;
      }
    `;
    wrapper.appendChild(style);

    // Si no existe ha-form → error amigable
    if (!customElements.get("ha-form")) {
      const errorDiv = document.createElement("div");
      errorDiv.className = "error";
      errorDiv.textContent = getTranslation(this._hass, "editor_not_available");
      wrapper.appendChild(errorDiv);
      this.shadowRoot.appendChild(wrapper);
      return;
    }

    try {
      // === Formularios ===
      const makeForm = (data, schema) => {
        const f = document.createElement("ha-form");
        f.hass = this._hass;
        f.data = data;
        f.schema = schema;
        f.computeLabel = (s) => getTranslation(this._hass, s.name || s.label);
        f.computeHelper = (s) => getTranslation(this._hass, `helper_${s.name || ""}`, {}, "");
        return f;
      };

      // Tarjeta
      const cardForm = makeForm(
        {
          entity: this._config.entity,
          default_forecast_view: this._config.default_forecast_view || "daily",
          option_show_astronomy: this._config.option_show_astronomy,
          option_show_chart: this._config.option_show_chart,
          option_detail_tap_more_info: this._config.option_detail_tap_more_info,
        },
        [
          { name: "entity", selector: { entity: { filter: [{ domain: "weather", integration: "meteocat" }] } } },
          {
            name: "default_forecast_view",
            selector: {
              select: {
                options: [
                  { value: "daily", label: getTranslation(this._hass, "daily") },
                  { value: "hourly", label: getTranslation(this._hass, "hourly") },
                ],
              },
            },
          },
          { name: "option_show_astronomy", selector: { boolean: {} } },
          { name: "option_show_chart", selector: { boolean: {} } },
          { name: "option_detail_tap_more_info", selector: { boolean: {} } },
        ]
      );

      // Cabecera e iconos
      const headerForm = makeForm(
        {
          header_style: getHeaderStyle(this._config),
          icon_path_type: this._config.icon_path_type,
          option_static_icons: this._config.option_static_icons,
        },
        [
          {
            name: "header_style",
            selector: {
              select: {
                options: [
                  { value: "classic", label: getTranslation(this._hass, "header_style_classic") },
                  { value: "classic_effects", label: getTranslation(this._hass, "header_style_classic_effects") },
                  { value: "realistic", label: getTranslation(this._hass, "header_style_realistic") },
                ],
              },
            },
          },
          {
            name: "icon_path_type",
            selector: {
              select: {
                options: [
                  { value: "marketplace", label: getTranslation(this._hass, "icon_path_type_marketplace") },
                  { value: "manual", label: getTranslation(this._hass, "icon_path_type_manual") },
                ],
              },
            },
          },
          { name: "option_static_icons", selector: { boolean: {} } },
        ]
      );

      // Alertas
      const alertsForm = makeForm(
        {
          option_show_alert_badges: this._config.option_show_alert_badges,
          option_alert_details_collapsed: this._config.option_alert_details_collapsed,
          option_highlight_alert_details: this._config.option_highlight_alert_details,
        },
        [
          { name: "option_show_alert_badges", selector: { boolean: {} } },
          { name: "option_alert_details_collapsed", selector: { boolean: {} } },
          { name: "option_highlight_alert_details", selector: { boolean: {} } },
        ]
      );

      // Detalles actuales: sol
      const sunForm = makeForm(
        {
          option_show_sun_info: this._config.option_show_sun_info,
          option_show_sun_times: this._config.option_show_sun_times,
        },
        [
          { name: "option_show_sun_info", selector: { boolean: {} } },
          { name: "option_show_sun_times", selector: { boolean: {} } },
        ]
      );

      // Detalles actuales: luna
      const moonForm = makeForm(
        {
          option_show_moon_info: this._config.option_show_moon_info,
          option_show_moon_times: this._config.option_show_moon_times,
        },
        [
          { name: "option_show_moon_info", selector: { boolean: {} } },
          { name: "option_show_moon_times", selector: { boolean: {} } },
        ]
      );

      // Detalles actuales: otros
      const otherForm = makeForm(
        {
          option_show_eto: this._config.option_show_eto,
        },
        [
          { name: "option_show_eto", selector: { boolean: {} } },
        ]
      );

      // === Manejador común de eventos ===
      const handleChange = (ev) => {
        const v = ev.detail.value || {};
        const updated = { ...this._config, ...v };
        delete updated.header_style;
        updated.type = "custom:meteocat-card";
        if (v.header_style === "realistic") {
          updated.icon_pack = "photoreal_header";
          updated.option_weather_effects = "subtle";
        } else if (v.header_style === "classic_effects") {
          updated.icon_pack = "classic";
          updated.option_weather_effects = "subtle";
        } else if (v.header_style === "classic") {
          updated.icon_pack = "classic";
          updated.option_weather_effects = "off";
        }
        updated.icon_pack =
          updated.icon_pack === "photoreal" ||
          updated.icon_pack === "photoreal_header"
            ? updated.icon_pack
            : "classic";
        updated.option_weather_effects = normalizeWeatherEffects(
          updated.option_weather_effects
        );
        const iconPathType = normalizeIconPathType(v.icon_path_type);
        if (
          v.icon_path_type !== undefined &&
          iconPathType !== this._config.icon_path_type
        ) {
          updated.icon_path_type = iconPathType;
          updated.iconPath =
            iconPathType === "manual" ? MANUAL_ICON_PATH : MARKETPLACE_ICON_PATH;
        }
        this._config = updated;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: updated }, bubbles: true, composed: true }));
      };

      const forms = [cardForm, headerForm, alertsForm, sunForm, moonForm, otherForm];
      forms.forEach((f) => f.addEventListener("value-changed", handleChange));

      // === Montaje del DOM ===
      const countEnabled = (keys) =>
        keys.reduce((total, key) => total + (this._config[key] ? 1 : 0), 0);

      const makeSubsection = (icon, titleKey, form) => {
        const subsection = document.createElement("div");
        subsection.className = "mc-subsection";
        const title = document.createElement("div");
        title.className = "mc-subsection-title";
        title.innerHTML = `<span class="mc-subsection-icon">${sectionIconSvg(icon)}</span><span></span>`;
        title.querySelector("span:last-child").textContent =
          getTranslation(this._hass, titleKey);
        subsection.append(title, form);
        return subsection;
      };

      const makeSection = ({
        key,
        icon,
        titleKey,
        subtitleKey,
        content,
        meta = "",
        defaultOpen = true,
      }) => {
        const details = document.createElement("details");
        details.className = "mc-section";
        details.dataset.section = key;
        details.open = this._openSections[key] ?? defaultOpen;

        const summary = document.createElement("summary");
        summary.className = "mc-section-summary";
        summary.innerHTML = `
          <span class="mc-section-icon">${sectionIconSvg(icon)}</span>
          <span class="mc-section-titles">
            <span class="mc-section-title"></span>
            <span class="mc-section-sub"></span>
          </span>
          ${meta ? `<span class="mc-section-meta">${meta}</span>` : ""}
          <span class="mc-section-chevron">${sectionIconSvg("chevron")}</span>
        `;
        summary.querySelector(".mc-section-title").textContent =
          getTranslation(this._hass, titleKey);
        summary.querySelector(".mc-section-sub").textContent =
          getTranslation(this._hass, subtitleKey);

        const body = document.createElement("div");
        body.className = "mc-section-body";
        if (Array.isArray(content)) {
          body.append(...content);
        } else {
          body.appendChild(content);
        }

        details.addEventListener("toggle", () => {
          this._openSections[key] = details.open;
        });
        details.append(summary, body);
        return details;
      };

      wrapper.append(
        makeSection({
          key: "card",
          icon: "card",
          titleKey: "section_card",
          subtitleKey: "section_card_sub",
          content: cardForm,
        }),
        makeSection({
          key: "header",
          icon: "header",
          titleKey: "section_header",
          subtitleKey: "section_header_sub",
          content: headerForm,
        }),
        makeSection({
          key: "alerts",
          icon: "alerts",
          titleKey: "section_alerts",
          subtitleKey: "section_alerts_sub",
          content: alertsForm,
          meta: `${countEnabled([
            "option_show_alert_badges",
            "option_alert_details_collapsed",
            "option_highlight_alert_details",
          ])}/3`,
          defaultOpen: false,
        }),
        makeSection({
          key: "details",
          icon: "details",
          titleKey: "section_details",
          subtitleKey: "section_details_sub",
          content: [
            makeSubsection("sun", "subsection_sun", sunForm),
            makeSubsection("moon", "subsection_moon", moonForm),
            makeSubsection("other", "subsection_other", otherForm),
          ],
          meta: `${countEnabled([
            "option_show_sun_info",
            "option_show_sun_times",
            "option_show_moon_info",
            "option_show_moon_times",
            "option_show_eto",
          ])}/5`,
          defaultOpen: false,
        })
      );

      this.shadowRoot.appendChild(wrapper);
      forms.forEach((form) => this._compactEditorForm(form));
      this._form = { cardForm, headerForm, alertsForm, sunForm, moonForm, otherForm };
    } catch (err) {
      console.error("MeteocatCardEditor render error:", err);
      const errorDiv = document.createElement("div");
      errorDiv.className = "error";
      errorDiv.textContent = getTranslation(this._hass, "editor_not_available");
      wrapper.appendChild(errorDiv);
      this.shadowRoot.appendChild(wrapper);
    }
  }
}

// Registrar custom element
if (!customElements.get("meteocat-card-editor")) {
  customElements.define("meteocat-card-editor", MeteocatCardEditor);
}
