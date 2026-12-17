// ---- 00-header.js ----
/*!
 * Cielo Weather Card 0.1.7
 * A living sky for Home Assistant weather entities.
 * Generated from src/ via build.mjs. Edit the source modules rather than this bundle.
 */
const VERSION = "0.1.7";
const CARD_TYPE = "cielo-weather-card";
const EDITOR_TYPE = "cielo-weather-card-editor";

const CLOCK_SIZES = ["small", "medium", "large", "xlarge"];
const CLOCK_STYLES = ["minimal", "stack", "flip", "analog"];

// show_clock is intentionally omitted from DEFAULTS because its default depends on layout
// (true in kiosk wall panels, false in standard dashboard cards).
const DEFAULTS = {
  show_metrics: true,
  show_hourly: true,
  show_daily: true,
  metrics: ["wind", "humidity", "precipitation", "uv_index", "pressure"],
  hours_to_show: 24,
  forecast_days: 7,
  sky_height: 220,
  scenery: "mountains",
  quality: "auto",
  animations: true,
  parallax: true,
  decimals: 0,
  layout: "card",
  clock_style: "minimal",
  clock_size: "medium",
};

const METRIC_KEYS = [
  "feels_like",
  "wind",
  "wind_gust",
  "humidity",
  "precipitation",
  "uv_index",
  "pressure",
  "visibility",
  "dew_point",
  "cloud_coverage",
  "sunrise",
  "sunset",
];

// ---- 10-i18n.js ----
// Card-owned UI strings. Weather condition labels prefer Home Assistant's built-in
// localization via hass.formatEntityState; cond_* entries serve as fallbacks.
const STRINGS = {
  en: {
    now: "Now",
    today: "Today",
    tomorrow: "Tomorrow",
    feels_like: "Feels like",
    high: "High",
    low: "Low",
    humidity: "Humidity",
    wind: "Wind",
    wind_gust: "Gusts",
    precipitation: "Precipitation",
    uv_index: "UV index",
    pressure: "Pressure",
    visibility: "Visibility",
    dew_point: "Dew point",
    cloud_coverage: "Cloud cover",
    sunrise: "Sunrise",
    sunset: "Sunset",
    polar_night: "Polar night",
    midnight_sun: "Midnight sun",
    uv_low: "Low",
    uv_moderate: "Moderate",
    uv_high: "High",
    uv_very_high: "Very high",
    uv_extreme: "Extreme",
    entity_missing: "Weather entity not found: {entity}",
    no_entity: "Select a weather entity in the card settings to get started.",
    hourly_missing: "Hourly forecast is not available for this day.",
    graph_label: "Hourly forecast. Use the arrow keys to move through the hours.",
    back_to_now: "Return to current weather",
    open_details: "Open weather details",
    cond_sunny: "Sunny",
    "cond_clear-night": "Clear night",
    cond_partlycloudy: "Partly cloudy",
    cond_cloudy: "Cloudy",
    cond_fog: "Fog",
    cond_rainy: "Rain",
    cond_pouring: "Heavy rain",
    cond_lightning: "Thunderstorm",
    "cond_lightning-rainy": "Storm & rain",
    cond_snowy: "Snow",
    "cond_snowy-rainy": "Rain & snow",
    cond_hail: "Hail",
    cond_windy: "Windy",
    "cond_windy-variant": "Windy & cloudy",
    cond_exceptional: "Exceptional",
    cond_unavailable: "Unavailable",
    cond_unknown: "Unknown",
    editor_entity: "Weather entity",
    editor_name: "Display name",
    editor_show_metrics: "Metrics",
    editor_show_hourly: "Hourly graph",
    editor_show_daily: "Daily forecast",
    editor_metrics: "Visible metrics",
    editor_hours_to_show: "Hours shown",
    editor_forecast_days: "Forecast days",
    editor_decimals: "Temperature decimals",
    editor_sky_height: "Sky height",
    editor_scenery: "Landscape",
    editor_quality: "Render quality",
    editor_animations: "Animations",
    editor_parallax: "Pointer parallax",
    section_content: "Forecast & metrics",
    section_sky: "Sky & atmosphere",
    scenery_mountains: "Mountains",
    scenery_hills: "Hills",
    scenery_none: "Open horizon",
    quality_auto: "Automatic",
    quality_low: "Low (battery saver)",
    quality_medium: "Balanced",
    quality_high: "High",
    quality_cinema: "Cinema (powerful devices)",
    helper_name: "Leave blank to use the weather entity's name.",
    helper_quality: "Automatic adapts rendering detail to keep motion smooth on every device.",
    helper_animations: "When disabled, Cielo renders a crisp still frame refreshed every minute.",
    helper_parallax: "Subtly shifts the landscape layers as your pointer moves across the sky.",
    editor_layout: "Layout",
    layout_card: "Card",
    layout_kiosk: "Wall panel",
    editor_show_clock: "Clock and date",
    editor_clock_style: "Clock style",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Stacked",
    clock_style_flip: "Flip",
    clock_style_analog: "Analog",
    editor_clock_size: "Clock size",
    clock_size_small: "Small",
    clock_size_medium: "Medium",
    clock_size_large: "Large",
    clock_size_xlarge: "Extra large",
    helper_layout: "Wall panel turns a Panel view into a full-screen living sky with a large clock and translucent forecast.",
  },
  it: {
    now: "Adesso",
    today: "Oggi",
    tomorrow: "Domani",
    feels_like: "Percepita",
    high: "Max",
    low: "Min",
    humidity: "Umidità",
    wind: "Vento",
    wind_gust: "Raffiche",
    precipitation: "Precipitazioni",
    uv_index: "Indice UV",
    pressure: "Pressione",
    visibility: "Visibilità",
    dew_point: "Punto di rugiada",
    cloud_coverage: "Nuvolosità",
    sunrise: "Alba",
    sunset: "Tramonto",
    polar_night: "Notte polare",
    midnight_sun: "Sole di mezzanotte",
    uv_low: "Basso",
    uv_moderate: "Moderato",
    uv_high: "Alto",
    uv_very_high: "Molto alto",
    uv_extreme: "Estremo",
    entity_missing: "Entità meteo non trovata: {entity}",
    no_entity: "Seleziona un'entità meteo nelle impostazioni della card per iniziare.",
    hourly_missing: "Previsione oraria non disponibile per questa giornata.",
    graph_label: "Previsione oraria. Usa i tasti freccia per scorrere le ore.",
    back_to_now: "Torna alle condizioni attuali",
    open_details: "Apri i dettagli meteo",
    cond_sunny: "Soleggiato",
    "cond_clear-night": "Notte serena",
    cond_partlycloudy: "Parzialmente nuvoloso",
    cond_cloudy: "Nuvoloso",
    cond_fog: "Nebbia",
    cond_rainy: "Pioggia",
    cond_pouring: "Pioggia intensa",
    cond_lightning: "Temporale",
    "cond_lightning-rainy": "Temporale con pioggia",
    cond_snowy: "Neve",
    "cond_snowy-rainy": "Pioggia e neve",
    cond_hail: "Grandine",
    cond_windy: "Ventoso",
    "cond_windy-variant": "Ventoso e nuvoloso",
    cond_exceptional: "Eccezionale",
    cond_unavailable: "Non disponibile",
    cond_unknown: "Sconosciuto",
    editor_entity: "Entità meteo",
    editor_name: "Nome visualizzato",
    editor_show_metrics: "Metriche",
    editor_show_hourly: "Grafico orario",
    editor_show_daily: "Previsione giornaliera",
    editor_metrics: "Metriche visibili",
    editor_hours_to_show: "Ore nel grafico",
    editor_forecast_days: "Giorni di previsione",
    editor_decimals: "Decimali temperatura",
    editor_sky_height: "Altezza del cielo",
    editor_scenery: "Paesaggio",
    editor_quality: "Qualità grafica",
    editor_animations: "Animazioni",
    editor_parallax: "Effetto parallasse",
    section_content: "Previsioni e metriche",
    section_sky: "Cielo e atmosfera",
    scenery_mountains: "Montagne",
    scenery_hills: "Colline",
    scenery_none: "Orizzonte aperto",
    quality_auto: "Automatica",
    quality_low: "Bassa (risparmio energetico)",
    quality_medium: "Bilanciata",
    quality_high: "Alta",
    quality_cinema: "Cinema (dispositivi potenti)",
    helper_name: "Lascia vuoto per usare il nome dell'entità meteo.",
    helper_quality: "Automatica adatta il dettaglio grafico per mantenere la fluidità su ogni dispositivo.",
    helper_animations: "Se disattivate, il cielo resta fisso in un fotogramma nitido aggiornato ogni minuto.",
    helper_parallax: "Muove delicatamente i piani del paesaggio mentre il puntatore attraversa il cielo.",
    editor_layout: "Layout",
    layout_card: "Card",
    layout_kiosk: "Pannello a parete",
    editor_show_clock: "Orologio e data",
    editor_clock_style: "Stile orologio",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Impilato",
    clock_style_flip: "Flip",
    clock_style_analog: "Analogico",
    editor_clock_size: "Dimensione orologio",
    clock_size_small: "Piccola",
    clock_size_medium: "Media",
    clock_size_large: "Grande",
    clock_size_xlarge: "Molto grande",
    helper_layout: "Pannello a parete trasforma una vista Pannello in un display a tutto schermo con cielo vivo, grande orologio e previsioni.",
  },
  de: {
    now: "Jetzt",
    today: "Heute",
    tomorrow: "Morgen",
    feels_like: "Gefühlt",
    high: "Max",
    low: "Min",
    humidity: "Luftfeuchte",
    wind: "Wind",
    wind_gust: "Böen",
    precipitation: "Niederschlag",
    uv_index: "UV-Index",
    pressure: "Luftdruck",
    visibility: "Sichtweite",
    dew_point: "Taupunkt",
    cloud_coverage: "Bewölkung",
    sunrise: "Sonnenaufgang",
    sunset: "Sonnenuntergang",
    polar_night: "Polarnacht",
    midnight_sun: "Mitternachtssonne",
    uv_low: "Niedrig",
    uv_moderate: "Mäßig",
    uv_high: "Hoch",
    uv_very_high: "Sehr hoch",
    uv_extreme: "Extrem",
    entity_missing: "Wetter-Entität nicht gefunden: {entity}",
    no_entity: "Wähle in den Karteneinstellungen eine Wetter-Entität aus, um zu beginnen.",
    hourly_missing: "Für diesen Tag ist keine stündliche Vorhersage verfügbar.",
    graph_label: "Stündliche Vorhersage. Nutze die Pfeiltasten, um durch die Stunden zu wechseln.",
    back_to_now: "Zurück zum aktuellen Wetter",
    open_details: "Wetterdetails öffnen",
    cond_sunny: "Sonnig",
    "cond_clear-night": "Klare Nacht",
    cond_partlycloudy: "Teilweise bewölkt",
    cond_cloudy: "Bewölkt",
    cond_fog: "Nebel",
    cond_rainy: "Regen",
    cond_pouring: "Starkregen",
    cond_lightning: "Gewitter",
    "cond_lightning-rainy": "Gewitter mit Regen",
    cond_snowy: "Schnee",
    "cond_snowy-rainy": "Schneeregen",
    cond_hail: "Hagel",
    cond_windy: "Windig",
    "cond_windy-variant": "Windig und bewölkt",
    cond_exceptional: "Außergewöhnlich",
    cond_unavailable: "Nicht verfügbar",
    cond_unknown: "Unbekannt",
    editor_entity: "Wetter-Entität",
    editor_name: "Anzeigename",
    editor_show_metrics: "Messwerte",
    editor_show_hourly: "Stundengrafik",
    editor_show_daily: "Tagesvorhersage",
    editor_metrics: "Angezeigte Messwerte",
    editor_hours_to_show: "Stunden im Verlauf",
    editor_forecast_days: "Vorhersagetage",
    editor_decimals: "Nachkommastellen",
    editor_sky_height: "Höhe des Himmels",
    editor_scenery: "Landschaft",
    editor_quality: "Darstellungsqualität",
    editor_animations: "Animationen",
    editor_parallax: "Parallax-Effekt",
    section_content: "Vorhersage & Messwerte",
    section_sky: "Himmel & Atmosphäre",
    scenery_mountains: "Berge",
    scenery_hills: "Hügel",
    scenery_none: "Offener Horizont",
    quality_auto: "Automatisch",
    quality_low: "Niedrig (energiesparend)",
    quality_medium: "Ausgewogen",
    quality_high: "Hoch",
    quality_cinema: "Kino (leistungsstarke Geräte)",
    helper_name: "Leer lassen, um den Namen der Wetter-Entität zu verwenden.",
    helper_quality: "Automatisch passt die Detailstufe an, damit der Himmel auf jedem Gerät flüssig bleibt.",
    helper_animations: "Im ausgeschalteten Zustand zeigt Cielo ein klares Standbild, das jede Minute aktualisiert wird.",
    helper_parallax: "Bewegt die Landschaftsebenen sanft mit, wenn der Zeiger über den Himmel fährt.",
    editor_layout: "Layout",
    layout_card: "Karte",
    layout_kiosk: "Wandpanel",
    editor_show_clock: "Uhr und Datum",
    editor_clock_style: "Uhrstil",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Gestapelt",
    clock_style_flip: "Klappzahlen",
    clock_style_analog: "Analog",
    editor_clock_size: "Uhrgröße",
    clock_size_small: "Klein",
    clock_size_medium: "Mittel",
    clock_size_large: "Groß",
    clock_size_xlarge: "Sehr groß",
    helper_layout: "Wandpanel verwandelt eine Panel-Ansicht in ein Vollbild-Display mit lebendigem Himmel, großer Uhr und Vorhersage.",
  },
  fr: {
    now: "Maintenant",
    today: "Aujourd'hui",
    tomorrow: "Demain",
    feels_like: "Ressenti",
    high: "Max",
    low: "Min",
    humidity: "Humidité",
    wind: "Vent",
    wind_gust: "Rafales",
    precipitation: "Précipitations",
    uv_index: "Indice UV",
    pressure: "Pression",
    visibility: "Visibilité",
    dew_point: "Point de rosée",
    cloud_coverage: "Couverture nuageuse",
    sunrise: "Lever du soleil",
    sunset: "Coucher du soleil",
    polar_night: "Nuit polaire",
    midnight_sun: "Soleil de minuit",
    uv_low: "Faible",
    uv_moderate: "Modéré",
    uv_high: "Élevé",
    uv_very_high: "Très élevé",
    uv_extreme: "Extrême",
    entity_missing: "Entité météo introuvable : {entity}",
    no_entity: "Sélectionnez une entité météo dans les réglages de la carte pour commencer.",
    hourly_missing: "Aucune prévision horaire disponible pour cette journée.",
    graph_label: "Prévision horaire. Utilisez les flèches pour parcourir les heures.",
    back_to_now: "Revenir aux conditions actuelles",
    open_details: "Ouvrir les détails météo",
    cond_sunny: "Ensoleillé",
    "cond_clear-night": "Nuit dégagée",
    cond_partlycloudy: "Partiellement nuageux",
    cond_cloudy: "Nuageux",
    cond_fog: "Brouillard",
    cond_rainy: "Pluie",
    cond_pouring: "Pluie forte",
    cond_lightning: "Orage",
    "cond_lightning-rainy": "Orage et pluie",
    cond_snowy: "Neige",
    "cond_snowy-rainy": "Pluie et neige",
    cond_hail: "Grêle",
    cond_windy: "Venteux",
    "cond_windy-variant": "Venteux et nuageux",
    cond_exceptional: "Exceptionnel",
    cond_unavailable: "Indisponible",
    cond_unknown: "Inconnu",
    editor_entity: "Entité météo",
    editor_name: "Nom affiché",
    editor_show_metrics: "Indicateurs",
    editor_show_hourly: "Graphique horaire",
    editor_show_daily: "Prévision quotidienne",
    editor_metrics: "Indicateurs affichés",
    editor_hours_to_show: "Heures affichées",
    editor_forecast_days: "Jours de prévision",
    editor_decimals: "Décimales de température",
    editor_sky_height: "Hauteur du ciel",
    editor_scenery: "Paysage",
    editor_quality: "Qualité graphique",
    editor_animations: "Animations",
    editor_parallax: "Effet de parallaxe",
    section_content: "Prévisions et indicateurs",
    section_sky: "Ciel et atmosphère",
    scenery_mountains: "Montagnes",
    scenery_hills: "Collines",
    scenery_none: "Horizon dégagé",
    quality_auto: "Automatique",
    quality_low: "Basse (économie d'énergie)",
    quality_medium: "Équilibrée",
    quality_high: "Élevée",
    quality_cinema: "Cinéma (appareils puissants)",
    helper_name: "Laissez vide pour reprendre le nom de l'entité météo.",
    helper_quality: "Automatique ajuste le niveau de détail pour préserver la fluidité sur chaque appareil.",
    helper_animations: "Une fois désactivées, Cielo affiche une image fixe nette actualisée chaque minute.",
    helper_parallax: "Déplace subtilement les plans du paysage au passage du pointeur sur le ciel.",
    editor_layout: "Disposition",
    layout_card: "Carte",
    layout_kiosk: "Panneau mural",
    editor_show_clock: "Horloge et date",
    editor_clock_style: "Style d'horloge",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Empilé",
    clock_style_flip: "À volets",
    clock_style_analog: "Analogique",
    editor_clock_size: "Taille de l'horloge",
    clock_size_small: "Petite",
    clock_size_medium: "Moyenne",
    clock_size_large: "Grande",
    clock_size_xlarge: "Très grande",
    helper_layout: "Panneau mural transforme une vue panneau en écran complet avec ciel vivant, grande horloge et prévisions translucides.",
  },
  es: {
    now: "Ahora",
    today: "Hoy",
    tomorrow: "Mañana",
    feels_like: "Sensación",
    high: "Máx",
    low: "Mín",
    humidity: "Humedad",
    wind: "Viento",
    wind_gust: "Ráfagas",
    precipitation: "Precipitación",
    uv_index: "Índice UV",
    pressure: "Presión",
    visibility: "Visibilidad",
    dew_point: "Punto de rocío",
    cloud_coverage: "Nubosidad",
    sunrise: "Amanecer",
    sunset: "Atardecer",
    polar_night: "Noche polar",
    midnight_sun: "Sol de medianoche",
    uv_low: "Bajo",
    uv_moderate: "Moderado",
    uv_high: "Alto",
    uv_very_high: "Muy alto",
    uv_extreme: "Extremo",
    entity_missing: "Entidad meteorológica no encontrada: {entity}",
    no_entity: "Selecciona una entidad meteorológica en los ajustes de la tarjeta para empezar.",
    hourly_missing: "No hay previsión por horas disponible para este día.",
    graph_label: "Previsión por horas. Usa las flechas para recorrer las horas.",
    back_to_now: "Volver al tiempo actual",
    open_details: "Abrir detalles del tiempo",
    cond_sunny: "Soleado",
    "cond_clear-night": "Noche despejada",
    cond_partlycloudy: "Parcialmente nublado",
    cond_cloudy: "Nublado",
    cond_fog: "Niebla",
    cond_rainy: "Lluvia",
    cond_pouring: "Lluvia intensa",
    cond_lightning: "Tormenta",
    "cond_lightning-rainy": "Tormenta con lluvia",
    cond_snowy: "Nieve",
    "cond_snowy-rainy": "Aguanieve",
    cond_hail: "Granizo",
    cond_windy: "Ventoso",
    "cond_windy-variant": "Ventoso y nublado",
    cond_exceptional: "Excepcional",
    cond_unavailable: "No disponible",
    cond_unknown: "Desconocido",
    editor_entity: "Entidad meteorológica",
    editor_name: "Nombre visible",
    editor_show_metrics: "Métricas",
    editor_show_hourly: "Gráfico por horas",
    editor_show_daily: "Previsión diaria",
    editor_metrics: "Métricas visibles",
    editor_hours_to_show: "Horas mostradas",
    editor_forecast_days: "Días de previsión",
    editor_decimals: "Decimales de temperatura",
    editor_sky_height: "Altura del cielo",
    editor_scenery: "Paisaje",
    editor_quality: "Calidad gráfica",
    editor_animations: "Animaciones",
    editor_parallax: "Efecto paralaje",
    section_content: "Previsión y métricas",
    section_sky: "Cielo y atmósfera",
    scenery_mountains: "Montañas",
    scenery_hills: "Colinas",
    scenery_none: "Horizonte abierto",
    quality_auto: "Automática",
    quality_low: "Baja (ahorro de batería)",
    quality_medium: "Equilibrada",
    quality_high: "Alta",
    quality_cinema: "Cine (dispositivos potentes)",
    helper_name: "Déjalo vacío para usar el nombre de la entidad meteorológica.",
    helper_quality: "Automática ajusta el detalle gráfico para mantener la fluidez en cualquier dispositivo.",
    helper_animations: "Cuando están desactivadas, Cielo muestra una imagen fija nítida actualizada cada minuto.",
    helper_parallax: "Desplaza con suavidad los planos del paisaje al mover el puntero sobre el cielo.",
    editor_layout: "Diseño",
    layout_card: "Tarjeta",
    layout_kiosk: "Panel de pared",
    editor_show_clock: "Reloj y fecha",
    editor_clock_style: "Estilo del reloj",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Apilado",
    clock_style_flip: "Solapas",
    clock_style_analog: "Analógico",
    editor_clock_size: "Tamaño del reloj",
    clock_size_small: "Pequeño",
    clock_size_medium: "Mediano",
    clock_size_large: "Grande",
    clock_size_xlarge: "Muy grande",
    helper_layout: "Panel de pared convierte una vista de panel en una pantalla completa con cielo vivo, reloj grande y previsión translúcida.",
  },
  cs: {
    now: "Teď",
    today: "Dnes",
    tomorrow: "Zítra",
    feels_like: "Pocitově",
    high: "Max",
    low: "Min",
    humidity: "Vlhkost",
    wind: "Vítr",
    wind_gust: "Nárazy",
    precipitation: "Srážky",
    uv_index: "UV index",
    pressure: "Tlak",
    visibility: "Viditelnost",
    dew_point: "Rosný bod",
    cloud_coverage: "Oblačnost",
    sunrise: "Východ slunce",
    sunset: "Západ slunce",
    polar_night: "Polární noc",
    midnight_sun: "Půlnoční slunce",
    uv_low: "Nízký",
    uv_moderate: "Střední",
    uv_high: "Vysoký",
    uv_very_high: "Velmi vysoký",
    uv_extreme: "Extrémní",
    entity_missing: "Entita počasí nebyla nalezena: {entity}",
    no_entity: "Pro začátek vyberte v nastavení karty entitu počasí.",
    hourly_missing: "Hodinová předpověď pro tento den není k dispozici.",
    graph_label: "Hodinová předpověď. Mezi hodinami se posunete šipkami.",
    back_to_now: "Zpět na aktuální počasí",
    open_details: "Otevřít podrobnosti o počasí",
    cond_sunny: "Slunečno",
    "cond_clear-night": "Jasná noc",
    cond_partlycloudy: "Polojasno",
    cond_cloudy: "Oblačno",
    cond_fog: "Mlha",
    cond_rainy: "Déšť",
    cond_pouring: "Silný déšť",
    cond_lightning: "Bouřka",
    "cond_lightning-rainy": "Bouřka s deštěm",
    cond_snowy: "Sněžení",
    "cond_snowy-rainy": "Déšť se sněhem",
    cond_hail: "Krupobití",
    cond_windy: "Větrno",
    "cond_windy-variant": "Větrno a oblačno",
    cond_exceptional: "Výjimečné počasí",
    cond_unavailable: "Nedostupné",
    cond_unknown: "Neznámé",
    editor_entity: "Entita počasí",
    editor_name: "Zobrazovaný název",
    editor_show_metrics: "Údaje",
    editor_show_hourly: "Hodinový graf",
    editor_show_daily: "Denní předpověď",
    editor_metrics: "Zobrazené údaje",
    editor_hours_to_show: "Počet hodin",
    editor_forecast_days: "Počet dní předpovědi",
    editor_decimals: "Desetinná místa teploty",
    editor_sky_height: "Výška oblohy",
    editor_scenery: "Krajina",
    editor_quality: "Kvalita vykreslování",
    editor_animations: "Animace",
    editor_parallax: "Paralaxa podle ukazatele",
    section_content: "Předpověď a údaje",
    section_sky: "Obloha a atmosféra",
    scenery_mountains: "Hory",
    scenery_hills: "Kopce",
    scenery_none: "Otevřený obzor",
    quality_auto: "Automatická",
    quality_low: "Nízká (šetří baterii)",
    quality_medium: "Vyvážená",
    quality_high: "Vysoká",
    quality_cinema: "Kino (výkonná zařízení)",
    helper_name: "Ponechte prázdné, chcete-li použít název entity počasí.",
    helper_quality: "Automatická úroveň přizpůsobí detail vykreslování tak, aby pohyb zůstal plynulý na každém zařízení.",
    helper_animations: "Když jsou vypnuté, Cielo zobrazí ostrý statický snímek obnovovaný každou minutu.",
    helper_parallax: "Při pohybu ukazatele po obloze se vrstvy krajiny jemně posouvají.",
    editor_layout: "Rozvržení",
    layout_card: "Karta",
    layout_kiosk: "Nástěnný panel",
    editor_show_clock: "Hodiny a datum",
    editor_clock_style: "Styl hodin",
    clock_style_minimal: "Minimalistický",
    clock_style_stack: "Nad sebou",
    clock_style_flip: "Překlápěcí",
    clock_style_analog: "Analogový",
    editor_clock_size: "Velikost hodin",
    clock_size_small: "Malá",
    clock_size_medium: "Střední",
    clock_size_large: "Velká",
    clock_size_xlarge: "Extra velká",
    helper_layout: "Nástěnný panel promění zobrazení typu Panel v celoobrazovkovou živou oblohu s velkými hodinami a průsvitnou předpovědí.",
  },
  nb: {
    now: "Nå",
    today: "I dag",
    tomorrow: "I morgen",
    feels_like: "Føles som",
    high: "Maks",
    low: "Min",
    humidity: "Luftfuktighet",
    wind: "Vind",
    wind_gust: "Vindkast",
    precipitation: "Nedbør",
    uv_index: "UV-indeks",
    pressure: "Lufttrykk",
    visibility: "Sikt",
    dew_point: "Duggpunkt",
    cloud_coverage: "Skydekke",
    sunrise: "Soloppgang",
    sunset: "Solnedgang",
    polar_night: "Mørketid",
    midnight_sun: "Midnattssol",
    uv_low: "Lav",
    uv_moderate: "Moderat",
    uv_high: "Høy",
    uv_very_high: "Svært høy",
    uv_extreme: "Ekstrem",
    entity_missing: "Fant ikke værentiteten: {entity}",
    no_entity: "Velg en værentitet i kortinnstillingene for å komme i gang.",
    hourly_missing: "Timevarsel er ikke tilgjengelig for denne dagen.",
    graph_label: "Timevarsel. Bruk piltastene for å bla gjennom timene.",
    back_to_now: "Tilbake til været nå",
    open_details: "Åpne værdetaljer",
    cond_sunny: "Sol",
    "cond_clear-night": "Klart",
    cond_partlycloudy: "Delvis skyet",
    cond_cloudy: "Skyet",
    cond_fog: "Tåke",
    cond_rainy: "Regn",
    cond_pouring: "Kraftig regn",
    cond_lightning: "Tordenvær",
    "cond_lightning-rainy": "Tordenvær med regn",
    cond_snowy: "Snø",
    "cond_snowy-rainy": "Sludd",
    cond_hail: "Hagl",
    cond_windy: "Vindfullt",
    "cond_windy-variant": "Vindfullt og skyet",
    cond_exceptional: "Uvanlig vær",
    cond_unavailable: "Utilgjengelig",
    cond_unknown: "Ukjent",
    editor_entity: "Værentitet",
    editor_name: "Visningsnavn",
    editor_show_metrics: "Målinger",
    editor_show_hourly: "Timegraf",
    editor_show_daily: "Dagsprognose",
    editor_metrics: "Synlige målinger",
    editor_hours_to_show: "Timer i grafen",
    editor_forecast_days: "Prognosedager",
    editor_decimals: "Desimaler på temperatur",
    editor_sky_height: "Himmelhøyde",
    editor_scenery: "Landskap",
    editor_quality: "Renderingskvalitet",
    editor_animations: "Animasjoner",
    editor_parallax: "Parallakse med peker",
    section_content: "Prognose og målinger",
    section_sky: "Himmel og atmosfære",
    scenery_mountains: "Fjell",
    scenery_hills: "Åser",
    scenery_none: "Åpen horisont",
    quality_auto: "Automatisk",
    quality_low: "Lav (strømsparing)",
    quality_medium: "Balansert",
    quality_high: "Høy",
    quality_cinema: "Kino (kraftige enheter)",
    helper_name: "La stå tomt for å bruke navnet til værentiteten.",
    helper_quality: "Automatisk tilpasser detaljnivået slik at bevegelsen forblir jevn på alle enheter.",
    helper_animations: "Når dette er av, viser Cielo et skarpt stillbilde som oppdateres hvert minutt.",
    helper_parallax: "Skyver landskapslagene forsiktig når pekeren beveger seg over himmelen.",
    editor_layout: "Oppsett",
    layout_card: "Kort",
    layout_kiosk: "Veggpanel",
    editor_show_clock: "Klokke og dato",
    editor_clock_style: "Klokkestil",
    clock_style_minimal: "Minimal",
    clock_style_stack: "Stablet",
    clock_style_flip: "Flipp",
    clock_style_analog: "Analog",
    editor_clock_size: "Klokkestørrelse",
    clock_size_small: "Liten",
    clock_size_medium: "Middels",
    clock_size_large: "Stor",
    clock_size_xlarge: "Ekstra stor",
    helper_layout: "Veggpanel gjør en panelvisning om til en fullskjerm med levende himmel, stor klokke og gjennomsiktig prognose.",
  },
};

// Localized compass point abbreviations keyed by language code.
const CARDINAL_LETTERS = {
  en: { N: "N", E: "E", S: "S", W: "W" },
  it: { N: "N", E: "E", S: "S", W: "O" },
  de: { N: "N", E: "O", S: "S", W: "W" },
  fr: { N: "N", E: "E", S: "S", W: "O" },
  es: { N: "N", E: "E", S: "S", W: "O" },
  cs: { N: "S", E: "V", S: "J", W: "Z" },
  nb: { N: "N", E: "Ø", S: "S", W: "V" },
};

function langOf(hass) {
  const raw = hass?.locale?.language || hass?.language || "en";
  const base = String(raw).toLowerCase().split(/[-_]/)[0];
  return STRINGS[base] ? base : "en";
}

function t(hass, key, vars) {
  const table = STRINGS[langOf(hass)];
  let s = table[key] ?? STRINGS.en[key];
  if (s === undefined) return vars === null ? undefined : key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
}

// ---- 20-util.js ----
// Shared numeric, locale formatting, unit conversion, and color utilities.

const escapeHtml = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (e0, e1, x) => {
  const k = clamp((x - e0) / (e1 - e0), 0, 1);
  return k * k * (3 - 2 * k);
};
const NO_VALUE = new Set(["unavailable", "unknown", ""]);

const num = (v) => {
  if (v === null || v === undefined || v === "") return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

// Locale-aware number and date formatting aligned with the Home Assistant user profile.

function numberLocale(hass) {
  switch (hass?.locale?.number_format) {
    case "comma_decimal":
      return "en-US";
    case "decimal_comma":
      return "de";
    case "space_comma":
      return "fr";
    case "quote_decimal":
      return "de-CH";
    case "system":
      return undefined;
    default:
      return hass?.locale?.language || hass?.language;
  }
}

const _formatters = new Map();
function cachedFormatter(kind, locale, options) {
  const key = `${kind}|${locale}|${JSON.stringify(options)}`;
  let f = _formatters.get(key);
  if (!f) {
    try {
      f = kind === "n" ? new Intl.NumberFormat(locale, options) : new Intl.DateTimeFormat(locale, options);
    } catch (err) {
      f = kind === "n" ? new Intl.NumberFormat(undefined, options) : new Intl.DateTimeFormat(undefined, { ...options, timeZone: undefined });
    }
    _formatters.set(key, f);
  }
  return f;
}

function formatNumber(hass, value, digits = 0) {
  if (value === undefined || value === null || !Number.isFinite(value)) return "";
  const f = cachedFormatter("n", numberLocale(hass), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: hass?.locale?.number_format !== "none",
  });
  // Normalize -0 produced by rounding near-zero negative values.
  const rounded = Math.round(value * 10 ** digits) / 10 ** digits;
  return f.format(Object.is(rounded, -0) ? 0 : rounded);
}

function timeZoneOf(hass) {
  const tz = hass?.locale?.time_zone;
  if (tz === "server") return hass?.config?.time_zone || undefined;
  return undefined; // "local" or unset delegates to the browser time zone.
}

function hour12Of(hass) {
  const f = hass?.locale?.time_format;
  if (f === "12") return true;
  if (f === "24") return false;
  return undefined; // "language" or "system" defers to locale defaults.
}

function dateLocale(hass) {
  return hass?.locale?.time_format === "system" ? undefined : hass?.locale?.language || hass?.language;
}

// Extract calendar components in the active time zone: { key: "YYYY-MM-DD", hour, minute }.
function dateParts(ms, hass) {
  const f = cachedFormatter("d", "en-CA", {
    timeZone: timeZoneOf(hass),
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const p = {};
  for (const part of f.formatToParts(new Date(ms))) p[part.type] = part.value;
  const hour = Number(p.hour) % 24;
  return { key: `${p.year}-${p.month}-${p.day}`, hour, minute: Number(p.minute) };
}

function formatTime(ms, hass) {
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    hour: "numeric",
    minute: "2-digit",
    hour12: hour12Of(hass),
  }).format(new Date(ms));
}

// Compact axis tick label for the hourly graph (e.g. "15:00" or "3 PM").
function formatHour(ms, hass) {
  const h12 = hour12Of(hass);
  const probe = cachedFormatter("d", dateLocale(hass), { hour: "numeric", hour12: h12, timeZone: timeZoneOf(hass) });
  const uses12 = probe.resolvedOptions().hour12;
  if (uses12) return probe.format(new Date(ms));
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(ms));
}

function formatWeekday(ms, hass, style = "short") {
  return cachedFormatter("d", dateLocale(hass), { timeZone: timeZoneOf(hass), weekday: style }).format(new Date(ms));
}

function formatDayLong(ms, hass) {
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(ms));
}

function formatDayShort(ms, hass) {
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(new Date(ms));
}

function formatMonthDay(ms, hass) {
  return cachedFormatter("d", dateLocale(hass), {
    timeZone: timeZoneOf(hass),
    day: "numeric",
    month: "long",
  }).format(new Date(ms));
}

const capitalize = (s) => (s ? s.charAt(0).toLocaleUpperCase() + s.slice(1) : s);

// Unit conversions and compass bearings.

function windToMs(value, unit) {
  if (value === undefined) return undefined;
  switch (String(unit || "km/h").toLowerCase()) {
    case "m/s":
      return value;
    case "mph":
      return value * 0.44704;
    case "kn":
    case "kt":
    case "knots":
      return value * 0.514444;
    case "ft/s":
      return value * 0.3048;
    case "mm/s":
      return value / 1000;
    default:
      return value / 3.6;
  }
}

const isFahrenheit = (unit) => /F/i.test(String(unit || ""));
const toCelsius = (v, unit) => (v === undefined ? undefined : isFahrenheit(unit) ? ((v - 32) * 5) / 9 : v);
const fromCelsius = (v, unit) => (isFahrenheit(unit) ? (v * 9) / 5 + 32 : v);

const CARDINALS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];

function bearingDeg(b) {
  const n = num(b);
  if (n !== undefined) return ((n % 360) + 360) % 360;
  if (typeof b === "string") {
    const i = CARDINALS.indexOf(b.trim().toUpperCase());
    if (i >= 0) return i * 22.5;
  }
  return undefined;
}

function cardinal(deg, hass) {
  if (deg === undefined) return "";
  const letters = CARDINAL_LETTERS[langOf(hass)] || CARDINAL_LETTERS.en;
  const c = CARDINALS[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
  return c.replace(/[NESW]/g, (l) => letters[l]);
}

// sRGB/linear color conversions and Home Assistant temperature scale.

const srgbToLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const linToSrgb = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

function hexLin(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [srgbToLin(((v >> 16) & 255) / 255), srgbToLin(((v >> 8) & 255) / 255), srgbToLin((v & 255) / 255)];
}

function linCss(c, scale = 1) {
  const ch = (x) => Math.round(clamp(linToSrgb(clamp(x * scale, 0, 1)), 0, 1) * 255);
  return `rgb(${ch(c[0])}, ${ch(c[1])}, ${ch(c[2])})`;
}

// Temperature-to-color stops in Celsius, backed by Home Assistant theme variables.
const TEMP_STOPS = [
  [-12, "deep-purple", "#673ab7"],
  [-4, "indigo", "#3f51b5"],
  [2, "blue", "#2196f3"],
  [8, "light-blue", "#03a9f4"],
  [13, "cyan", "#00bcd4"],
  [18, "green", "#4caf50"],
  [23, "amber", "#ffc107"],
  [28, "orange", "#ff9800"],
  [33, "deep-orange", "#ff5722"],
  [38, "red", "#f44336"],
];
const tempStopColor = (stop) => `var(--${stop[1]}-color, ${stop[2]})`;

function tempColorVar(celsius) {
  let best = TEMP_STOPS[0];
  for (const s of TEMP_STOPS) if (Math.abs(s[0] - celsius) < Math.abs(best[0] - celsius)) best = s;
  return tempStopColor(best);
}

// Builds a CSS linear gradient mapping [lo, hi] in display units onto TEMP_STOPS.
function tempGradientCss(lo, hi, unit, direction = "to top") {
  const span = Math.max(hi - lo, 0.001);
  const stops = TEMP_STOPS.map((s) => {
    const pos = ((fromCelsius(s[0], unit) - lo) / span) * 100;
    return `${tempStopColor(s)} ${pos.toFixed(1)}%`;
  });
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

// Deterministic PRNG (Mulberry32) used to generate a consistent noise texture across devices.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- 30-astro.js ----
// Low-precision solar and lunar ephemeris (accurate to a few arcminutes), based on
// Jean Meeus / Astronomy Answers formulas. Uses plain function declarations so unit
// tests can evaluate this file directly in a vm context.

var RAD = Math.PI / 180;
var OBLIQUITY = RAD * 23.4397;

// Julian days elapsed since the J2000.0 epoch (2000-01-01T12:00:00Z).
function astroDays(ms) {
  return ms / 86400000 - 10957.5;
}

function rightAscension(l, b) {
  return Math.atan2(Math.sin(l) * Math.cos(OBLIQUITY) - Math.tan(b) * Math.sin(OBLIQUITY), Math.cos(l));
}

function declination(l, b) {
  return Math.asin(Math.sin(b) * Math.cos(OBLIQUITY) + Math.cos(b) * Math.sin(OBLIQUITY) * Math.sin(l));
}

function siderealTime(d, lw) {
  return RAD * (280.16 + 360.9856235 * d) - lw;
}

function wrapPi(a) {
  a = (a + Math.PI) % (2 * Math.PI);
  if (a < 0) a += 2 * Math.PI;
  return a - Math.PI;
}

function sunCoords(d) {
  var M = RAD * (357.5291 + 0.98560028 * d);
  var C = RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  var L = M + C + RAD * 102.9372 + Math.PI;
  return { dec: declination(L, 0), ra: rightAscension(L, 0) };
}

function moonCoords(d) {
  var L = RAD * (218.316 + 13.176396 * d);
  var M = RAD * (134.963 + 13.064993 * d);
  var F = RAD * (93.272 + 13.22935 * d);
  var l = L + RAD * 6.289 * Math.sin(M);
  var b = RAD * 5.128 * Math.sin(F);
  return { ra: rightAscension(l, b), dec: declination(l, b), dist: 385001 - 20905 * Math.cos(M) };
}

// Convert equatorial coordinates (RA, Dec) to local horizon coordinates
// (altitude and clockwise azimuth from north), in radians.
function horizontalPosition(d, lat, lon, ra, dec) {
  var phi = RAD * lat;
  var H = siderealTime(d, RAD * -lon) - ra;
  var alt = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  var azSouth = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  var az = azSouth + Math.PI;
  return { alt: alt, az: az - 2 * Math.PI * Math.floor(az / (2 * Math.PI)) };
}

function sunPosition(ms, lat, lon) {
  var d = astroDays(ms);
  var c = sunCoords(d);
  var p = horizontalPosition(d, lat, lon, c.ra, c.dec);
  p.dec = c.dec;
  return p;
}

function moonPosition(ms, lat, lon) {
  var d = astroDays(ms);
  var c = moonCoords(d);
  return horizontalPosition(d, lat, lon, c.ra, c.dec);
}

// Lunar illumination fraction [0, 1] and cycle phase [0, 1):
// 0 = new moon, 0.25 = first quarter, 0.5 = full moon, 0.75 = last quarter.
function moonIllumination(ms) {
  var d = astroDays(ms);
  var s = sunCoords(d);
  var m = moonCoords(d);
  var sdist = 149598000;
  var phi = Math.acos(
    Math.sin(s.dec) * Math.sin(m.dec) + Math.cos(s.dec) * Math.cos(m.dec) * Math.cos(s.ra - m.ra)
  );
  var inc = Math.atan2(sdist * Math.sin(phi), m.dist - sdist * Math.cos(phi));
  var angle = Math.atan2(
    Math.cos(s.dec) * Math.sin(s.ra - m.ra),
    Math.sin(s.dec) * Math.cos(m.dec) - Math.cos(s.dec) * Math.sin(m.dec) * Math.cos(s.ra - m.ra)
  );
  return {
    fraction: (1 + Math.cos(inc)) / 2,
    phase: 0.5 + (0.5 * inc * (angle < 0 ? -1 : 1)) / Math.PI,
  };
}

// Apparent horizon threshold accounting for solar semidiameter and atmospheric refraction (-0.833 deg).
var SUN_HORIZON = RAD * -0.833;

// Finds sunrise and sunset crossings in [fromMs, toMs] as [{ t, type: "rise" | "set" }].
// Coarse 10-minute sampling with 12-iteration bisection handles polar day and night safely.

function sunEvents(fromMs, toMs, lat, lon) {
  var out = [];
  var step = 600000;
  var prevT = fromMs;
  var prevUp = sunPosition(prevT, lat, lon).alt > SUN_HORIZON;
  for (var t = fromMs + step; t <= toMs + step; t += step) {
    var up = sunPosition(t, lat, lon).alt > SUN_HORIZON;
    if (up !== prevUp) {
      var a = prevT;
      var b = t;
      for (var i = 0; i < 12; i++) {
        var mid = (a + b) / 2;
        if (sunPosition(mid, lat, lon).alt > SUN_HORIZON === prevUp) a = mid;
        else b = mid;
      }
      var when = Math.round((a + b) / 2);
      if (when >= fromMs && when <= toMs) out.push({ t: when, type: up ? "rise" : "set" });
    }
    prevT = t;
    prevUp = up;
  }
  return out;
}

function isSunUp(ms, lat, lon) {
  return sunPosition(ms, lat, lon).alt > SUN_HORIZON;
}

// Returns continuous nighttime spans [[startMs, endMs], ...] within [fromMs, toMs] for graph shading.
function nightIntervals(fromMs, toMs, lat, lon) {
  var events = sunEvents(fromMs, toMs, lat, lon);
  var out = [];
  var start = isSunUp(fromMs, lat, lon) ? null : fromMs;
  for (var i = 0; i < events.length; i++) {
    var e = events[i];
    if (e.type === "set") start = e.t;
    else if (start !== null) {
      out.push([start, e.t]);
      start = null;
    }
  }
  if (start !== null) out.push([start, toMs]);
  return out;
}

// ---- 40-sky-model.js ----
// Maps timestamp, coordinates, and weather state into linear-space uniform targets
// consumed by the WebGL sky shader.

// Baseline visual profile per Home Assistant weather condition.
// cover: fractional cloud coverage [0, 1]; dark: storm optical darkening [0, 1];
// remaining fields encode normalized effect intensities [0, 1].
var CONDITION_LOOK = {
  sunny: { cover: 0.1 },
  "clear-night": { cover: 0.08 },
  partlycloudy: { cover: 0.47 },
  cloudy: { cover: 0.9, dark: 0.25 },
  fog: { cover: 0.6, dark: 0.1, fog: 1 },
  rainy: { cover: 0.93, dark: 0.45, rain: 0.55 },
  pouring: { cover: 1, dark: 0.75, rain: 1 },
  lightning: { cover: 0.92, dark: 0.7, lightning: 1 },
  "lightning-rainy": { cover: 1, dark: 0.8, rain: 0.8, lightning: 1 },
  snowy: { cover: 0.93, dark: 0.2, snow: 0.75 },
  "snowy-rainy": { cover: 0.93, dark: 0.4, rain: 0.4, snow: 0.45 },
  hail: { cover: 0.96, dark: 0.6, hail: 0.85, rain: 0.3 },
  windy: { cover: 0.32, wind: 1 },
  "windy-variant": { cover: 0.66, dark: 0.15, wind: 1 },
  exceptional: { cover: 0.75, dark: 0.5, haze: 1 },
};

function conditionLook(cond) {
  var base = { cover: 0.4, dark: 0, rain: 0, snow: 0, hail: 0, fog: 0, lightning: 0, wind: 0, haze: 0 };
  var look = CONDITION_LOOK[cond] || {};
  for (var k in look) base[k] = look[k];
  return base;
}

// Solar-altitude palette keyframes in degrees, authored in sRGB and converted to linear space:
// [altDeg, zenith, horizon, sunGlow, directLight, glowStrength, lightStrength, sunsetBand]
var SKY_KEYS = [
  [-90, "#03050b", "#0c1324", "#000000", "#000000", 0, 0, 0],
  [-18, "#050915", "#111a31", "#000000", "#000000", 0, 0, 0],
  [-12, "#08112b", "#172042", "#241a3e", "#000000", 0.35, 0, 0.3],
  [-8, "#0f1a40", "#34345e", "#5c3159", "#000000", 0.6, 0, 0.7],
  [-4, "#182a5c", "#74506f", "#b5525a", "#c0402a", 0.85, 0.14, 1],
  [-1, "#22397a", "#c97564", "#ff6a3d", "#ff4d1f", 1, 0.55, 1],
  [2, "#2c4d95", "#eea079", "#ff8a4c", "#ff7a3a", 1, 0.9, 1],
  [6, "#3462ad", "#f1c39c", "#ffae6c", "#ffad6a", 0.8, 1.15, 0.75],
  [12, "#3a72c3", "#d4dfeb", "#ffd9a8", "#ffe1bd", 0.55, 1.35, 0.3],
  [25, "#2f71cf", "#b0d0ee", "#fff1dc", "#fff3e6", 0.4, 1.5, 0.05],
  [45, "#2a69ca", "#a2c7ee", "#ffffff", "#ffffff", 0.3, 1.55, 0],
  [90, "#2565c4", "#9dc4ed", "#ffffff", "#ffffff", 0.3, 1.6, 0],
].map(function (k) {
  return { alt: k[0], zenith: hexLin(k[1]), horizon: hexLin(k[2]), glow: hexLin(k[3]), light: hexLin(k[4]), glowK: k[5], lightK: k[6], sunsetK: k[7] };
});

var GREY_DAY_Z = hexLin("#7f8996");
var GREY_DAY_H = hexLin("#aab2bc");
var GREY_NIGHT_Z = hexLin("#0b0e14");
var GREY_NIGHT_H = hexLin("#151920");
var RIDGE_DAY = hexLin("#46566b");
var RIDGE_NIGHT = hexLin("#030407");
var SNOW_DAY = hexLin("#c9d3de");
var SNOW_NIGHT = hexLin("#1d2330");
var DUST = hexLin("#b0844f");
var MOONLIGHT = [0.62, 0.7, 0.9];

function v3mix(a, b, k) {
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}
function v3scale(a, s) {
  return [a[0] * s, a[1] * s, a[2] * s];
}
function v3add(a, b) {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}
function v3norm(a) {
  var l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
}
function v3lum(a) {
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function paletteAt(altDeg) {
  var i = 0;
  while (i < SKY_KEYS.length - 2 && SKY_KEYS[i + 1].alt < altDeg) i++;
  var a = SKY_KEYS[i];
  var b = SKY_KEYS[i + 1];
  var k = clamp((altDeg - a.alt) / (b.alt - a.alt), 0, 1);
  k = k * k * (3 - 2 * k);
  return {
    zenith: v3mix(a.zenith, b.zenith, k),
    horizon: v3mix(a.horizon, b.horizon, k),
    glow: v3mix(a.glow, b.glow, k),
    light: v3mix(a.light, b.light, k),
    glowK: lerp(a.glowK, b.glowK, k),
    lightK: lerp(a.lightK, b.lightK, k),
    sunsetK: lerp(a.sunsetK, b.sunsetK, k),
  };
}

// Computes camera framing oriented toward the equator (south in the northern hemisphere).
// Compresses azimuth so sunrise and sunset remain inside the viewport margins, and
// compresses elevation so solar noon stays visible within the card aspect ratio.
function viewFrame(ms, lat, hfov) {
  var yaw = lat >= 0 ? Math.PI : 0;
  var dec = sunCoords(astroDays(ms)).dec;
  var phi = lat * RAD;
  var x = Math.sin(dec) / Math.max(Math.cos(phi), 0.01);
  var riseAz = Math.acos(clamp(x, -1, 1));
  var dev = clamp(Math.abs(wrapPi(riseAz - yaw)), 35 * RAD, 170 * RAD);
  var kAz = clamp((hfov * 0.5 * 0.84) / dev, 0.3, 1.25);
  var noon = Math.PI / 2 - Math.abs(phi - dec);
  var kEl = noon > 0 ? Math.min(1, (25 * RAD) / noon) : 1;
  return { yaw: yaw, kAz: kAz, kEl: kEl };
}

function viewDir(az, alt, frame) {
  var rel = wrapPi(az - frame.yaw) * frame.kAz;
  var el = alt > 0 ? alt * frame.kEl : alt;
  var ce = Math.cos(el);
  return [Math.sin(rel) * ce, Math.sin(el), Math.cos(rel) * ce];
}

// Builds the shader target state for a timestamp and forecast sample.
// Input: { t, lat, lon, hfov, cond, cloud (0..100), precip (mm/h), windMs, bearing, tempC }
function buildSkyTarget(o) {
  var frame = viewFrame(o.t, o.lat, o.hfov);
  var sun = sunPosition(o.t, o.lat, o.lon);
  var moon = moonPosition(o.t, o.lat, o.lon);
  var ill = moonIllumination(o.t);
  var altDeg = sun.alt / RAD;
  var moonAltDeg = moon.alt / RAD;
  var P = paletteAt(altDeg);
  var c = conditionLook(o.cond);

  var wet = c.rain || c.snow || c.hail || c.lightning;
  var cover = c.cover;
  if (o.cloud !== undefined) {
    cover = clamp(0.2 * c.cover + 0.8 * (o.cloud / 100), 0, 1);
    if (wet) cover = Math.max(cover, 0.85);
  }
  var rain = c.rain;
  var snow = c.snow;
  var hail = c.hail;
  if (o.precip !== undefined && wet) {
    var k = clamp(0.45 + o.precip / 3, 0.45, 1.25);
    rain = clamp(rain * k * 1.3, 0, 1);
    snow = clamp(snow * k * 1.3, 0, 1);
    hail = clamp(hail * k * 1.3, 0, 1);
  }

  var dayF = smooth(-8, 8, altDeg);
  var nightF = 1 - dayF;
  var overcast = smooth(0.55, 1, cover) * (0.75 + 0.25 * c.dark);
  var storm = 1 - 0.55 * c.dark;
  var gz = v3scale(v3mix(GREY_NIGHT_Z, GREY_DAY_Z, dayF), storm);
  var gh = v3scale(v3mix(GREY_NIGHT_H, GREY_DAY_H, dayF), storm);
  var zenith = v3mix(P.zenith, gz, overcast);
  var horizon = v3mix(P.horizon, gh, overcast);
  if (c.fog) {
    var l = v3lum(horizon) * 1.15;
    horizon = v3mix(horizon, [l, l, l * 1.03], 0.6 * c.fog);
    zenith = v3mix(zenith, horizon, 0.55 * c.fog);
  }
  if (c.haze) {
    horizon = v3mix(horizon, v3scale(DUST, 0.15 + 0.85 * dayF), 0.55 * c.haze);
    zenith = v3mix(zenith, v3scale(DUST, 0.08 + 0.4 * dayF), 0.35 * c.haze);
  }
  var glow = v3scale(P.glow, P.glowK * (1 - 0.92 * overcast) * (1 - 0.5 * c.fog));

  var sunDir = viewDir(sun.az, sun.alt, frame);
  var moonDir = viewDir(moon.az, moon.alt, frame);

  var sunI = P.lightK;
  var moonI = smooth(-2, 10, moonAltDeg) * ill.fraction * 0.16 * nightF;
  var sunLight = v3scale(P.light, sunI);
  var moonLight = v3scale(MOONLIGHT, moonI);
  var w = sunI / (sunI + moonI + 1e-4);
  var lightDir = sunI + moonI > 1e-4 ? v3norm(v3mix(moonDir, sunDir, w)) : [0, 1, 0];
  var lightCol = v3scale(v3add(sunLight, moonLight), 1 - 0.6 * c.dark);

  var ambTop = v3add(v3scale(zenith, 0.9), v3scale(horizon, 0.25));
  var ambBot = v3add(v3scale(horizon, 0.5), v3scale(zenith, 0.12));
  ambTop = v3add(ambTop, [0.006, 0.008, 0.016]);
  // Subtle warm bounce on nocturnal overcast clouds to simulate ambient ground light.
  ambBot = v3add(ambBot, v3scale([0.03, 0.022, 0.014], nightF * cover));
  ambTop = v3add(ambTop, v3scale(moonLight, 0.3));
  ambTop = v3scale(ambTop, 1 - 0.45 * c.dark);
  ambBot = v3scale(ambBot, 1 - 0.45 * c.dark);

  var ridge = v3scale(v3mix(RIDGE_NIGHT, RIDGE_DAY, dayF), 1 - 0.35 * c.dark);
  var snowGround = Math.max(c.snow, o.tempC !== undefined && o.tempC < -1 && cover > 0.6 ? 0.4 : 0);
  if (snowGround) ridge = v3mix(ridge, v3mix(SNOW_NIGHT, SNOW_DAY, dayF), 0.65 * snowGround);

  // Phase angle in radians for lunar disc shading; mirrored in the southern hemisphere.
  var phaseAngle = ill.phase * 2 * Math.PI * (o.lat >= 0 ? 1 : -1);

  var windMs = (o.windMs || 0) + c.wind * 9;
  var toward = (o.bearing === undefined ? 270 : o.bearing + 180) * RAD;
  var rel = wrapPi(toward - frame.yaw);
  // Enforce a minimum lateral wind component so cloud drift remains visible across
  // the viewport even when wind blows directly toward or away from the camera.
  var side = Math.sin(rel);
  side = (side < 0 ? -1 : 1) * Math.max(Math.abs(side), 0.6);
  var ahead = Math.cos(rel);
  var wl = Math.sqrt(side * side + ahead * ahead);
  var windDir = [side / wl, ahead / wl];

  return {
    sunDir: sunDir,
    moonDir: moonDir,
    lightDir: lightDir,
    lightCol: lightCol,
    sunCol: v3scale(P.light, (1 - 0.3 * c.dark) * (1 - 0.95 * overcast)),
    zenith: zenith,
    horizon: horizon,
    glow: glow,
    ambTop: ambTop,
    ambBot: ambBot,
    ridge: ridge,
    sunset: P.sunsetK * (1 - 0.7 * overcast),
    sunVis: smooth(-2, 0.5, altDeg),
    moonVis: smooth(-1, 3, moonAltDeg) * (0.3 + 0.7 * nightF),
    moonPhase: phaseAngle,
    moonFrac: ill.fraction,
    night: smooth(-4, -13, altDeg) * (1 - 0.8 * c.fog),
    cover: cover,
    dark: c.dark,
    rain: rain,
    snow: snow,
    hail: hail,
    fog: c.fog,
    haze: c.haze,
    lightning: c.lightning,
    exposure: 1 + 0.7 * nightF,
    windDir: windDir,
    windSpeed: 0.05 + Math.min(windMs, 20) * 0.014,
    slant: -Math.sin(rel) * Math.min(windMs / 14, 1) * 0.35,
    altDeg: altDeg,
  };
}

// Target keys interpolated per frame by the card renderer.
var SKY_VEC3 = ["sunDir", "moonDir", "lightDir", "lightCol", "sunCol", "zenith", "horizon", "glow", "ambTop", "ambBot", "ridge"];
var SKY_FLOAT = ["sunset", "sunVis", "moonVis", "moonFrac", "night", "cover", "dark", "rain", "snow", "hail", "fog", "haze", "exposure"];

// ---- 50-shader.js ----
// Single-pass procedural sky fragment shader (WebGL 1 / GLSL ES 1.00).
// Renders the atmospheric gradient, celestial bodies, raymarched volumetric clouds,
// lightning, layered parallax terrain with aerial perspective, fog, and precipitation.
// Raymarch sample counts (STEPS, LSTEPS) are injected as #define directives at compile time.
// With CLOUD_TEX defined (cinema tier) the clouds come from the accumulated cloud pass in
// 55-cinema.js instead of the inline raymarch, and light shafts are added on top.

const SKY_VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const SKY_PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;

// Uniforms and helpers shared by the sky shader and the cinema cloud pass.
const SKY_COMMON = `
uniform vec2 uRes;
uniform float uTime;
uniform sampler2D uNoise;
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uLightDir;
uniform vec3 uLightCol;
uniform vec3 uSunCol;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform vec3 uAmbTop;
uniform vec3 uAmbBot;
uniform vec3 uRidge;
uniform float uSunset;
uniform float uSunVis;
uniform float uMoonVis;
uniform float uMoonPhase;
uniform float uMoonFrac;
uniform float uNight;
uniform float uCover;
uniform float uDark;
uniform float uRain;
uniform float uSnow;
uniform float uHail;
uniform float uFog;
uniform float uHaze;
uniform float uExposure;
uniform vec2 uWind;
uniform float uSlant;
uniform float uFlash;
uniform float uFlashAz;
uniform float uBolt;
uniform float uBoltSeed;
uniform float uHfov;
uniform float uHMin;
uniform float uHMax;
uniform float uFront;
uniform vec2 uPar;
uniform float uScenery;

// Cloud slab altitude bounds [CB, CT] and maximum raymarch distance in world units.
const float CB = 1.0;
const float CT = 2.6;
const float TMAX = 44.0;

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Single-lookup 3D value noise using a 256x256 RG noise atlas where G stores R shifted
// by (37, 17), encoding adjacent z-slices for hardware bilinear interpolation.
float noise3(vec3 x) {
  vec3 p = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  vec2 uv = (p.xy + vec2(37.0, 17.0) * p.z) + f.xy;
  vec2 rg = texture2D(uNoise, (uv + 0.5) / 256.0).yx;
  return mix(rg.x, rg.y, f.z);
}

float noise1(float x) {
  float i = floor(x);
  float f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash11(i), hash11(i + 1.0), f);
}

// 5-octave 1D fBM normalized to [0, 1]; ridged blends between rolling hills and sharp peaks.
float terrain(float x, float ridged) {
  float s = 0.0;
  float a = 0.5;
  float f = 1.0;
  for (int i = 0; i < 5; i++) {
    float n = noise1(x * f + float(i) * 17.31);
    n = mix(n, 1.0 - abs(2.0 * n - 1.0), ridged);
    s += a * n;
    a *= 0.5;
    f *= 2.13;
  }
  return s / 0.96875;
}

// Guarded 2D normalization that avoids NaN on degenerate zero-length horizontal projections.
vec2 safeNorm2(vec2 v) {
  float l = length(v);
  return l > 1e-5 ? v / l : vec2(0.0, 1.0);
}

// Henyey-Greenstein phase function for forward and backward cloud scattering.
float hg(float mu, float g) {
  float g2 = g * g;
  float denom = max(1.0 + g2 - 2.0 * g * clamp(mu, -1.0, 1.0), 1e-4);
  return (1.0 - g2) / (denom * sqrt(denom));
}

// Exponential shoulder compressor above 0.8 linear to prevent harsh highlight clipping.
vec3 softClip(vec3 c) {
  vec3 hi = 1.0 - 0.2 * exp(-(c - 0.8) / 0.2);
  return mix(c, hi, step(0.8, c));
}

// Sky dome

// Evaluates background sky radiance. Setting sharp = 0 omits the tight solar corona
// so horizon samples reused for haze and fog do not stretch into a vertical glare band.
vec3 skyColor(vec3 rd, float sharp) {
  float y = clamp(rd.y, 0.0, 1.0);
  float hy = 1.0 - y;
  float hy2 = hy * hy;
  vec3 c = mix(uZenith, uHorizon, hy2 * hy2 * hy);
  float mu = clamp(dot(rd, uSunDir), 0.0, 1.0);
  if (mu > 0.0001) {
    float mu2 = mu * mu;
    float mu4 = mu2 * mu2;
    c += uGlow * (0.18 * mu4 + sharp * (0.45 * pow(mu, 32.0) + 1.2 * pow(mu, 512.0)));
  }
  if (uSunset > 0.001) {
    vec2 a = safeNorm2(rd.xz);
    vec2 b = safeNorm2(uSunDir.xz);
    float side = clamp(dot(a, b) * 0.5 + 0.5, 0.0, 1.0);
    if (side > 0.0001) c += uGlow * uSunset * pow(side, 2.5) * exp(-y * 9.0) * 0.9;
  }
  if (uMoonVis > 0.001 && uMoonFrac > 0.001) {
    float mm = clamp(dot(rd, uMoonDir), 0.0, 1.0);
    if (mm > 0.0001) c += vec3(0.5, 0.58, 0.75) * uMoonVis * uMoonFrac * (0.02 * pow(mm, 8.0) + 0.07 * pow(mm, 220.0));
  }
  if (rd.y < 0.0) c = mix(uHorizon, uHorizon * 0.55, clamp(-rd.y * 5.0, 0.0, 1.0));
  return c;
}
`;

const SKY_FRAG =
  SKY_PRECISION +
  SKY_COMMON +
  `
vec3 starField(float az, float hh) {
  vec2 g = vec2(az, hh) * 62.0;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float r = hash12(id);
  if (r > 0.075) return vec3(0.0);
  vec2 o = (vec2(hash12(id + 7.13), hash12(id + 3.71)) - 0.5) * 0.7;
  float pxPerCell = uRes.x / (uHfov * 62.0);
  float d = length(f - o) * pxPerCell;
  float b = hash12(id + 11.9);
  b = pow(b, 6.0) * 1.6 + 0.05;
  float tw = 0.7 + 0.3 * sin(uTime * (1.3 + r * 30.0) + r * 600.0);
  float s = (1.0 - smoothstep(0.0, 0.55 + b * 0.5, d)) * b * tw;
  vec3 c = mix(vec3(1.0, 0.86, 0.72), vec3(0.75, 0.84, 1.0), hash12(id + 5.3));
  return c * s;
}

vec3 milkyWay(float az, float hh) {
  float center = 0.32 + 0.28 * sin(az * 0.7 + 1.3);
  float band = exp(-pow((hh - center) / 0.13, 2.0));
  float n = noise3(vec3(az * 5.0, hh * 7.0, 2.0)) * 0.6 + noise3(vec3(az * 13.0, hh * 15.0, 5.0)) * 0.4;
  return vec3(0.75, 0.8, 1.0) * band * smoothstep(0.35, 0.8, n) * 0.022;
}

vec3 moonDisc(vec3 rd) {
  vec3 m = uMoonDir;
  if (dot(rd, m) < 0.9) return vec3(0.0);
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), m));
  vec3 up = cross(m, right);
  float R = 0.038;
  vec2 q = vec2(dot(rd, right), dot(rd, up)) / R;
  float d = length(q);
  if (d > 1.1) return vec3(0.0);
  float z = sqrt(max(1.0 - d * d, 0.0));
  vec3 n = vec3(q, z);
  vec3 L = vec3(sin(uMoonPhase), 0.0, -cos(uMoonPhase));
  float lit = smoothstep(-0.06, 0.12, dot(n, L));
  float maria = noise3(vec3(q * 2.2 + 4.0, 3.0)) * 0.6 + noise3(vec3(q * 5.0 + 9.0, 7.0)) * 0.4;
  float tex = 0.7 + 0.3 * smoothstep(0.62, 0.38, maria);
  float edge = 1.0 - smoothstep(0.94, 1.0, d);
  return vec3(1.0, 0.96, 0.88) * (lit * tex * 1.3 + 0.03) * edge;
}

#ifndef CLOUD_TEX
// Volumetric clouds

float cloudField(vec3 q) {
  return noise3(q) * 0.52 + noise3(q * 2.07 + vec3(3.1, 1.7, 8.3)) * 0.3 + noise3(q * 4.33 + vec3(7.2, 4.1, 2.9)) * 0.18;
}

float density(vec3 p, float detail) {
  float h = (p.y - CB) / (CT - CB);
  if (h <= 0.0 || h >= 1.0) return 0.0;
  vec3 q = p * 0.45;
  q.xz += uWind;
  q.y -= uTime * 0.01;
  float n = cloudField(q);
  float thr = mix(0.8, 0.27, uCover);
  float top = mix(0.6, 1.0, uCover * uCover);
  float prof = smoothstep(0.0, 0.14, h) * (1.0 - smoothstep(top * 0.45, top, h));
  float d = n - thr - (1.0 - prof) * 0.3;
  if (d <= 0.0) return 0.0;
  if (detail > 0.5) {
    float e = noise3(q * 6.1 + vec3(0.0, uTime * 0.05, 0.0)) * 0.62 + noise3(q * 13.7) * 0.38;
    d -= e * 0.085 * (1.0 + h);
    if (d <= 0.0) return 0.0;
  }
  return min(d * 5.0, 1.0);
}

float lightDepth(vec3 p) {
  float od = 0.0;
  for (int j = 0; j < LSTEPS; j++) {
    float s = (float(j) + 0.5) / float(LSTEPS);
    od += density(p + uLightDir * (0.06 + s * s * 1.3), 0.0);
  }
  float h = clamp((CT - p.y) / (CT - CB), 0.0, 1.0);
  float slab = max(uCover - 0.55, 0.0) * 6.0 * (1.0 + uDark) * h / max(uLightDir.y, 0.2);
  return od * 4.35 / float(LSTEPS) + slab;
}

// Raymarches the horizontal cloud slab with dual-lobe Henyey-Greenstein scattering,
// Beer-Lambert + powder attenuation, and per-pixel jitter to suppress banding.
vec4 clouds(vec3 rd, float jit, float az, out float dist) {
  dist = TMAX;
  if (rd.y < 0.012 || uCover < 0.01) return vec4(0.0);
  float t0 = CB / rd.y;
  if (t0 > TMAX) return vec4(0.0);
  float t1 = min(CT / rd.y, TMAX);
  float dt = (t1 - t0) / float(STEPS);
  float t = t0 + dt * jit;
  float T = 1.0;
  vec3 acc = vec3(0.0);
  float mu = dot(rd, uLightDir);
  float ph = 0.7 * hg(mu, 0.62) + 0.3 * hg(mu, -0.2);
  float flash = uFlash * exp(-abs(az - uFlashAz) * 3.2);
  float first = -1.0;
  float sigmaK = 3.4 + 2.6 * uDark;
  for (int i = 0; i < STEPS; i++) {
    vec3 p = rd * t;
    float d = density(p, 1.0);
    if (d > 0.001) {
      if (first < 0.0) first = t;
      float h = clamp((p.y - CB) / (CT - CB), 0.0, 1.0);
      float od = lightDepth(p);
      float beer = exp(-od) * 0.8 + exp(-od * 0.22) * 0.25;
      float powder = 1.0 - 0.5 * exp(-d * 7.0);
      vec3 amb = mix(uAmbBot, uAmbTop, h * h);
      vec3 L = uLightCol * beer * (0.3 + 0.7 * ph) * powder + amb;
      L += vec3(0.8, 0.85, 1.0) * flash * (1.4 - h) * 0.9;
      float a = 1.0 - exp(-d * sigmaK * dt);
      acc += T * a * L;
      T *= 1.0 - a;
      if (T < 0.015) break;
    }
    t += dt;
  }
  if (first > 0.0) dist = first;
  float fade = 1.0 - smoothstep(TMAX * 0.5, TMAX, dist);
  return vec4(acc, 1.0 - T) * fade;
}
#else
uniform sampler2D uClouds;

// Crepuscular rays (screen-space radial light shafts). Marches from each pixel toward
// the sun over the accumulated cloud alpha: sunlit air crossing broken cloud gaps adds
// warm forward scatter, while completely clear or fully sealed skies stay unaffected.
vec3 shafts(vec2 uv, vec3 rd, float jit, float cover, float hh) {
  if (uSunVis < 0.001 || uCover < 0.12 || hh < uFront - 0.05) return vec3(0.0);
  float azS = atan(uSunDir.x, uSunDir.z);
  float hhS = uSunDir.y / max(length(uSunDir.xz), 0.001);
  vec2 sp = vec2((azS - uPar.x * 0.015) / uHfov + 0.5, (hhS - uPar.y * 0.012 - uHMin) / (uHMax - uHMin));
  float frame = 1.0 - smoothstep(0.6, 1.25, abs(sp.x - 0.5));
  float mu = clamp(dot(rd, uSunDir), 0.0, 1.0);
  if (frame <= 0.0 || mu < 0.001) return vec3(0.0);
  float halo = pow(mu, 4.0) * 0.6 + pow(mu, 32.0) * 0.4;
  if (halo < 0.002) return vec3(0.0);
  vec2 d = sp - uv;
  float len = length(d * vec2(uRes.x / uRes.y, 1.0));
  vec2 stepv = d * min(1.0, 0.85 / max(len, 0.001)) / float(SHAFT_STEPS);
  vec2 p = uv + stepv * jit;
  float open = 0.0;
  float wsum = 0.0;
  float w = 1.0;
  for (int i = 0; i < SHAFT_STEPS; i++) {
    open += (1.0 - texture2D(uClouds, p).a) * w;
    wsum += w;
    w *= 0.94;
    p += stepv;
  }
  open = clamp(open / wsum, 0.0, 1.0);
  // Require both cloud presence and sunlit gaps so clear skies stay unchanged.
  float breaks = smoothstep(0.12, 0.38, uCover) * (1.0 - smoothstep(0.88, 0.99, uCover));
  float beam = open > 0.001 ? pow(open, 2.2) * smoothstep(0.12, 0.65, open) : 0.0;
  float k = 0.42 * (0.45 + 1.05 * uSunset + 0.5 * uHaze + 0.35 * uFog) * uSunVis * frame * breaks;
  return uGlow * halo * k * beam * (1.0 - 0.6 * cover);
}
#endif

// Terrain silhouettes (uScenery: 0 = none, 1 = mountains, 2 = hills)

float crest0(float x) {
  if (uScenery < 1.5) return 0.035 + 0.2 * (terrain(x * 1.3 + 3.0, 0.7) - 0.45);
  return 0.012 + 0.06 * (terrain(x * 1.1 + 3.0, 0.0) - 0.5);
}
float crest1(float x) {
  if (uScenery < 1.5) return -0.005 + 0.13 * (terrain(x * 2.2 + 11.0, 0.5) - 0.45);
  return -0.012 + 0.05 * (terrain(x * 1.7 + 11.0, 0.0) - 0.5);
}
float crest2(float x) {
  if (uScenery < 1.5) return -0.045 + 0.075 * (terrain(x * 3.6 + 23.0, 0.25) - 0.45);
  return -0.04 + 0.04 * (terrain(x * 2.6 + 23.0, 0.0) - 0.5);
}
float crestFront(float x) {
  return uFront + 0.075 * (terrain(x * 1.6 + 41.0, 0.0) - 0.5);
}

vec3 ridgeColor(float c, float hh, float haze, vec3 hz, vec3 rd, float pxh) {
  float below = clamp((c - hh) * 5.0, 0.0, 1.0);
  float k = clamp(haze + below * 0.16 * (1.0 - haze) + uFog * 0.35 + uRain * 0.15 + uHaze * 0.15, 0.0, 0.97);
  vec3 col = mix(uRidge, hz, k);
  vec2 a = safeNorm2(rd.xz);
  vec2 b = safeNorm2(uSunDir.xz);
  float side = clamp(dot(a, b), 0.0, 1.0);
  float s2 = side * side;
  float rim = (1.0 - smoothstep(0.0, pxh * 3.0, c - hh)) * (s2 * s2 * s2) * (uSunset * 0.8 + 0.2 * uSunVis);
  return col + uGlow * rim * 0.6;
}

// Screen-space precipitation layers

float rainLayer(vec2 p, float scale, float speed, float amount, float px, float seed, float width) {
  p.x += p.y * uSlant;
  vec2 q = vec2(p.x * scale, p.y * scale * 0.18 + uTime * speed + seed);
  float cx = floor(q.x);
  q.y += hash11(cx + seed * 13.0) * 10.0;
  vec2 id = vec2(cx, floor(q.y));
  vec2 f = fract(q);
  if (hash12(id + seed) > amount * 0.9) return 0.0;
  float x0 = 0.15 + 0.7 * hash12(id + 7.7 + seed);
  float w = px * scale * width;
  float line = 1.0 - smoothstep(0.0, w, abs(f.x - x0));
  float len = 0.25 + 0.35 * hash12(id + 3.3);
  return line * (1.0 - smoothstep(0.0, len, f.y));
}

float flakeLayer(vec2 p, float scale, float speed, float amount, float px, float seed, float size, float sway) {
  p.x += p.y * uSlant * 0.6;
  vec2 q = p * scale;
  q.y += uTime * speed;
  vec2 id = floor(q);
  vec2 f = fract(q) - 0.5;
  float r = hash12(id + seed);
  if (r > amount) return 0.0;
  vec2 o = (vec2(hash12(id + 1.3 + seed), hash12(id + 5.1 + seed)) - 0.5) * 0.55;
  o.x += sin(uTime * (0.8 + r) + r * 40.0) * sway;
  float d = length(f - o) / (px * scale);
  return 1.0 - smoothstep(size * 0.35, size, d);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float azB = (uv.x - 0.5) * uHfov;
  float az = azB + uPar.x * 0.015;
  float hh = mix(uHMin, uHMax, uv.y) + uPar.y * 0.012;
  vec3 rd = normalize(vec3(sin(az), hh, cos(az)));
  float pxh = (uHMax - uHMin) / uRes.y;
  // Interleaved gradient noise (Jimenez 2014) offsets the initial raymarch step per pixel.
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

  vec3 col = skyColor(rd, 1.0);
  vec3 hz = skyColor(normalize(vec3(rd.x, 0.03, rd.z)), 0.0);

  if (uNight > 0.001 && hh > -0.05) {
    float above = smoothstep(-0.02, 0.12, hh);
    col += (starField(az, hh) + milkyWay(az, hh)) * uNight * above;
  }
  if (uMoonVis > 0.001) col += moonDisc(rd) * uMoonVis;
  if (uSunVis > 0.001) {
    float mu = dot(rd, uSunDir);
    // Attenuate the solar disc under overcast skies while leaving a muted glow in fog.
    float veil = (1.0 - smoothstep(0.7, 0.92, uCover)) * (1.0 - 0.7 * uFog);
    col += uSunCol * smoothstep(0.9988, 0.99905, mu) * 9.0 * uSunVis * veil;
  }

#ifdef CLOUD_TEX
  // Cinema: clouds arrive shaded and hazed from the cloud pass. Lightning lights them
  // here, so the accumulated layer stays steady while the flash stays instant.
  vec4 cl = texture2D(uClouds, uv);
  cl.rgb += vec3(0.8, 0.85, 1.0) * uFlash * exp(-abs(az - uFlashAz) * 3.2) * 0.8 * cl.a;
  col = col * (1.0 - cl.a) + cl.rgb;
  col += shafts(uv, rd, jit, cl.a, hh);
#else
  float dist;
  vec4 cl = clouds(rd, jit, az, dist);
  // Blend distant clouds into the horizon color via exponential aerial perspective.
  cl.rgb = mix(cl.rgb, hz * cl.a, (1.0 - exp(-dist * 0.035)) * 0.85);
  col = col * (1.0 - cl.a) + cl.rgb;
#endif

  col += vec3(0.55, 0.6, 0.8) * uFlash * 0.1 * exp(-abs(az - uFlashAz) * 2.0) * smoothstep(-0.1, 0.3, hh);

  if (uBolt > 0.001 && hh < 0.32 && hh > -0.12) {
    float bx = uFlashAz + (noise1(hh * 18.0 + uBoltSeed) - 0.5) * 0.07 + (noise1(hh * 55.0 + uBoltSeed * 1.7) - 0.5) * 0.025;
    float dx = abs(az - bx) / (uHfov / uRes.x);
    float fadeTop = 1.0 - smoothstep(0.24, 0.32, hh);
    col += vec3(0.8, 0.85, 1.0) * (exp(-dx * dx * 0.5) * 6.0 + exp(-dx * 0.25) * 0.25) * uBolt * fadeTop;
  }

  float cf = uFront;
  if (uScenery > 0.5) {
    float c0 = crest0(azB + uPar.x * 0.025);
    col = mix(col, ridgeColor(c0, hh, 0.6, hz, rd, pxh), 1.0 - smoothstep(c0 - pxh, c0 + pxh, hh));
    float c1 = crest1(azB + uPar.x * 0.04);
    col = mix(col, ridgeColor(c1, hh, 0.4, hz, rd, pxh), 1.0 - smoothstep(c1 - pxh, c1 + pxh, hh));
    float c2 = crest2(azB + uPar.x * 0.06);
    col = mix(col, ridgeColor(c2, hh, 0.2, hz, rd, pxh), 1.0 - smoothstep(c2 - pxh, c2 + pxh, hh));
    cf = crestFront(azB + uPar.x * 0.09);
  }
  {
    // Foreground meadow silhouette with directional solar rim lighting along the crest.
    vec3 g = mix(uRidge * 0.72, hz, 0.08 + uFog * 0.3 + uRain * 0.08);
    g *= 0.8 + 0.2 * smoothstep(uHMin, cf, hh);
    vec2 ga = safeNorm2(rd.xz);
    vec2 gb = safeNorm2(uSunDir.xz);
    float gs = clamp(dot(ga, gb), 0.0, 1.0);
    float gs2 = gs * gs;
    float rim = (1.0 - smoothstep(0.0, pxh * 2.5, cf - hh)) * (gs2 * gs2) * (uSunset * 0.9 + 0.25 * uSunVis);
    g += uGlow * rim * 0.5 + hz * (1.0 - smoothstep(0.0, pxh * 1.5, cf - hh)) * 0.12;
    col = mix(col, g, 1.0 - smoothstep(cf - pxh * 0.75, cf + pxh * 0.75, hh));
  }

  vec3 fogc = mix(hz, vec3(dot(hz, vec3(0.3, 0.55, 0.15))), 0.4) * 1.08 + uAmbTop * 0.1;
  if (uFog > 0.001) {
    float fn = noise3(vec3(azB * 2.5 + uTime * 0.015, hh * 9.0, uTime * 0.01));
    float fb = uFog * exp(-max(hh + 0.02, 0.0) * 6.0) * (0.65 + 0.35 * fn);
    col = mix(col, fogc, clamp(fb, 0.0, 0.95));
    col = mix(col, fogc, uFog * 0.25);
  }
  col = mix(col, hz * 0.9, uRain * 0.25 * exp(-max(hh, 0.0) * 5.0));
  if (uHaze > 0.001) col = mix(col, uHorizon * 1.05, uHaze * 0.3);

  vec2 sp = vec2(gl_FragCoord.x / uRes.y, uv.y);
  float px = 1.0 / uRes.y;
  if (uRain > 0.01) {
    float r = rainLayer(sp, 13.0, 2.1, uRain, px, 0.0, 1.6) * 0.6
            + rainLayer(sp, 23.0, 2.7, uRain, px, 1.7, 1.2) * 0.42
            + rainLayer(sp, 38.0, 3.3, uRain, px, 3.3, 1.0) * 0.3;
    vec3 rc = mix(uHorizon, vec3(0.9), 0.55) * 0.8 + uAmbTop + vec3(0.6, 0.65, 0.8) * uFlash * 0.5;
    col = mix(col, rc, clamp(r, 0.0, 1.0) * 0.55);
  }
  if (uSnow > 0.01) {
    float s = flakeLayer(sp, 6.0, 1.6, uSnow * 0.55, px, 0.0, 3.4, 0.16)
            + flakeLayer(sp, 10.0, 1.8, uSnow * 0.6, px, 2.1, 2.4, 0.14) * 0.8
            + flakeLayer(sp, 16.0, 2.0, uSnow * 0.65, px, 4.7, 1.7, 0.12) * 0.6;
    vec3 sc = clamp(uAmbTop * 2.5 + uLightCol * 0.4, vec3(0.16), vec3(1.0));
    col = mix(col, sc, clamp(s, 0.0, 1.0) * 0.9);
  }
  if (uHail > 0.01) {
    float g = flakeLayer(sp, 9.0, 9.0, uHail * 0.45, px, 8.0, 2.8, 0.02)
            + flakeLayer(sp, 15.0, 11.0, uHail * 0.5, px, 9.5, 2.0, 0.02) * 0.7;
    vec3 gc = clamp(uAmbTop * 2.8 + uLightCol * 0.5, vec3(0.2), vec3(1.0));
    col = mix(col, gc, clamp(g, 0.0, 1.0) * 0.85);
  }

  // Exposure, soft highlight roll-off, gamma encoding, and 8-bit dithering to reduce banding.
  col *= uExposure;
  col = softClip(max(col, vec3(0.0)));
  col = pow(col, vec3(1.0 / 2.2));
  col += (hash12(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

// ---- 55-cinema.js ----
// Cinema quality tier (WebGL 2 / GLSL ES 3.00).
// Renders clouds in a dedicated reduced-resolution pass into a ping-pong RGBA16F history
// buffer with temporal reprojection for wind drift and pointer parallax. Shapes come
// from tileable 3D Perlin-Worley and Worley volumes baked once on the GPU; shading
// combines multi-lobe Henyey-Greenstein scattering, 3-octave multiple scattering,
// backlit silver lining, and height-aware ambient occlusion. The composite pass
// (CLOUD_TEX in 50-shader.js) layers the clouds and evaluates crepuscular rays.
// References: Schneider & Vos (GPU Pro 7), Hillaire (Frostbite 2016), Wrenninge (2013).

const SKY_VERT3 = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

// Compatibility preamble allowing GLSL ES 1.00 SKY_COMMON to compile under ES 3.00.
const CLOUD_HEAD = `
precision highp float;
precision highp sampler3D;
#define texture2D texture
`;

const CLOUD_PASS = `
uniform sampler3D uShape;
uniform sampler3D uDetail;
uniform sampler2D uHistory;
uniform float uBlend;
uniform vec2 uPrevPar;
uniform vec2 uWindDelta;
uniform vec2 uJitter;
uniform float uFrame;
out vec4 outColor;

// Noise tilings per world unit; chosen so the 4096-unit wind offset wraps on an exact
// integer tile count (1000 shape tiles, 8000 detail tiles) with zero seam pops.
const float SHAPE = 0.10986328125;
const float DETAIL = 0.87890625;
// Converts legacy wind offsets (in 0.45x noise space) back into world units.
const float WIND_K = 2.2222222;
const float SIG = 12.0;
const float GAIN = 0.96;

float remap(float v, float a, float b, float c, float d) {
  return c + (v - a) / max(b - a, 1e-4) * (d - c);
}

// Mesoscale coverage map forming distinct cloud banks and clear-sky corridors.
// Frequencies align with the 4096-unit wind wrap (1024 and 2048 atlas texels).
float weather(vec3 p) {
  vec2 w = p.xz * 0.45 + uWind;
  return noise3(vec3(w * 0.25, 1.7)) * 0.65 + noise3(vec3(w * 0.5 + 7.0, 4.2)) * 0.35;
}

float coverage(vec3 p) {
  float c = clamp(uCover, 0.0, 1.0);
  float wm = clamp((weather(p) - 0.5) * 1.9, -0.5, 0.5);
  // Broken skies vary the most. Above about 0.8 the deck closes and only its thickness
  // varies, so cloudy, rainy and stormy skies read as overcast, as in the other tiers.
  float m = max(4.0 * c * (1.0 - c), 0.0);
  float broken = m > 0.0001 ? pow(m, 0.85) : 0.0;
  float spread = mix(0.15, 0.9, broken) * (1.0 - 0.75 * smoothstep(0.62, 0.9, c));
  return clamp(c + wm * spread, 0.0, 1.0);
}

// Base cumulus field: Perlin-Worley carved by low-frequency Worley and shaped by a vertical
// profile (flat condensation bases, billowy tops that grow taller with cover and storms).
float shape(vec3 p, float cov, out float h, out vec3 q) {
  h = (p.y - CB) / (CT - CB);
  q = vec3(0.0);
  if (h <= 0.0 || h >= 1.0 || cov <= 0.01) return 0.0;
  vec2 xz = p.xz + uWind * WIND_K;
  q = vec3(xz.x, p.y * 1.45 - uTime * 0.003, xz.y) * SHAPE;
  vec4 n = textureLod(uShape, q, 0.0);
  float low = dot(n.gba, vec3(0.625, 0.25, 0.125));
  float base = clamp(remap(n.r, (1.0 - low) * 0.26, 1.0, 0.0, 1.0), 0.0, 1.0);
  float top = mix(0.66, 1.0, clamp(cov + uDark * 0.25, 0.0, 1.0));
  float prof = smoothstep(0.0, 0.11, h) * (1.0 - smoothstep(top * 0.55, top, h));
  float thr = mix(0.52, 0.06, cov > 0.0001 ? pow(cov, 0.85) : 0.0);
  float d = max(remap(base * prof, thr, 1.0, 0.0, 1.0), 0.0);
  // Overcast: a stratus deck fills the gaps between cells, thicker where the cells are.
  // It follows the sky's overall cover, so broken and windy skies keep their gaps.
  float deck = smoothstep(0.72, 0.9, uCover) * smoothstep(0.6, 0.85, cov);
  float sprof = smoothstep(0.0, 0.06, h) * (1.0 - smoothstep(0.3, 0.7, h));
  d = max(d, deck * sprof * (0.24 + 0.36 * base));
  return d * smoothstep(0.02, 0.26, cov);
}

// High-frequency erosion: soft wisps near bases, cauliflower billow domes along upper edges.
float erode(float d, vec3 q, float h, float lod) {
  vec3 dq = q * (DETAIL / SHAPE) + vec3(uTime * 0.005, uTime * 0.009, 0.0);
  float hf = dot(textureLod(uDetail, dq, lod).rgb, vec3(0.625, 0.25, 0.125));
  float m = mix(hf, 1.0 - hf, clamp(h * 4.5, 0.0, 1.0));
  return max(remap(d, m * 0.3, 1.0, 0.0, 1.0), 0.0);
}

// Sunward optical depth: geometric march through the shape volume plus large-scale deck
// extinction for thick overcast and storm canopies beyond the local march radius.
float lightDepth(vec3 p, float cov) {
  float od = 0.0;
  float s = 0.07;
  float x = 0.0;
  for (int j = 0; j < LSTEPS; j++) {
    x += s;
    float hh;
    vec3 qq;
    od += shape(p + uLightDir * (x - 0.5 * s), cov, hh, qq) * s;
    s *= 1.65;
  }
  float rest = clamp((CT - p.y) / (CT - CB), 0.0, 1.0);
  float deck = max(uCover - 0.58, 0.0) * 3.8 * (1.0 + 0.9 * uDark) * rest / max(uLightDir.y, 0.22);
  return od * (SIG * (1.0 + 0.45 * uDark)) + deck;
}

// Multi-lobe phase function combining isotropic fill, broad forward scatter, a sharp
// forward silver-lining peak, and gentle back-scatter. c < 1 softens higher octaves.
float phase(float mu, float c) {
  return 0.2 + 0.8 * (0.54 * hg(mu, 0.6 * c) + 0.22 * hg(mu, 0.87 * c) + 0.24 * hg(mu, -0.25 * c));
}

void main() {
  vec2 uv0 = gl_FragCoord.xy / uRes;
  vec2 uv = (gl_FragCoord.xy + uJitter) / uRes;
  float az0 = (uv0.x - 0.5) * uHfov + uPar.x * 0.015;
  float hh0 = mix(uHMin, uHMax, uv0.y) + uPar.y * 0.012;
  vec3 rd0 = normalize(vec3(sin(az0), hh0, cos(az0)));
  float az = (uv.x - 0.5) * uHfov + uPar.x * 0.015;
  float hh = mix(uHMin, uHMax, uv.y) + uPar.y * 0.012;
  vec3 rd = normalize(vec3(sin(az), hh, cos(az)));
  // Interleaved gradient noise advanced by the golden ratio conjugate each frame.
  float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uFrame * 0.618034);

  vec4 cur = vec4(0.0);
  float depth = (CB + CT) * 0.5 / max(rd.y, 0.04);
  if (rd.y > 0.012 && uCover > 0.01 && CB / rd.y < TMAX) {
    float t0 = CB / rd.y;
    float t1 = min(CT / rd.y, TMAX);
    int n = int(clamp((t1 - t0) / 0.045, 20.0, float(STEPS)));
    float dt = (t1 - t0) / float(n);
    float t = t0 + dt * jit;
    vec3 hz = skyColor(normalize(vec3(rd.x, 0.03, rd.z)), 0.0);
    float mu = dot(rd, uLightDir);
    float p0 = phase(mu, 1.0);
    float p1 = phase(mu, 0.45);
    float p2 = phase(mu, 0.15);
    // Light diffused through thick cloud: two-stream transmission falls off as 1 / depth,
    // not exponentially. Weighted up as the sky closes, so overcast stays a bright grey
    // with a lighter patch toward the sun, while cumulus keep their contrast.
    float pd = phase(mu, 0.3) * (0.12 + 0.3 * smoothstep(0.6, 0.95, uCover));
    float px = uHfov / uRes.x;
    float T = 1.0;
    vec3 acc = vec3(0.0);
    float dz = 0.0;
    float wz = 0.0;
    for (int i = 0; i < STEPS; i++) {
      if (i >= n || T < 0.01) break;
      vec3 p = rd * t;
      float cov = coverage(p);
      float h;
      vec3 q;
      float d = shape(p, cov, h, q);
      if (d > 0.0) {
        d = erode(d, q, h, log2(max(t * px * DETAIL * 64.0, 1.0)));
        d *= 1.0 - smoothstep(TMAX * 0.5, TMAX, t);
      }
      if (d > 0.001) {
        float sig = d * SIG * (1.0 + 0.55 * uDark);
        float od = lightDepth(p, cov);
        // 3-octave multiple scattering (Hillaire 2016: each octave halves extinction and
        // weight), so shaded cores and bases stay darker than sunlit edges and tops.
        float ms = exp(-od) * p0 + 0.5 * exp(-od * 0.5) * p1 + 0.25 * exp(-od * 0.25) * p2;
        // Powder darkening applies on front-lit edges while releasing backlit silver linings.
        float powder = mix(1.0 - 0.55 * exp(-sig * 0.45), 1.0, smoothstep(0.15, 0.8, mu));
        // Vertical and optical ambient occlusion keeps overcast and storm bases sculpted.
        float ao = mix(0.42, 1.0, smoothstep(0.0, 0.85, h)) * (0.55 + 0.45 * exp(-od * 0.25));
        vec3 amb = mix(uAmbBot * (0.45 + 0.4 * ao), uAmbTop * (0.75 + 0.25 * ao), smoothstep(0.0, 0.9, h));
        vec3 S = uLightCol * (ms * powder * GAIN + pd / (1.0 + 0.11 * od)) + amb;
        // Per-sample exponential aerial perspective matching the standard tiers.
        S = mix(S, hz, (1.0 - exp(-t * 0.035)) * 0.85);
        float a = T * (1.0 - exp(-sig * dt));
        acc += a * S;
        dz += a * t;
        wz += a;
        T -= a;
      }
      t += dt;
    }
    cur = vec4(acc, 1.0 - T);
    if (wz > 0.001) depth = dz / wz;
  }

  // Reproject from the unjittered pixel ray so temporal history never wobbles with uJitter.
  vec3 P = rd0 * depth;
  P.xz += uWindDelta * WIND_K;
  float azP = atan(P.x, P.z);
  float hhP = P.y / max(length(P.xz), 0.0001);
  vec2 prev = vec2((azP - uPrevPar.x * 0.015) / uHfov + 0.5, (hhP - uPrevPar.y * 0.012 - uHMin) / (uHMax - uHMin));
  float valid = step(0.0, prev.x) * step(prev.x, 1.0) * step(0.0, prev.y) * step(prev.y, 1.0);
  if (any(isnan(cur)) || any(isinf(cur))) cur = vec4(0.0);
  cur = clamp(cur, vec4(0.0), vec4(64.0, 64.0, 64.0, 1.0));
  float w = uBlend * valid;
  vec4 outC = cur;
  if (w > 0.001) {
    vec4 hist = texture(uHistory, prev);
    // Reject corrupted history samples (NaN/Inf) so an artifact can never persist across frames.
    if (!any(isnan(hist)) && !any(isinf(hist))) outC = mix(cur, hist, w);
  }
  outColor = outC;
}
`;

// Precomputes tileable 3D noise textures one z-slice per draw.
// uKind 0 (shape, RGBA 128^3): Perlin-Worley base in R; Worley fBm at 4, 8, 16 cells in GBA.
// uKind 1 (detail, RGB 64^3, mipmapped): Worley fBm at 2, 4, 8 cells in RGB.
const NOISE_BAKE = `#version 300 es
precision highp float;
uniform float uZ;
uniform float uKind;
uniform float uSize;
out vec4 outColor;

// pcg3d integer hash (Jarzynski & Olano, 2020).
vec3 hash33(vec3 c, float seed) {
  uint s = uint(seed);
  uvec3 v = uvec3(ivec3(c)) + uvec3(s * 7919u, s * 104729u, s * 1299709u);
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return vec3(v) * (1.0 / 4294967296.0);
}

float worley(vec3 p, float period, float seed) {
  vec3 x = p * period;
  vec3 i = floor(x);
  vec3 f = x - i;
  float d = 1.0;
  for (int k = 0; k < 27; k++) {
    vec3 o = vec3(float(k % 3), float((k / 3) % 3), float(k / 9)) - 1.0;
    vec3 r = o + hash33(mod(i + o, period), seed) - f;
    d = min(d, dot(r, r));
  }
  return sqrt(d);
}

float worleyFbm(vec3 p, float freq, float seed) {
  float f0 = clamp((1.0 - worley(p, freq, seed)) * 1.25 - 0.12, 0.0, 1.0);
  float f1 = clamp((1.0 - worley(p, freq * 2.0, seed + 1.0)) * 1.25 - 0.12, 0.0, 1.0);
  float f2 = clamp((1.0 - worley(p, freq * 4.0, seed + 2.0)) * 1.25 - 0.12, 0.0, 1.0);
  return f0 * 0.625 + f1 * 0.25 + f2 * 0.125;
}

float corner(vec3 i, vec3 o, vec3 f, float period, float seed) {
  vec3 v = hash33(mod(i + o, period), seed) * 2.0 - 1.0;
  float l = length(v);
  vec3 g = l > 1e-4 ? v / l : vec3(0.0, 1.0, 0.0);
  return dot(g, f - o);
}

float perlin(vec3 p, float period, float seed) {
  vec3 x = p * period;
  vec3 i = floor(x);
  vec3 f = x - i;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = corner(i, vec3(0.0, 0.0, 0.0), f, period, seed);
  float b = corner(i, vec3(1.0, 0.0, 0.0), f, period, seed);
  float c = corner(i, vec3(0.0, 1.0, 0.0), f, period, seed);
  float d = corner(i, vec3(1.0, 1.0, 0.0), f, period, seed);
  float e = corner(i, vec3(0.0, 0.0, 1.0), f, period, seed);
  float g = corner(i, vec3(1.0, 0.0, 1.0), f, period, seed);
  float h = corner(i, vec3(0.0, 1.0, 1.0), f, period, seed);
  float k = corner(i, vec3(1.0, 1.0, 1.0), f, period, seed);
  return mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}

float perlinFbm(vec3 p, float freq, float seed) {
  float s = 0.0;
  float amp = 1.0;
  float w = 0.0;
  for (int o = 0; o < 5; o++) {
    s += amp * perlin(p, freq, seed + float(o));
    w += amp;
    amp *= 0.5;
    freq *= 2.0;
  }
  return s / w;
}

void main() {
  vec3 p = vec3(gl_FragCoord.xy / uSize, uZ);
  if (uKind < 0.5) {
    float pf = clamp(perlinFbm(p, 4.0, 1.0) * 1.15 + 0.5, 0.0, 1.0);
    float wf = worleyFbm(p, 4.0, 11.0);
    float low = (1.0 - wf) * 0.45;
    float pw = clamp((pf - low) / max(1.0 - low, 0.001), 0.0, 1.0);
    outColor = vec4(pw, worleyFbm(p, 4.0, 21.0), worleyFbm(p, 8.0, 31.0), worleyFbm(p, 16.0, 41.0));
  } else {
    outColor = vec4(worleyFbm(p, 2.0, 51.0), worleyFbm(p, 4.0, 61.0), worleyFbm(p, 8.0, 71.0), 1.0);
  }
}
`;

// ---- 60-renderer.js ----
// WebGL host for the procedural sky shader.
// Renders a full-screen triangle at a scaled internal resolution and relies on compositor
// upscaling to keep fill-rate cost low. Cinema quality switches to WebGL 2, accumulating a
// reduced-resolution volumetric cloud pass in an RGBA16F history buffer before compositing.

const QUALITY = {
  lite: { scale: 0.25, steps: 12, light: 1, fps: 15 },
  low: { scale: 0.34, steps: 16, light: 2, fps: 24 },
  medium: { scale: 0.5, steps: 26, light: 3, fps: 30 },
  high: { scale: 0.72, steps: 40, light: 4, fps: 60 },
  // cloud: cloud pass pixels per CSS pixel, whatever the screen density, up to maxCloudPx.
  cinema: { scale: 1, steps: 48, light: 5, fps: 30, dpr: 1.5, cloud: 0.75, maxCloudPx: 520000 },
};

// Temporal blend factor for cinema cloud history (0.86 corresponds to ~7-frame exponential decay).
const CLOUD_HISTORY = 0.86;

function halton(i, base) {
  let f = 1;
  let r = 0;
  while (i > 0) {
    f /= base;
    r += f * (i % base);
    i = Math.floor(i / base);
  }
  return r;
}

class SkyRenderer {
  // Request WebGL 2 via options.webgl2 for cinema mode. Because a canvas locks in its
  // first context type permanently, the card selects this option before construction.
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.wantGL2 = !!options.webgl2;
    this._onLostCb = options.onLost || null;
    this._onRestoredCb = options.onRestored || null;
    this.failed = false;
    this.lost = false;
    this.quality = null;
    this._onLost = (ev) => {
      ev.preventDefault();
      this.lost = true;
      this._onLostCb?.();
    };
    this._onRestored = () => {
      this.lost = false;
      this._setup();
      const q = this.requested;
      this.quality = null;
      if (q) this.setQuality(q);
      this._onRestoredCb?.();
    };
    canvas.addEventListener("webglcontextlost", this._onLost);
    canvas.addEventListener("webglcontextrestored", this._onRestored);
    this._setup();
  }

  _setup() {
    const opts = {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: "low-power",
    };
    const types = this.wantGL2 ? ["webgl2", "webgl"] : ["webgl"];
    const open = (extra) => {
      for (const type of types) {
        let ctx = null;
        try {
          ctx = this.canvas.getContext(type, { ...opts, ...extra });
        } catch (e) {
          ctx = null;
        }
        if (ctx) return ctx;
      }
      return null;
    };
    // Probe for hardware acceleration first. When only a software renderer is available
    // (e.g. VMs or unaccelerated kiosks), fall back to a regular context and still-frame mode.
    let gl = open({ failIfMajorPerformanceCaveat: true });
    this.software = !gl;
    if (!gl) gl = open({});
    if (gl && !this.software) {
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      const name = String((info && gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || "");
      this.software = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
    }
    if (!gl) {
      this.failed = true;
      return;
    }
    this.gl = gl;
    this.gl2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
    // Cinema renders its history in RGBA16F, which needs a float/half-float color buffer extension.
    this.cinemaOK = this.gl2 && !this.software && !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
    this.program = null;
    this.cloud = null;
    this.shapeTex = this.detailTex = null;
    this.fbo = null;
    this.hist = null;
    this.histW = this.histH = 0;
    this.histIdx = 0;
    this._frameNo = 0;
    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    this.texture = this._noiseTexture(gl);
  }

  // Packs two z-shifted copies of deterministic 256x256 noise into R and G so the
  // fragment shader can evaluate 3D value noise in a single bilinear lookup.
  _noiseTexture(gl) {
    const size = 256;
    const rnd = mulberry32(20261215);
    const r = new Uint8Array(size * size);
    for (let i = 0; i < r.length; i++) r[i] = (rnd() * 256) | 0;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = y * size + x;
        const j = ((y - 17) & 255) * size + ((x - 37) & 255);
        data[i * 4] = r[i];
        data[i * 4 + 1] = r[j];
        data[i * 4 + 2] = 0;
        data[i * 4 + 3] = 255;
      }
    }
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    return tex;
  }

  // Cinema falls back to high when the context cannot run it; `quality` holds the tier in use.
  setQuality(name) {
    if (this.failed) return;
    this.requested = name;
    if (name === "cinema" && !this.cinemaOK) name = "high";
    if (this.quality === name) return;
    this.quality = name;
    this._compile(name);
  }

  _compile(name) {
    const gl = this.gl;
    if (!gl || gl.isContextLost()) return;
    const q = QUALITY[name] || QUALITY.medium;
    let defines = `#define STEPS ${q.steps}\n#define LSTEPS ${q.light}\n`;
    if (q.cloud) defines += "#define CLOUD_TEX\n#define SHAFT_STEPS 16\n";
    const main = this._program(SKY_VERT, defines + SKY_FRAG);
    let cloud = null;
    if (main && q.cloud) {
      cloud = this._program(SKY_VERT3, `#version 300 es\n${defines}${CLOUD_HEAD}${SKY_COMMON}${CLOUD_PASS}`);
      if (!cloud || !this._bakeNoise()) {
        console.warn("Cielo: cinema quality is not available here, using high");
        gl.deleteProgram(main.prog);
        if (cloud) gl.deleteProgram(cloud.prog);
        this.cinemaOK = false;
        this.quality = "high";
        this._compile("high");
        return;
      }
    }
    if (!main) {
      this.failed = true;
      return;
    }
    if (this.program) gl.deleteProgram(this.program);
    if (this.cloud) gl.deleteProgram(this.cloud.prog);
    this.program = main.prog;
    this.u = main.u;
    this.cloud = cloud;
    this._reset = true;
    if (!cloud) this._dropHistory();
  }

  _program(vsSrc, fsSrc) {
    const gl = this.gl;
    const vs = this._shader(gl.VERTEX_SHADER, vsSrc);
    const fs = vs && this._shader(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, "aPos");
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("Cielo: sky program did not link", gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    const u = {};
    const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(prog, i);
      u[info.name] = gl.getUniformLocation(prog, info.name);
    }
    return { prog, u };
  }

  _shader(type, src) {
    const gl = this.gl;
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("Cielo: sky shader did not compile", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  _bindQuad() {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  // Bakes tileable 3D shape (128^3 RGBA8) and detail (64^3 mipmapped RGBA8) volumes once
  // per WebGL 2 context (~9 MB VRAM total), rendering one z-slice per draw call.
  _bakeNoise() {
    if (this.shapeTex) return true;
    const gl = this.gl;
    const bake = this._program(SKY_VERT3, NOISE_BAKE);
    if (!bake) return false;
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.useProgram(bake.prog);
    this._bindQuad();
    let ok = true;
    const make = (size, kind, mips) => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_3D, tex);
      gl.texStorage3D(gl.TEXTURE_3D, mips ? Math.log2(size) + 1 : 1, gl.RGBA8, size, size, size);
      gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, wrap, gl.REPEAT);
      gl.viewport(0, 0, size, size);
      gl.uniform1f(bake.u.uKind, kind);
      gl.uniform1f(bake.u.uSize, size);
      for (let z = 0; z < size && ok; z++) {
        gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, tex, 0, z);
        if (z === 0) ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
        gl.uniform1f(bake.u.uZ, (z + 0.5) / size);
        if (ok) {
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          if ((z & 15) === 15) gl.flush();
        }
      }
      if (ok && mips) gl.generateMipmap(gl.TEXTURE_3D);
      return tex;
    };
    const shape = make(128, 0, false);
    const detail = ok ? make(64, 1, true) : null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb);
    gl.deleteProgram(bake.prog);
    if (!ok) {
      gl.deleteTexture(shape);
      if (detail) gl.deleteTexture(detail);
      return false;
    }
    this.shapeTex = shape;
    this.detailTex = detail;
    return true;
  }

  // Allocates ping-pong RGBA16F history targets at cloud pass resolution.
  _sizeClouds(w, h) {
    if (this.hist && this.histW === w && this.histH === h) return true;
    const gl = this.gl;
    this._dropHistory();
    const make = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, w, h);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return tex;
    };
    this.hist = [make(), make()];
    this.fbo = gl.createFramebuffer();
    // Explicitly zero both RGBA16F ping-pong targets to prevent driver-dependent garbage.
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    let ok = true;
    for (const tex of this.hist) {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) ok = false;
      else gl.clear(gl.COLOR_BUFFER_BIT);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (!ok) {
      this._dropHistory();
      return false;
    }
    this.histW = w;
    this.histH = h;
    this.histIdx = 0;
    this._reset = true;
    return true;
  }

  _dropHistory() {
    const gl = this.gl;
    if (!gl) return;
    if (this.hist) for (const t of this.hist) gl.deleteTexture(t);
    if (this.fbo) gl.deleteFramebuffer(this.fbo);
    this.hist = null;
    this.fbo = null;
    this.histW = this.histH = 0;
  }

  resize(cssW, cssH) {
    if (this.failed) return;
    const q = QUALITY[this.quality] || QUALITY.medium;
    const dpr = Math.min(window.devicePixelRatio || 1, q.dpr || 2);
    const w = Math.max(1, Math.round(cssW * dpr * q.scale));
    const h = Math.max(1, Math.round(cssH * dpr * q.scale));
    this.cssW = cssW;
    this.cssH = cssH;
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  _uniforms(u, s, v, w, h) {
    const gl = this.gl;
    const f1 = (name, x) => u[name] && gl.uniform1f(u[name], x);
    const f2 = (name, x, y) => u[name] && gl.uniform2f(u[name], x, y);
    const f3 = (name, a) => u[name] && gl.uniform3f(u[name], a[0], a[1], a[2]);
    f2("uRes", w, h);
    f1("uTime", v.time);
    for (const k of SKY_VEC3) f3(`u${k[0].toUpperCase()}${k.slice(1)}`, s[k]);
    for (const k of SKY_FLOAT) f1(`u${k[0].toUpperCase()}${k.slice(1)}`, s[k]);
    f1("uMoonPhase", s.moonPhase);
    f2("uWind", v.wind[0], v.wind[1]);
    f1("uSlant", s.slant);
    f1("uFlash", v.flash);
    f1("uFlashAz", v.flashAz);
    f1("uBolt", v.bolt);
    f1("uBoltSeed", v.boltSeed);
    f1("uHfov", v.hfov);
    f1("uHMin", v.hMin);
    f1("uHMax", v.hMax);
    f1("uFront", v.front);
    f2("uPar", v.par[0], v.par[1]);
    f1("uScenery", v.scenery);
  }

  // Cinema cloud pass. Static snapshots (v.snap) average eight Halton-jittered passes for
  // clean noise-free output; animation accumulates one reprojected pass per frame and
  // lowers history weight automatically while scrubbing or transitioning weather states.
  _drawClouds(s, v, w, h) {
    const gl = this.gl;
    const q = QUALITY[this.quality];
    let cw = Math.max(1, Math.round((this.cssW || w) * q.cloud));
    let ch = Math.max(1, Math.round((this.cssH || h) * q.cloud));
    // Cap offscreen cloud pixel count so large kiosk displays stay smooth at 30 FPS.
    if (q.maxCloudPx && cw * ch > q.maxCloudPx) {
      const k = Math.sqrt(q.maxCloudPx / (cw * ch));
      cw = Math.max(1, Math.round(cw * k));
      ch = Math.max(1, Math.round(ch * k));
    }
    if (!this._sizeClouds(cw, ch)) {
      console.warn("Cielo: cinema cloud framebuffer is unsupported here, using high");
      this.cinemaOK = false;
      this.quality = "high";
      this._compile("high");
      return false;
    }
    const view = `${v.hfov}|${v.hMin}|${v.hMax}`;
    if (view !== this._view) {
      this._view = view;
      this._reset = true;
    }
    const fresh = this._reset || v.snap || !this._prevWind;
    const wrap = (d) => (d > 2048 ? d - 4096 : d < -2048 ? d + 4096 : d);
    const dw = fresh ? [0, 0] : [wrap(v.wind[0] - this._prevWind[0]), wrap(v.wind[1] - this._prevWind[1])];
    const pp = fresh ? v.par : this._prevPar;
    // Detect rapid sky transitions (scrubbing or condition swaps) to suppress temporal ghosting.
    let histWeight = CLOUD_HISTORY;
    if (!fresh && this._prevSky) {
      const delta =
        Math.abs(s.cover - this._prevSky.cover) * 8 +
        Math.abs(s.dark - this._prevSky.dark) * 6 +
        Math.abs(Math.asin(clamp(s.sunDir[1], -1, 1)) - this._prevSky.sunAlt) * 23;
      if (delta > 0.02) histWeight = Math.max(0.25, CLOUD_HISTORY * Math.exp(-delta * 1.4));
    }
    const c = this.cloud;
    const u = c.u;
    gl.useProgram(c.prog);
    this._bindQuad();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_3D, this.shapeTex);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_3D, this.detailTex);
    if (u.uNoise) gl.uniform1i(u.uNoise, 0);
    if (u.uShape) gl.uniform1i(u.uShape, 1);
    if (u.uDetail) gl.uniform1i(u.uDetail, 2);
    if (u.uHistory) gl.uniform1i(u.uHistory, 3);
    this._uniforms(u, s, v, cw, ch);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, cw, ch);
    const passes = v.snap ? 8 : 1;
    for (let i = 0; i < passes; i++) {
      const src = this.hist[this.histIdx];
      const dst = this.hist[1 - this.histIdx];
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, dst, 0);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, src);
      this._frameNo = (this._frameNo + 1) % 4096;
      const k = (this._frameNo % 16) + 1;
      // Apply Halton sub-pixel XY jitter only on multi-pass static snapshots; live animation
      // uses ray-depth golden-ratio jitter so screen-space cloud edges never wobble.
      const jx = v.snap ? halton(k, 2) - 0.5 : 0;
      const jy = v.snap ? halton(k, 3) - 0.5 : 0;
      gl.uniform2f(u.uJitter, jx, jy);
      if (u.uFrame) gl.uniform1f(u.uFrame, this._frameNo % 64);
      gl.uniform2f(u.uWindDelta, i ? 0 : dw[0], i ? 0 : dw[1]);
      gl.uniform2f(u.uPrevPar, (i ? v.par : pp)[0], (i ? v.par : pp)[1]);
      gl.uniform1f(u.uBlend, i === 0 && fresh ? 0 : v.snap ? i / (i + 1) : histWeight);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      this.histIdx = 1 - this.histIdx;
    }
    this._reset = false;
    this._prevPar = [v.par[0], v.par[1]];
    this._prevWind = [v.wind[0], v.wind[1]];
    // altDeg is not interpolated per frame, so the sun altitude comes from sunDir.
    this._prevSky = { cover: s.cover, dark: s.dark, sunAlt: Math.asin(clamp(s.sunDir[1], -1, 1)) };
  }

  // Uploads smoothed sky state `s` and per-frame view/animation state `v`, then renders.
  draw(s, v) {
    const gl = this.gl;
    if (this.failed || this.lost || !gl || !this.program || gl.isContextLost()) return;
    const w = this.canvas.width;
    const h = this.canvas.height;
    if (this.cloud && this._drawClouds(s, v, w, h) === false) {
      if (this.failed || !this.program) return;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, w, h);
    gl.useProgram(this.program);
    this._bindQuad();
    const u = this.u;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    if (u.uNoise) gl.uniform1i(u.uNoise, 0);
    if (this.cloud && u.uClouds) {
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, this.hist[this.histIdx]);
      gl.uniform1i(u.uClouds, 3);
    }
    this._uniforms(u, s, v, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  dispose() {
    this.canvas.removeEventListener("webglcontextlost", this._onLost);
    this.canvas.removeEventListener("webglcontextrestored", this._onRestored);
    const gl = this.gl;
    if (gl && !gl.isContextLost()) {
      if (this.program) gl.deleteProgram(this.program);
      if (this.cloud) gl.deleteProgram(this.cloud.prog);
      if (this.texture) gl.deleteTexture(this.texture);
      if (this.shapeTex) gl.deleteTexture(this.shapeTex);
      if (this.detailTex) gl.deleteTexture(this.detailTex);
      this._dropHistory();
      if (this.buffer) gl.deleteBuffer(this.buffer);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    this.gl = null;
    this.failed = true;
  }
}

// ---- 70-icons.js ----
// Procedural SVG weather and metric icons.
// Weather glyphs target a 48x48 viewBox, inherit currentColor with card-background
// knockout plates for proper theme contrast, and respect prefers-reduced-motion.

const CLOUD_D = "M15 36h19a8 8 0 0 0 1.2-15.9A11 11 0 0 0 14.3 22.6A6.75 6.75 0 0 0 15 36z";
const MOON_D = "M31 8.5A15.5 15.5 0 1 0 39.5 31A12.5 12.5 0 0 1 31 8.5z";

const svgCloud = (transform = "", extra = "") =>
  `<g class="cloud ${extra}"${transform ? ` transform="${transform}"` : ""}><path class="plate" d="${CLOUD_D}"/><path class="body" d="${CLOUD_D}"/></g>`;

function svgSun(cx, cy, r, rIn, rOut) {
  let rays = "";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const c = Math.cos(a);
    const s = Math.sin(a);
    rays += `<line x1="${(cx + c * rIn).toFixed(2)}" y1="${(cy + s * rIn).toFixed(2)}" x2="${(cx + c * rOut).toFixed(2)}" y2="${(cy + s * rOut).toFixed(2)}"/>`;
  }
  return `<g class="sun"><g class="rays">${rays}</g><circle class="disc" cx="${cx}" cy="${cy}" r="${r}"/></g>`;
}

const svgMoon = (transform = "") =>
  `<g class="moon"${transform ? ` transform="${transform}"` : ""}><path class="plate" d="${MOON_D}"/><path class="body" d="${MOON_D}"/></g>`;

const svgSparkle = (x, y, s, delay) =>
  `<path class="spark" style="animation-delay:${delay}s" d="M${x} ${y - s}l${s * 0.32} ${s * 0.68} ${s * 0.68} ${s * 0.32}-${s * 0.68} ${s * 0.32}-${s * 0.32} ${s * 0.68}-${s * 0.32}-${s * 0.68}-${s * 0.68}-${s * 0.32} ${s * 0.68}-${s * 0.32}z"/>`;

const svgDrop = (x, y, delay, len = 6) =>
  `<line class="drop" style="animation-delay:${delay}s" x1="${x}" y1="${y}" x2="${x - len * 0.4}" y2="${y + len}"/>`;

const svgFlake = (x, y, delay) => `<circle class="flake" style="animation-delay:${delay}s" cx="${x}" cy="${y}" r="2.3"/>`;

const svgHail = (x, y, delay) => `<circle class="hailstone" style="animation-delay:${delay}s" cx="${x}" cy="${y}" r="2.5"/>`;

const svgBolt = (transform = "") =>
  `<path class="bolt"${transform ? ` transform="${transform}"` : ""} d="M26.5 28.5l-6.5 9.5h5.2l-2.8 8.5 9.6-11.6h-5.3l3.3-6.4z"/>`;

const svgWind = (transform = "") =>
  `<g class="wind"${transform ? ` transform="${transform}"` : ""}><path style="animation-delay:0s" d="M6 18h21a5 5 0 1 0-5-5"/><path style="animation-delay:.4s" d="M6 26h30a5 5 0 1 1-5 5"/><path style="animation-delay:.8s" d="M10 34h14"/></g>`;

function weatherIconBody(cond, night) {
  const precipCloud = svgCloud("translate(0 -5)");
  switch (cond) {
    case "sunny":
      return night ? svgMoon("translate(-2 1)") + svgSparkle(40, 11, 3.2, 0) + svgSparkle(9, 33, 2.4, 1.3) : svgSun(24, 24, 8.5, 13, 17.5);
    case "clear-night":
      return svgMoon("translate(-2 1)") + svgSparkle(40, 11, 3.2, 0) + svgSparkle(9, 33, 2.4, 1.3);
    case "partlycloudy":
      return (night ? svgMoon("translate(-1 -2) scale(.62)") : svgSun(17, 17, 6.2, 9.8, 13.2)) + svgCloud("translate(6 6) scale(.82)");
    case "cloudy":
      return svgCloud("translate(14 2) scale(.68)", "back") + svgCloud("translate(-3 3)");
    case "fog":
      return (
        svgCloud("translate(0 -7)") +
        `<g class="fogl"><line x1="9" y1="35" x2="37" y2="35"/><line style="animation-delay:.6s" x1="13" y1="40.5" x2="41" y2="40.5"/><line style="animation-delay:1.2s" x1="9" y1="46" x2="31" y2="46"/></g>`
      );
    case "rainy":
      return precipCloud + `<g class="rain">${svgDrop(18, 34, 0)}${svgDrop(26, 35, 0.45)}${svgDrop(34, 34, 0.9)}</g>`;
    case "pouring":
      return (
        precipCloud +
        `<g class="rain heavy">${svgDrop(13, 34, 0, 8)}${svgDrop(19.5, 36, 0.3, 8)}${svgDrop(26, 34, 0.6, 8)}${svgDrop(32.5, 36, 0.15, 8)}${svgDrop(39, 34, 0.45, 8)}</g>`
      );
    case "lightning":
      return precipCloud + svgBolt();
    case "lightning-rainy":
      return precipCloud + svgBolt() + `<g class="rain">${svgDrop(15, 34, 0)}${svgDrop(36, 34, 0.5)}</g>`;
    case "snowy":
      return precipCloud + `<g class="snow">${svgFlake(16, 37, 0)}${svgFlake(24.5, 41.5, 0.7)}${svgFlake(33, 37, 1.4)}</g>`;
    case "snowy-rainy":
      return precipCloud + `<g class="rain">${svgDrop(17, 34, 0)}${svgDrop(34, 34, 0.6)}</g><g class="snow">${svgFlake(25.5, 39, 0.3)}</g>`;
    case "hail":
      return precipCloud + `<g class="hail">${svgHail(17, 37.5, 0)}${svgHail(25.5, 42, 0.35)}${svgHail(34, 37.5, 0.7)}</g>`;
    case "windy":
      return svgWind();
    case "windy-variant":
      return svgCloud("translate(4 -4) scale(.8)") + svgWind("translate(0 12) scale(.9)");
    case "exceptional":
      return `<g class="warn"><path d="M24 7.5L42.5 39.5H5.5z"/><line x1="24" y1="19" x2="24" y2="29"/><circle cx="24" cy="34.2" r="1.2"/></g>`;
    default:
      return svgCloud("translate(-1 0)", "unknown");
  }
}

function weatherIcon(cond, night, opts = {}) {
  const size = opts.size || 32;
  const pos = opts.x !== undefined ? ` x="${opts.x.toFixed(1)}" y="${opts.y.toFixed(1)}"` : "";
  const cls = opts.animate === false ? "wi" : "wi anim";
  return `<svg class="${cls}" viewBox="0 0 48 48" width="${size}" height="${size}"${pos} aria-hidden="true" focusable="false">${weatherIconBody(cond, night)}</svg>`;
}

// 24x24 stroke icons for metric badges and controls.
const METRIC_ICONS = {
  feels_like: '<path d="M10 4.5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v6.5"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  wind_gust: '<path d="M3 7h9a3 3 0 1 0-3-3M3 11h15a3 3 0 1 1-3 3M3 15h9M3 19h5"/>',
  humidity: '<path d="M12 3.5s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z"/>',
  precipitation: '<path d="M3.5 12a8.5 8.5 0 0 1 17 0z"/><path d="M12 12v6.5a2 2 0 0 1-4 0"/>',
  uv_index:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  pressure: '<path d="M4.5 17a7.5 7.5 0 1 1 15 0"/><path d="M12 17l3.5-4.5"/>',
  visibility: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  dew_point: '<path d="M8 4.5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M18 9s-2.5 2.8-2.5 4.5a2.5 2.5 0 0 0 5 0C20.5 11.8 18 9 18 9z"/>',
  cloud_coverage: '<path d="M7.5 18h9.5a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7.5 18z"/>',
  sunrise: '<path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 4v6M9 7l3-3 3 3"/>',
  sunset: '<path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 4v6M9 7l3 3 3-3"/>',
  now: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v3.7h3.7"/><path d="M12 8.5V12l2.6 1.6"/>',
};

const metricIcon = (key) =>
  `<svg class="mi" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${METRIC_ICONS[key] || ""}</svg>`;

const windArrow = (deg) =>
  `<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="transform:rotate(${((deg + 180) % 360).toFixed(0)}deg)"><path d="M12 3l5.5 15L12 15l-5.5 3z"/></svg>`;

// ---- 80-graph.js ----
// Hourly forecast SVG generator: condition icons, temperature-mapped monotone spline,
// precipitation probability bars, nighttime shading, and sunrise/sunset markers.
// Returns coordinate helpers so scrubbing moves the cursor without rebuilding the SVG.

const GRAPH_H = 160;
const G = {
  pad: 18,
  iconY: 4,
  iconSize: 22,
  curveTop: 52,
  curveBottom: 100,
  barBase: 126,
  barMax: 17,
  axisY: 150,
  bandTop: 32,
  bandBottom: 130,
};

// Fritsch-Carlson monotone cubic Hermite tangents to prevent curve overshoot between hours.
function monotoneSlopes(xs, ys) {
  const n = xs.length;
  const m = new Array(n).fill(0);
  if (n < 2) return m;
  const d = [];
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i] || 1));
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const k = 3 / Math.sqrt(s);
      m[i] = k * a * d[i];
      m[i + 1] = k * b * d[i];
    }
  }
  return m;
}

function monotonePath(xs, ys, m) {
  let p = `M${xs[0].toFixed(1)},${ys[0].toFixed(1)}`;
  for (let i = 0; i < xs.length - 1; i++) {
    const h = xs[i + 1] - xs[i];
    p += `C${(xs[i] + h / 3).toFixed(1)},${(ys[i] + (m[i] * h) / 3).toFixed(1)} ${(xs[i + 1] - h / 3).toFixed(1)},${(ys[i + 1] - (m[i + 1] * h) / 3).toFixed(1)} ${xs[i + 1].toFixed(1)},${ys[i + 1].toFixed(1)}`;
  }
  return p;
}

function monotoneAt(xs, ys, m, x) {
  const n = xs.length;
  if (n === 1 || x <= xs[0]) return ys[0];
  if (x >= xs[n - 1]) return ys[n - 1];
  let i = 0;
  while (i < n - 2 && xs[i + 1] < x) i++;
  const h = xs[i + 1] - xs[i];
  const k = (x - xs[i]) / h;
  const k2 = k * k;
  const k3 = k2 * k;
  return (2 * k3 - 3 * k2 + 1) * ys[i] + (k3 - 2 * k2 + k) * h * m[i] + (-2 * k3 + 3 * k2) * ys[i + 1] + (k3 - k2) * h * m[i + 1];
}

// Builds the hourly graph markup and coordinate transforms for the given data window.
// Options: { uid, width, points, t0, t1, now, unit, fmtTemp, fmtHour, fmtTime,
//            hourOf, nights, events, labels }
function buildGraph(o) {
  const W = Math.max(o.width, 120);
  const pts = o.points.filter((p) => p.temp !== undefined);
  if (pts.length < 2) return null;
  const left = G.pad;
  const right = W - G.pad;
  const span = Math.max(o.t1 - o.t0, 1);
  const xOf = (t) => left + ((t - o.t0) / span) * (right - left);
  const tOf = (x) => o.t0 + ((clamp(x, left, right) - left) / (right - left)) * span;

  let lo = Math.min(...pts.map((p) => p.temp));
  let hi = Math.max(...pts.map((p) => p.temp));
  const minRange = isFahrenheit(o.unit) ? 7 : 4;
  if (hi - lo < minRange) {
    const mid = (hi + lo) / 2;
    lo = mid - minRange / 2;
    hi = mid + minRange / 2;
  }
  const yOf = (v) => G.curveBottom - ((v - lo) / (hi - lo)) * (G.curveBottom - G.curveTop);

  const xs = pts.map((p) => xOf(p.t));
  const ys = pts.map((p) => yOf(p.temp));
  const ms = monotoneSlopes(xs, ys);
  const path = monotonePath(xs, ys, ms);

  // Align axis labels to clean clock multiples on hourly series, or to actual slots on sparse
  // twice_daily / daily series so multi-day points are never skipped by modulo checks.
  const sparse = !!(o.mode && o.mode !== "hourly");
  const perHour = (right - left) / (span / 3600000);
  const steps = [1, 2, 3, 4, 6, 8, 12, 24];
  const step = steps.find((s) => s * perHour >= 46) || 24;
  const labeled = [];
  if (sparse) {
    pts.forEach((p, i) => {
      const prev = labeled.length ? xs[labeled[labeled.length - 1]] : -1e9;
      if (i === 0 || xs[i] - prev >= 44) labeled.push(i);
    });
  } else {
    pts.forEach((p, i) => {
      const near = labeled.length && xs[i] - xs[labeled[labeled.length - 1]] < step * perHour * 0.7;
      if (i === 0 && o.now >= p.t - 1800000 && o.now < p.t + 3600000) {
        labeled.push(i);
      } else if (o.hourOf(p.t) % step === 0 && !near) {
        labeled.push(i);
      }
    });
  }

  const id = (s) => `cw-${o.uid}-${s}`;
  // Anchor the color gradient to fixed physical temperatures so hues stay consistent across days.
  const gLo = fromCelsius(-15, o.unit);
  const gHi = fromCelsius(42, o.unit);
  const stops = TEMP_STOPS.map((s) => {
    const off = (fromCelsius(s[0], o.unit) - gLo) / (gHi - gLo);
    return `<stop offset="${off.toFixed(4)}" style="stop-color:${tempStopColor(s)}"/>`;
  }).join("");

  let out = `<svg class="graph-svg" viewBox="0 0 ${W} ${GRAPH_H}" width="${W}" height="${GRAPH_H}" aria-hidden="true">`;
  out += `<defs><linearGradient id="${id("t")}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${yOf(gLo).toFixed(1)}" y2="${yOf(gHi).toFixed(1)}">${stops}</linearGradient>`;
  out += `<linearGradient id="${id("f")}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
  out += `<mask id="${id("m")}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${GRAPH_H}"><rect x="0" y="${G.curveTop - 6}" width="${W}" height="${G.barBase - G.curveTop + 6}" fill="url(#${id("f")})"/></mask></defs>`;

  for (const [a, b] of o.nights) {
    const x1 = Math.max(xOf(a), left - 8);
    const x2 = Math.min(xOf(b), right + 8);
    if (x2 - x1 < 1) continue;
    out += `<rect class="night" x="${x1.toFixed(1)}" y="${G.bandTop}" width="${(x2 - x1).toFixed(1)}" height="${G.bandBottom - G.bandTop}" rx="8"/>`;
  }

  // Precipitation probability (or normalized volume) bars along the baseline.
  const barW = sparse ? clamp(((right - left) / Math.max(pts.length, 1)) * 0.18, 4, 10) : clamp(perHour * 0.55, 2, 10);
  const maxPrecip = Math.max(2, ...pts.map((p) => p.precip || 0));
  pts.forEach((p, i) => {
    let k = p.prob !== undefined ? p.prob / 100 : p.precip !== undefined ? Math.min(p.precip / maxPrecip, 1) : 0;
    if (!(k > 0.005)) return;
    const h = Math.max(2, k * G.barMax);
    out += `<rect class="bar" x="${(xs[i] - barW / 2).toFixed(1)}" y="${(G.barBase - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(2, barW / 2).toFixed(1)}"/>`;
  });
  out += `<line class="baseline" x1="${left - 6}" x2="${right + 6}" y1="${G.barBase + 0.5}" y2="${G.barBase + 0.5}"/>`;

  const areaPath = `${path}L${xs[xs.length - 1].toFixed(1)},${G.barBase}L${xs[0].toFixed(1)},${G.barBase}Z`;
  out += `<path class="area" d="${areaPath}" fill="url(#${id("t")})" mask="url(#${id("m")})"/>`;
  out += `<path class="curve" d="${path}" stroke="url(#${id("t")})"/>`;

  // Place sunrise/sunset times on the hour axis. On hourly graphs they suppress colliding hour
  // ticks (except the first); on sparse multi-day graphs forecast slot labels keep priority.
  const sunEvents = o.events.filter((e) => e.t >= o.t0 && e.t <= o.t1).map((e) => ({ ...e, x: xOf(e.t) }));
  const firstX = labeled.length ? xs[labeled[0]] : -1e9;
  let lastX = firstX;
  for (const e of sunEvents) {
    const slotCollision = sparse && labeled.some((i) => Math.abs(xs[i] - e.x) < 40);
    e.label = !slotCollision && Math.abs(e.x - lastX) >= 44;
    if (e.label) lastX = e.x;
  }

  let prevDayKey = null;
  for (let li = 0; li < labeled.length; li++) {
    const i = labeled[li];
    const p = pts[i];
    const x = xs[i];
    out += weatherIcon(p.cond, p.night, { size: G.iconSize, x: x - G.iconSize / 2, y: G.iconY, animate: false });
    out += `<text class="tl" x="${x.toFixed(1)}" y="${(ys[i] - 9).toFixed(1)}">${escapeHtml(o.fmtTemp(p.temp))}</text>`;
    const isNow = i === 0 && o.now >= p.t - 1800000 && o.now < p.t + 3600000;
    let label;
    if (isNow) {
      label = o.labels.now;
    } else if (o.mode === "daily" || p.dailyOnly) {
      label = o.fmtDay ? o.fmtDay(p.t, p.key) : o.fmtHour(p.t);
    } else if (o.mode === "twice_daily" && span > 26 * 3600000 && p.key !== prevDayKey && o.fmtDay) {
      const prevX = li > 0 ? xs[labeled[li - 1]] : -99;
      const nextX = li + 1 < labeled.length ? xs[labeled[li + 1]] : right + 99;
      const room = Math.min(x - prevX, nextX - x);
      const inside = x >= left + 26 && x <= right - 26;
      label = room >= 68 && inside ? `${o.fmtDay(p.t, p.key)} ${o.fmtHour(p.t)}` : o.fmtDay(p.t, p.key);
    } else {
      label = o.fmtHour(p.t);
    }
    prevDayKey = p.key;
    if (sparse || i === labeled[0] || !sunEvents.some((e) => e.label && Math.abs(e.x - x) < 40)) {
      const lx = i === 0 && label.length >= 5 ? Math.max(x, 24) : x;
      out += `<text class="hl${i === 0 ? " first" : ""}" x="${lx.toFixed(1)}" y="${G.axisY}">${escapeHtml(label)}</text>`;
    }
    if (p.prob !== undefined && p.prob >= 20) {
      const k = p.prob / 100;
      out += `<text class="pl" x="${x.toFixed(1)}" y="${(G.barBase - Math.max(2, k * G.barMax) - 3).toFixed(1)}">${escapeHtml(`${Math.round(p.prob)}%`)}</text>`;
    }
  }

  for (const e of sunEvents) {
    const x = e.x;
    const up = e.type === "rise";
    const time = escapeHtml(o.fmtTime(e.t));
    out += `<g class="sunmark" transform="translate(${x.toFixed(1)} ${G.barBase})"><title>${escapeHtml(up ? o.labels.sunrise : o.labels.sunset)} ${time}</title><path d="M-6 0a6 6 0 0 1 12 0"/><path class="arrowhead" d="${up ? "M-2.6 -9.2l2.6-2.6 2.6 2.6" : "M-2.6 -11.8l2.6 2.6 2.6-2.6"}"/></g>`;
    if (e.label) out += `<text class="hl sun" x="${x.toFixed(1)}" y="${G.axisY}" aria-hidden="true">${time}</text>`;
  }

  if (o.now >= o.t0 && o.now <= o.t1) {
    const x = xOf(o.now);
    out += `<circle class="nowdot" cx="${x.toFixed(1)}" cy="${monotoneAt(xs, ys, ms, x).toFixed(1)}" r="3.5"/>`;
  }

  out += `<g class="cursor" style="display:none"><line x1="0" x2="0" y1="${G.bandTop}" y2="${G.barBase}"/><circle class="cdot" cx="0" cy="0" r="5.5"/><g class="cpill"><rect x="-26" y="${G.axisY - 13}" width="52" height="18" rx="9"/><text x="0" y="${G.axisY}"></text></g></g>`;
  out += "</svg>";

  return {
    svg: out,
    xOf,
    tOf,
    yAt: (x) => monotoneAt(xs, ys, ms, x),
    left,
    right,
    width: W,
  };
}

// ---- 90-card.js ----
// Custom element for Cielo Weather Card: WebGL sky canvas, frosted metric badges,
// interactive hourly graph, daily forecast strip, and kiosk wall panel layout.

const STYLES = `
:host { display: block; }
:host([kiosk]) { height: 100%; }
ha-card { position: relative; overflow: hidden; height: 100%; box-sizing: border-box; }
.wrap {
  container-type: inline-size;
  display: flex; flex-direction: column;
  font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  color: var(--primary-text-color);
  -webkit-font-smoothing: antialiased;
}
[hidden] { display: none !important; }
button { font: inherit; color: inherit; background: none; border: none; margin: 0; padding: 0; cursor: pointer; }

/* Sky hero */
.hero { position: relative; height: var(--cw-sky-height, 220px); cursor: pointer; outline: none; overflow: hidden; }
.hero canvas { position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%; display: block; }
.hero.nogl canvas, .hero.canvas-off canvas { display: none; }
.scrim { position: absolute; top: 0; right: 0; bottom: 0; left: 0; pointer-events: none; background: radial-gradient(130% 100% at 0% 0%, rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0) 62%); }
.overlay {
  position: absolute; top: 0; right: 0; bottom: 0; left: 0; box-sizing: border-box;
  padding: var(--ha-space-4, 16px) var(--ha-space-4, 16px) calc(var(--cw-ground) + 12px);
  display: flex; flex-direction: column; gap: var(--ha-space-1, 4px);
  color: var(--text-primary-color, #fff);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25), 0 0 16px rgba(0, 0, 0, 0.2);
  pointer-events: none;
}
.hero:focus-visible .overlay { box-shadow: inset 0 0 0 2px var(--primary-color); }
.top { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--ha-space-2, 8px); }
.titles { min-width: 0; }
.place { font-size: var(--ha-font-size-l, 16px); font-weight: var(--ha-font-weight-medium, 500); line-height: 1.25; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.when { font-size: var(--ha-font-size-s, 12px); line-height: 16px; letter-spacing: 0.4px; opacity: 0.9; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.main { display: flex; align-items: center; gap: var(--ha-space-3, 12px); margin-top: 2px; min-width: 0; }
.temp { display: flex; font-size: 64px; font-weight: var(--ha-font-weight-light, 300); line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.deg { font-size: 0.6em; line-height: 1.05; margin-left: 1px; opacity: 0.9; }
.desc { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.cond { font-size: var(--ha-font-size-l, 16px); font-weight: var(--ha-font-weight-medium, 500); line-height: 1.25; }
.hilo { font-size: var(--ha-font-size-s, 12px); line-height: 16px; opacity: 0.9; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.now-btn {
  pointer-events: auto; flex: none; display: inline-flex; align-items: center; gap: 6px;
  height: 30px; padding: 0 12px 0 9px; border-radius: var(--ha-border-radius-pill, 9999px);
  border: 1px solid rgba(255, 255, 255, 0.3); background: rgba(0, 0, 0, 0.22);
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
  font-size: var(--ha-font-size-s, 12px); font-weight: var(--ha-font-weight-medium, 500); text-shadow: none;
  color: var(--text-primary-color, #fff);
}
.now-btn .mi { stroke: currentColor; width: 16px; height: 16px; }
.now-btn:focus-visible { outline: 2px solid var(--text-primary-color, #fff); outline-offset: 2px; }

/* Metric strip anchored over the foreground horizon */
.metrics {
  position: relative; z-index: 2; box-sizing: border-box;
  margin-top: calc(-1 * var(--cw-ground)); height: var(--cw-ground);
  display: flex; align-items: center; gap: var(--ha-space-2, 8px);
  padding: 0 var(--ha-space-4, 16px);
  overflow-x: auto; scrollbar-width: none; cursor: pointer;
}
.metrics::-webkit-scrollbar { display: none; }
/* Apply directional edge fade masks only when horizontal overflow remains on that side. */
.metrics, .daily {
  --fl: 0px; --fr: 0px;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--fl), #000 calc(100% - var(--fr)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--fl), #000 calc(100% - var(--fr)), transparent);
}
.more-l { --fl: 20px; }
.more-r { --fr: 36px; }
.metrics.dragging, .daily.dragging { cursor: grabbing; user-select: none; }
.chip {
  flex: none; display: inline-flex; align-items: center; gap: var(--ha-space-2, 8px);
  height: 36px; padding: 0 12px 0 10px; box-sizing: border-box;
  border-radius: var(--ha-badge-border-radius, 18px);
  /* Translucent glass surface over the sky canvas, consistent across light and dark themes. */
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(0, 0, 0, 0.26);
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
  color: var(--text-primary-color, #fff);
}
.chip .mi { stroke: currentColor; opacity: 0.85; }
.chip .cl, .chip .cv { color: inherit; }
.chip .cl { opacity: 0.78; }
.chip .arrow { fill: currentColor; }
.mi { width: 18px; height: 18px; flex: none; fill: none; stroke: var(--secondary-text-color); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ct { display: flex; flex-direction: column; gap: 2px; }
.cl { font-size: var(--ha-font-size-xs, 10px); font-weight: var(--ha-font-weight-medium, 500); line-height: 10px; letter-spacing: 0.1px; color: var(--secondary-text-color); white-space: nowrap; }
.cv { display: flex; align-items: center; gap: 3px; font-size: var(--ha-font-size-s, 12px); font-weight: var(--ha-font-weight-medium, 500); line-height: 1.2; color: var(--primary-text-color); white-space: nowrap; font-variant-numeric: tabular-nums; }
.arrow { width: 12px; height: 12px; fill: var(--primary-text-color); transition: transform 300ms ease; }

/* Hourly forecast graph */
.hourly { padding-top: var(--ha-space-2, 8px); }
.graph { position: relative; touch-action: pan-y; cursor: crosshair; outline: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; border-radius: var(--ha-border-radius-lg, 12px); }
.graph:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color); }
.graph-svg { display: block; width: 100%; height: auto; overflow: visible; font-family: inherit; }
.graph-empty { padding: var(--ha-space-6, 24px) var(--ha-space-4, 16px); text-align: center; font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color); }
.night { fill: var(--primary-text-color); opacity: 0.045; }
.bar { fill: var(--blue-color, #2196f3); opacity: 0.45; }
.baseline { stroke: var(--divider-color, rgba(0, 0, 0, 0.12)); stroke-width: 1; }
.area { opacity: 0.22; }
.curve { fill: none; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.tl { font-size: 11px; font-weight: 500; fill: var(--primary-text-color); text-anchor: middle; font-variant-numeric: tabular-nums; }
.hl { font-size: 11px; fill: var(--secondary-text-color); text-anchor: middle; font-variant-numeric: tabular-nums; }
.hl.first { font-weight: 500; fill: var(--primary-text-color); }
.hl.sun { font-weight: 500; fill: var(--primary-text-color); }
.pl { font-size: 9.5px; font-weight: 500; fill: var(--blue-color, #2196f3); text-anchor: middle; }
.sunmark path { fill: none; stroke: var(--amber-color, #ffc107); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.nowdot { fill: var(--ha-card-background, var(--card-background-color, #fff)); stroke: var(--primary-text-color); stroke-width: 2; }
.cursor line { stroke: var(--primary-text-color); stroke-width: 1; opacity: 0.4; stroke-dasharray: 3 3; }
.cdot { fill: var(--ha-card-background, var(--card-background-color, #fff)); stroke-width: 3; }
.cpill rect { fill: var(--primary-text-color); }
.cpill text { fill: var(--ha-card-background, var(--card-background-color, #fff)); font-size: 11px; font-weight: 500; text-anchor: middle; font-variant-numeric: tabular-nums; }

/* Daily forecast strip */
.daily { display: flex; gap: var(--ha-space-1, 4px); padding: var(--ha-space-1, 4px) var(--ha-space-3, 12px) var(--ha-space-3, 12px); overflow-x: auto; scrollbar-width: none; }
.daily::-webkit-scrollbar { display: none; }
.day { position: relative; flex: 1 0 46px; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 8px 2px 10px; border-radius: var(--ha-border-radius-lg, 12px); outline: none; -webkit-tap-highlight-color: transparent; }
.day::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; background: var(--primary-color); opacity: 0; transition: opacity 180ms ease-in-out; pointer-events: none; }
.day:hover::before { opacity: 0.06; }
.day.sel::before { opacity: 0.12; }
.day:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color); }
.day > * { position: relative; }
.dn { font-size: var(--ha-font-size-s, 12px); font-weight: var(--ha-font-weight-medium, 500); color: var(--secondary-text-color); white-space: nowrap; }
.day.sel .dn { color: var(--primary-text-color); }
.dp { min-height: 12px; font-size: var(--ha-font-size-xs, 10px); font-weight: var(--ha-font-weight-medium, 500); line-height: 12px; color: var(--blue-color, #2196f3); }
.dh { font-size: var(--ha-font-size-m, 14px); font-weight: var(--ha-font-weight-medium, 500); font-variant-numeric: tabular-nums; }
.dl { font-size: var(--ha-font-size-s, 12px); color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
.track { position: relative; width: 6px; height: 52px; margin: 3px 0; border-radius: var(--ha-border-radius-pill, 9999px); }
.track::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; background: var(--disabled-color, #bdbdbd); opacity: 0.25; }
.fill { position: absolute; top: 0; right: 0; bottom: 0; left: 0; border-radius: inherit; }
.tdot { position: absolute; left: 50%; width: 10px; height: 10px; margin: 0 0 -5px -5px; box-sizing: border-box; border-radius: 50%; background: var(--primary-text-color); border: 2px solid var(--ha-card-background, var(--card-background-color, #fff)); }

/* Weather icon palette and CSS animations */
.wi { display: block; overflow: visible; }
.wi .plate { fill: var(--ha-card-background, var(--card-background-color, #fff)); }
.wi .cloud { color: var(--secondary-text-color); }
.wi .cloud .body { fill: currentColor; fill-opacity: 0.14; stroke: currentColor; stroke-width: 2.6; stroke-linejoin: round; }
.wi .cloud.back { opacity: 0.65; }
.wi .sun { color: var(--amber-color, #ffc107); }
.wi .sun .disc { fill: currentColor; fill-opacity: 0.3; stroke: currentColor; stroke-width: 2.6; }
.wi .sun .rays line { stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; }
.wi .moon { color: var(--blue-grey-color, #607d8b); }
.wi .moon .body { fill: currentColor; fill-opacity: 0.22; stroke: currentColor; stroke-width: 2.6; stroke-linejoin: round; }
.wi .spark { fill: var(--amber-color, #ffc107); }
.wi .drop { stroke: var(--blue-color, #2196f3); stroke-width: 2.6; stroke-linecap: round; }
.wi .flake { fill: var(--light-blue-color, #03a9f4); }
.wi .hailstone { fill: var(--cyan-color, #00bcd4); fill-opacity: 0.35; stroke: var(--cyan-color, #00bcd4); stroke-width: 1.6; }
.wi .bolt { fill: var(--amber-color, #ffc107); stroke: var(--amber-color, #ffc107); stroke-width: 1; stroke-linejoin: round; }
.wi .fogl line { stroke: var(--secondary-text-color); stroke-width: 2.6; stroke-linecap: round; }
.wi .wind path { fill: none; stroke: var(--teal-color, #009688); stroke-width: 2.6; stroke-linecap: round; }
.wi .warn path, .wi .warn line { fill: none; stroke: var(--error-color, #db4437); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.wi .warn circle { fill: var(--error-color, #db4437); }
.wi.anim .rays { transform-box: fill-box; transform-origin: center; animation: cw-spin 30s linear infinite; }
.wi.anim .drop { animation: cw-fall 1.4s ease-in infinite; }
.wi.anim .flake { animation: cw-snow 2.6s ease-in-out infinite; }
.wi.anim .hailstone { animation: cw-hail 1.2s ease-in infinite; }
.wi.anim .bolt { animation: cw-bolt 3.2s linear infinite; }
.wi.anim .spark { transform-box: fill-box; transform-origin: center; animation: cw-twinkle 3s ease-in-out infinite; }
.wi.anim .fogl line { animation: cw-drift 4s ease-in-out infinite alternate; }
.wi.anim .wind path { stroke-dasharray: 60 12; animation: cw-wind 3s linear infinite; }
@keyframes cw-spin { to { transform: rotate(360deg); } }
@keyframes cw-fall { 0% { transform: translate(0, -3px); opacity: 0; } 25% { opacity: 1; } 100% { transform: translate(-2px, 5px); opacity: 0; } }
@keyframes cw-snow { 0% { transform: translate(0, -3px); opacity: 0; } 30% { opacity: 1; } 100% { transform: translate(2px, 5px); opacity: 0; } }
@keyframes cw-hail { 0% { transform: translateY(-4px); opacity: 0; } 30% { opacity: 1; } 70% { transform: translateY(3px); } 85% { transform: translateY(1px); } 100% { transform: translateY(3px); opacity: 0; } }
@keyframes cw-bolt { 0%, 7%, 13%, 100% { opacity: 1; } 9% { opacity: 0.25; } 15% { opacity: 0.5; } }
@keyframes cw-twinkle { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(0.6); opacity: 0.5; } }
@keyframes cw-drift { from { transform: translateX(-2px); } to { transform: translateX(3px); } }
@keyframes cw-wind { from { stroke-dashoffset: 72; } to { stroke-dashoffset: 0; } }

/* Clock scale presets, overridable via --cw-clock-scale in themes or card-mod */
.wrap { --_cs: var(--cw-clock-scale, 1); }
.wrap[data-clock-size="small"] { --_cs: var(--cw-clock-scale, 0.78); }
.wrap[data-clock-size="large"] { --_cs: var(--cw-clock-scale, 1.28); }
.wrap[data-clock-size="xlarge"] { --_cs: var(--cw-clock-scale, 1.56); }

/* Clock and date block shared by card and kiosk layouts */
.clock { display: flex; flex-direction: column; min-width: 0; }
.ctime { display: flex; align-items: baseline; font-weight: 200; line-height: 0.95; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.cper { font-size: 0.26em; font-weight: var(--ha-font-weight-normal, 400); letter-spacing: 0; margin-left: 0.3em; }
.cday { font-weight: 200; line-height: 1.02; letter-spacing: -0.03em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.cdate { line-height: 1.3; opacity: 0.92; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Stacked editorial clock style */
.cstack {
  display: inline-grid; grid-template-columns: auto auto; align-items: start;
  font-weight: 700; line-height: 0.84; letter-spacing: -0.05em; font-variant-numeric: tabular-nums;
}
.cs-h { grid-column: 1; grid-row: 1; }
.cs-m { grid-column: 1; grid-row: 2; opacity: 0.78; }
.cs-p { grid-column: 2; grid-row: 1; font-size: 0.22em; font-weight: 500; letter-spacing: 0.06em; line-height: 1; margin: 0.14em 0 0 0.24em; opacity: 0.88; }

/* Frosted glass split-flap clock style */
.cflip { display: inline-flex; align-items: center; gap: 0.16em; font-weight: 500; line-height: 1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; perspective: 420px; }
.cf-tile {
  position: relative; display: inline-flex; align-items: center; justify-content: center;
  min-width: 1.56em; height: 1.44em; padding: 0 0.16em; box-sizing: border-box;
  border-radius: 0.16em; overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(0, 0, 0, 0.3);
  -webkit-backdrop-filter: blur(16px) saturate(1.3);
  backdrop-filter: blur(16px) saturate(1.3);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}
.cf-tile::before {
  content: ""; position: absolute; top: 0; right: 0; bottom: 50%; left: 0; pointer-events: none;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.02));
}
.cf-tile::after {
  content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; pointer-events: none;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.45) 50%, rgba(255, 255, 255, 0.14) 50%);
}
.cf-val { position: relative; z-index: 1; }
.cf-per {
  position: absolute; top: 0.32em; left: 0.38em; z-index: 2;
  font-size: 0.2em; font-weight: 600; letter-spacing: 0.04em; line-height: 1; opacity: 0.88;
}
.cf-tile.tick { animation: cw-flip 300ms cubic-bezier(0.22, 1, 0.36, 1); }
@keyframes cw-flip { 0% { transform: rotateX(-24deg); opacity: 0.85; } 100% { transform: rotateX(0); opacity: 1; } }

/* Translucent Swiss glass analog dial style */
.canalog {
  width: var(--_dial, 96px); height: var(--_dial, 96px); flex: none;
  border-radius: 50%; box-sizing: border-box;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(0, 0, 0, 0.24);
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}
.ad-svg { display: block; width: 100%; height: 100%; }
.ad-tick { stroke: currentColor; stroke-width: 2.8; stroke-linecap: round; opacity: 0.9; }
.ad-tick.top { stroke-width: 3.4; opacity: 1; }
.ad-dot { fill: currentColor; opacity: 0.62; }
.ad-hand { stroke: currentColor; stroke-linecap: round; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35)); }
.ad-hand.ah { stroke-width: 4.4; }
.ad-hand.am { stroke-width: 2.6; opacity: 0.96; }
.ad-hub { fill: currentColor; }
.ad-pin { fill: var(--amber-color, #ffc107); }

/* Card layout with clock enabled */
.wrap.has-clock:not(.kiosk) .scrim {
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.26), rgba(0, 0, 0, 0) 52%), radial-gradient(130% 100% at 0% 0%, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0) 62%);
}
.wrap.has-clock:not(.kiosk) .overlay {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto 1fr;
  column-gap: var(--ha-space-3, 12px); row-gap: var(--ha-space-1, 4px);
}
.wrap.has-clock:not(.kiosk) .top { grid-column: 1; grid-row: 1; }
.wrap.has-clock.scrubbing:not(.kiosk) .top { grid-column: 1 / -1; }
.wrap.has-clock:not(.kiosk) .clock { grid-column: 2; grid-row: 1; align-self: start; align-items: flex-end; text-align: right; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.34), 0 0 18px rgba(0, 0, 0, 0.26); }
.wrap.has-clock:not(.kiosk) .ctime {
  font-size: min(calc(32px * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.38));
  font-size: min(calc(clamp(24px, 7.5cqw, 36px) * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.38));
  font-weight: var(--ha-font-weight-light, 300); letter-spacing: -0.03em;
}
.wrap.has-clock:not(.kiosk) .cper { font-size: 0.38em; margin-left: 0.24em; opacity: 0.9; }
.wrap.has-clock:not(.kiosk) .cstack {
  justify-items: end;
  font-size: min(calc(24px * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.22));
  font-size: min(calc(clamp(19px, 6cqw, 25px) * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.22));
}
.wrap.has-clock:not(.kiosk) .cflip {
  font-size: min(calc(22px * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.27));
  font-size: min(calc(clamp(17px, 5.2cqw, 25px) * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.27));
}
.wrap.has-clock:not(.kiosk) .canalog { --_dial: min(calc(46px * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.44)); }
.wrap.has-clock:not(.kiosk) .cdate {
  font-size: clamp(11px, calc(12px * (0.7 + 0.3 * var(--_cs))), 16px);
  line-height: 1.25; margin-top: 3px; opacity: 0.9;
}
.wrap.has-clock:not(.kiosk)[data-clock-style="flip"] .cdate,
.wrap.has-clock:not(.kiosk)[data-clock-style="analog"] .cdate { margin-top: 5px; }
.wrap.has-clock:not(.kiosk) .main { grid-column: 1 / -1; grid-row: 2; align-self: start; margin-top: 2px; }
@container (min-width: 380px) {
  .wrap.has-clock:not(.kiosk):not(.scrubbing)[data-clock-style="stack"] .main,
  .wrap.has-clock:not(.kiosk):not(.scrubbing)[data-clock-style="analog"] .main { grid-column: 1; align-self: end; margin-top: 0; }
  .wrap.has-clock:not(.kiosk)[data-clock-style="stack"] .clock,
  .wrap.has-clock:not(.kiosk)[data-clock-style="analog"] .clock { grid-row: 1 / -1; align-self: end; }
  .wrap.has-clock:not(.kiosk)[data-clock-style="analog"] .clock { align-items: center; text-align: center; }
  .wrap.has-clock:not(.kiosk) .cstack {
    font-size: min(calc(clamp(30px, 8.8cqw, 42px) * var(--_cs)), calc((var(--cw-overlay-h, 140px) - 22px) * 0.52));
  }
  .wrap.has-clock:not(.kiosk) .canalog { --_dial: min(calc(76px * var(--_cs)), 24cqw, calc(var(--cw-overlay-h, 140px) - 24px)); }
}
@container (min-width: 520px) {
  .wrap.has-clock:not(.kiosk):not(.scrubbing) .main { grid-column: 1; align-self: end; margin-top: 0; }
  .wrap.has-clock:not(.kiosk) .clock { grid-row: 1 / -1; align-self: end; }
  .wrap.has-clock:not(.kiosk) .ctime {
    font-size: min(calc(clamp(32px, 7.5cqw, 46px) * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.62));
  }
  .wrap.has-clock:not(.kiosk) .cstack {
    font-size: min(calc(clamp(36px, 7.6cqw, 48px) * var(--_cs)), calc((var(--cw-overlay-h, 140px) - 24px) * 0.54));
  }
  .wrap.has-clock:not(.kiosk) .cflip {
    font-size: min(calc(clamp(24px, 5.8cqw, 36px) * var(--_cs)), calc(var(--cw-overlay-h, 140px) * 0.42));
  }
  .wrap.has-clock:not(.kiosk) .canalog { --_dial: min(calc(86px * var(--_cs)), 24cqw, calc(var(--cw-overlay-h, 140px) - 24px)); }
  .wrap.has-clock:not(.kiosk) .cdate {
    font-size: clamp(12px, calc(13px * (0.7 + 0.3 * var(--_cs))), 18px);
    margin-top: 4px;
  }
  .wrap.has-clock:not(.kiosk)[data-clock-style="flip"] .cdate,
  .wrap.has-clock:not(.kiosk)[data-clock-style="analog"] .cdate { margin-top: 6px; }
}

/* Wall panel layout (kiosk) */
/* Wrapper elements are transparent to layout in standard card mode. */
.deck, .panel { display: contents; }
.wrap.kiosk {
  --cw-pad: clamp(16px, 3.2vw, 44px);
  position: relative; height: 100%;
  min-height: var(--cw-kiosk-height, calc(100vh - var(--header-height, 56px)));
}
.kiosk .hero { position: absolute; top: 0; right: 0; bottom: 0; left: 0; height: auto; }
.kiosk .scrim { background: linear-gradient(to bottom, rgba(0, 0, 0, 0.26), rgba(0, 0, 0, 0) 45%), radial-gradient(110% 80% at 0% 0%, rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0) 60%); }
.kiosk .overlay {
  padding: var(--cw-pad) var(--cw-pad) calc(var(--cw-ground) + var(--cw-pad) * 0.6);
  display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto 1fr; column-gap: var(--cw-pad);
}
.kiosk .top { grid-column: 1 / -1; }
.kiosk .place { font-size: clamp(16px, 1.9vw, 26px); font-size: clamp(16px, 1.9cqw, 26px); }
.kiosk .when { font-size: clamp(12px, 1.3vw, 18px); font-size: clamp(12px, 1.3cqw, 18px); line-height: 1.4; }
.kiosk .now-btn { height: 40px; padding: 0 16px 0 12px; font-size: var(--ha-font-size-m, 14px); }
.kiosk .now-btn .mi { width: 20px; height: 20px; }
.kiosk .clock { grid-column: 1; align-self: end; align-items: flex-start; }
.kiosk .ctime {
  font-size: min(clamp(calc(52px * var(--_cs)), calc(12vw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.58));
  font-size: min(clamp(calc(52px * var(--_cs)), calc(12cqw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.58));
}
.kiosk .cday {
  font-size: min(clamp(44px, 7.2vw, 112px), calc(var(--cw-sky-free, 420px) * 0.44));
  font-size: min(clamp(44px, 7.2cqw, 112px), calc(var(--cw-sky-free, 420px) * 0.44));
}
.kiosk .cstack {
  font-size: min(clamp(calc(38px * var(--_cs)), calc(8.4vw * var(--_cs)), calc(122px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.34));
  font-size: min(clamp(calc(38px * var(--_cs)), calc(8.4cqw * var(--_cs)), calc(122px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.34));
}
.kiosk .cflip {
  font-size: min(clamp(calc(38px * var(--_cs)), calc(8.8vw * var(--_cs)), calc(128px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.38));
  font-size: min(clamp(calc(38px * var(--_cs)), calc(8.8cqw * var(--_cs)), calc(128px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.38));
}
.kiosk .canalog {
  --_dial: min(clamp(calc(84px * var(--_cs)), calc(15vw * var(--_cs)), calc(200px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.68));
}
.kiosk .cdate {
  font-size: clamp(15px, calc(2.3vw * (0.65 + 0.35 * var(--_cs))), calc(32px * (0.65 + 0.35 * var(--_cs))));
  font-size: clamp(15px, calc(2.3cqw * (0.65 + 0.35 * var(--_cs))), calc(32px * (0.65 + 0.35 * var(--_cs))));
  margin-top: 0.35em;
}
.kiosk[data-clock-style="flip"] .cdate,
.kiosk[data-clock-style="analog"] .cdate { margin-top: 0.55em; }
.kiosk .main { grid-column: 2; align-self: end; justify-content: flex-end; gap: clamp(12px, 1.6vw, 24px); gap: clamp(12px, 1.6cqw, 24px); }
.kiosk .temp { font-size: clamp(64px, 9.5vw, 144px); font-size: clamp(64px, 9.5cqw, 144px); }
.kiosk .cond { font-size: clamp(18px, 2.4vw, 34px); font-size: clamp(18px, 2.4cqw, 34px); }
.kiosk .hilo { font-size: clamp(13px, 1.5vw, 20px); font-size: clamp(13px, 1.5cqw, 20px); line-height: 1.4; }
.kiosk .deck { position: absolute; left: var(--cw-pad); right: var(--cw-pad); bottom: var(--cw-pad); z-index: 2; display: flex; flex-direction: column; gap: 12px; }
.kiosk .metrics { margin: 0; height: auto; padding: 0; }
.kiosk .chip { height: 44px; padding: 0 16px 0 12px; }
.kiosk .chip .mi { width: 20px; height: 20px; }
.kiosk .cl { font-size: var(--ha-font-size-s, 12px); line-height: 12px; }
.kiosk .cv { font-size: var(--ha-font-size-m, 14px); }
/* Translucent forecast deck inheriting the active Home Assistant card surface color. */
.kiosk .panel {
  display: block; overflow: hidden; padding: var(--ha-space-2, 8px) var(--ha-space-2, 8px) 0;
  border-radius: var(--ha-border-radius-3xl, 24px);
  background: var(--ha-card-background, var(--card-background-color, #fff));
  background: color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #fff)) 86%, transparent);
  -webkit-backdrop-filter: blur(24px) saturate(1.3);
  backdrop-filter: blur(24px) saturate(1.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
}
@container (max-width: 640px) {
  .kiosk:not(.tall) .overlay { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; }
  .kiosk:not(.tall) .main { grid-column: 1; justify-content: flex-start; margin-top: var(--ha-space-3, 12px); }
  .kiosk:not(.tall) .ctime { font-size: min(clamp(calc(52px * var(--_cs)), calc(12cqw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.45)); }
  .kiosk:not(.tall) .cstack { font-size: min(clamp(calc(36px * var(--_cs)), calc(10cqw * var(--_cs)), calc(96px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.24)); }
  .kiosk:not(.tall) .cflip { font-size: min(clamp(calc(34px * var(--_cs)), calc(10cqw * var(--_cs)), calc(96px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.28)); }
  .kiosk:not(.tall) .canalog { --_dial: min(clamp(calc(76px * var(--_cs)), calc(22cqw * var(--_cs)), calc(150px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.42)); }
}
@container (max-width: 780px) {
  .kiosk:not(.tall)[data-clock-size="large"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .overlay { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; }
  .kiosk:not(.tall)[data-clock-size="large"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .main { grid-column: 1; justify-content: flex-start; margin-top: var(--ha-space-3, 12px); }
  .kiosk:not(.tall)[data-clock-size="large"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .ctime { font-size: min(clamp(calc(52px * var(--_cs)), calc(12cqw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.45)); }
  .kiosk:not(.tall)[data-clock-size="large"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .cflip { font-size: min(clamp(calc(36px * var(--_cs)), calc(8.8cqw * var(--_cs)), calc(116px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.28)); }
}
@container (max-width: 980px) {
  .kiosk:not(.tall)[data-clock-size="xlarge"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .overlay { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto 1fr auto; }
  .kiosk:not(.tall)[data-clock-size="xlarge"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .main { grid-column: 1; justify-content: flex-start; margin-top: var(--ha-space-3, 12px); }
  .kiosk:not(.tall)[data-clock-size="xlarge"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .ctime { font-size: min(clamp(calc(52px * var(--_cs)), calc(12cqw * var(--_cs)), calc(180px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.45)); }
  .kiosk:not(.tall)[data-clock-size="xlarge"]:not([data-clock-style="stack"]):not([data-clock-style="analog"]) .cflip { font-size: min(clamp(calc(36px * var(--_cs)), calc(8.8cqw * var(--_cs)), calc(116px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.28)); }
}
/* Portrait wall panels stack the clock at the top and anchor weather details near the horizon. */
.kiosk.tall .overlay { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto 1fr auto; }
.kiosk.tall .clock { grid-column: 1; grid-row: 2; align-self: start; margin-top: clamp(16px, 5vw, 56px); margin-top: clamp(16px, 5cqw, 56px); }
.kiosk.tall .ctime {
  font-size: min(calc(clamp(60px, 22vw, 210px) * (0.4 + 0.6 * var(--_cs))), 29vw, calc(var(--cw-sky-free, 420px) * 0.46));
  font-size: min(calc(clamp(60px, 22cqw, 210px) * (0.4 + 0.6 * var(--_cs))), 29cqw, calc(var(--cw-sky-free, 420px) * 0.46));
}
.kiosk.tall .cday {
  font-size: min(clamp(40px, 13vw, 116px), calc(var(--cw-sky-free, 420px) * 0.38));
  font-size: min(clamp(40px, 13cqw, 116px), calc(var(--cw-sky-free, 420px) * 0.38));
}
.kiosk.tall .cstack {
  font-size: min(calc(clamp(48px, 18vw, 160px) * (0.5 + 0.5 * var(--_cs))), 28vw, calc(var(--cw-sky-free, 420px) * 0.32));
  font-size: min(calc(clamp(48px, 18cqw, 160px) * (0.5 + 0.5 * var(--_cs))), 28cqw, calc(var(--cw-sky-free, 420px) * 0.32));
}
.kiosk.tall .cflip {
  font-size: min(calc(clamp(44px, 16vw, 148px) * (0.45 + 0.55 * var(--_cs))), 23vw, calc(var(--cw-sky-free, 420px) * 0.34));
  font-size: min(calc(clamp(44px, 16cqw, 148px) * (0.45 + 0.55 * var(--_cs))), 23cqw, calc(var(--cw-sky-free, 420px) * 0.34));
}
.kiosk.tall .canalog {
  --_dial: min(calc(clamp(108px, 34vw, 240px) * (0.55 + 0.45 * var(--_cs))), 52vw, calc(var(--cw-sky-free, 420px) * 0.52));
}
.kiosk.tall .cper { font-size: 0.24em; margin-left: 0.25em; }
.kiosk.tall .cdate {
  font-size: clamp(15px, calc(4vw * (0.65 + 0.35 * var(--_cs))), calc(34px * (0.65 + 0.35 * var(--_cs))));
  font-size: clamp(15px, calc(4cqw * (0.65 + 0.35 * var(--_cs))), calc(34px * (0.65 + 0.35 * var(--_cs))));
}
.kiosk.tall .main { grid-column: 1; grid-row: 4; justify-content: flex-start; margin-top: 0; }
.kiosk.tall .temp { font-size: clamp(56px, 13vw, 132px); font-size: clamp(56px, 13cqw, 132px); }
.kiosk.tall .cond { font-size: clamp(18px, 3.8vw, 32px); font-size: clamp(18px, 3.8cqw, 32px); }
.kiosk.tall .hilo { font-size: clamp(13px, 2.4vw, 20px); font-size: clamp(13px, 2.4cqw, 20px); }
/* Upgrade kiosk custom properties from vw to cqw where container query units are supported (Chrome 105+). */
@supports (width: 1cqw) {
  .wrap.kiosk { --cw-pad: clamp(16px, 3.2cqw, 44px); }
  .kiosk .canalog {
    --_dial: min(clamp(calc(84px * var(--_cs)), calc(15cqw * var(--_cs)), calc(200px * var(--_cs))), calc(var(--cw-sky-free, 420px) * 0.68));
  }
  .kiosk.tall .canalog {
    --_dial: min(calc(clamp(108px, 34cqw, 240px) * (0.55 + 0.45 * var(--_cs))), 52cqw, calc(var(--cw-sky-free, 420px) * 0.52));
  }
}
/* Wide wall panels place hourly and daily sections side by side to preserve vertical sky area. */
.kiosk.split .panel { display: flex; align-items: center; }
.kiosk.split .hourly { flex: 1.4 1 0; min-width: 0; }
.kiosk.split .day { flex-basis: 48px; }
.kiosk.split .daily { flex: 1 1 0; min-width: 0; align-self: stretch; align-items: center; border-left: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12)); }
/* Hide the daily strip when vertical space is too constrained for both forecast rows. */
.kiosk.compact .daily { display: none !important; }

/* Alert banner and responsive container overrides */
.alert { position: relative; margin: var(--ha-space-4, 16px); padding: var(--ha-space-3, 12px); border-radius: var(--ha-border-radius-lg, 12px); overflow: hidden; --alert-color: var(--warning-color, #ffa600); }
.alert::before { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: var(--alert-color); opacity: 0.12; }
.alert span { position: relative; }
.wrap.missing .hero, .wrap.missing .metrics, .wrap.missing .hourly, .wrap.missing .daily { display: none !important; }

@container (max-width: 420px) {
  .metrics { gap: 6px; padding: 0 var(--ha-space-3, 12px); }
  .chip { gap: 6px; padding: 0 10px 0 8px; }
  /* Visually hidden on narrow cards while remaining accessible to screen readers. */
  .chip .cl { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
}
@container (max-width: 340px) {
  .temp { font-size: 52px; }
  .overlay { padding-left: var(--ha-space-3, 12px); padding-right: var(--ha-space-3, 12px); }
  .cond { font-size: var(--ha-font-size-m, 14px); }
}
@container (min-width: 560px) {
  .temp { font-size: 76px; }
  .cond { font-size: var(--ha-font-size-xl, 20px); }
  .day { flex-basis: 56px; }
  .track { height: 60px; }
}
@media (prefers-reduced-motion: reduce) {
  .wi.anim *, .cf-tile.tick { animation: none !important; }
  .arrow { transition: none; }
}
`;

function analogDialSvg() {
  const ticks = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    const s = Math.sin(a);
    const c = -Math.cos(a);
    if (i % 3 === 0) {
      const r1 = i === 0 ? 41.5 : 43;
      const r2 = 52;
      ticks.push(
        `<line class="ad-tick${i === 0 ? " top" : ""}" x1="${(60 + r1 * s).toFixed(2)}" y1="${(60 + r1 * c).toFixed(2)}" x2="${(60 + r2 * s).toFixed(2)}" y2="${(60 + r2 * c).toFixed(2)}"/>`
      );
    } else {
      const r = 47.5;
      ticks.push(`<circle class="ad-dot" cx="${(60 + r * s).toFixed(2)}" cy="${(60 + r * c).toFixed(2)}" r="1.7"/>`);
    }
  }
  return `<svg class="ad-svg" viewBox="0 0 120 120" aria-hidden="true">${ticks.join("")}<line class="ad-hand ah" x1="60" y1="67" x2="60" y2="28"/><line class="ad-hand am" x1="60" y1="70" x2="60" y2="15"/><circle class="ad-hub" cx="60" cy="60" r="3.6"/><circle class="ad-pin" cx="60" cy="60" r="1.7"/></svg>`;
}

const TEMPLATE = `
<ha-card>
  <div class="wrap">
    <div class="hero canvas-off" role="button" tabindex="0">
      <canvas aria-hidden="true"></canvas>
      <div class="scrim"></div>
      <div class="overlay">
        <div class="top">
          <div class="titles"><div class="place"></div><div class="when"></div></div>
          <button class="now-btn" type="button" hidden>${'<svg class="mi" viewBox="0 0 24 24" aria-hidden="true">' + METRIC_ICONS.now + "</svg>"}<span class="now-label"></span></button>
        </div>
        <div class="clock" hidden>
          <div class="ctime"><span class="cnum"></span><span class="cper"></span></div>
          <div class="cstack" hidden><span class="cs-h"></span><span class="cs-m"></span><span class="cs-p"></span></div>
          <div class="cflip" hidden><span class="cf-tile cf-h"><span class="cf-val"></span><span class="cf-per"></span></span><span class="cf-tile cf-m"><span class="cf-val"></span></span></div>
          <div class="canalog" hidden>${analogDialSvg()}</div>
          <div class="cday" hidden></div>
          <div class="cdate"></div>
        </div>
        <div class="main">
          <div class="temp"><span class="tv"></span><span class="deg">°</span></div>
          <div class="desc"><div class="cond"></div><div class="hilo"></div></div>
        </div>
      </div>
    </div>
    <div class="deck">
      <div class="metrics"></div>
      <div class="panel">
        <div class="hourly">
          <div class="graph" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100"></div>
          <div class="graph-empty" hidden></div>
        </div>
        <div class="daily" role="group"></div>
      </div>
    </div>
    <div class="alert" hidden><span></span></div>
  </div>
</ha-card>
`;

const SCENERY = { none: 0, mountains: 1, hills: 2 };
const IDLE_RESET_MS = 45000;

// Shared LRU pool of cards currently holding a live WebGL context. Keeps total active
// contexts safely below mobile browser limits (8 on Chrome Android, 16 on desktop).
const ACTIVE_GL = new Set();

function maxGlContexts() {
  const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
  const coarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || coarse;
  if (!mobile) return 12;
  const minDim = typeof screen !== "undefined" ? Math.min(screen.width || 0, screen.height || 0) : 0;
  return minDim >= 700 ? 6 : 4;
}

function normalizeForecast(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((f) => ({
      t: Date.parse(f.datetime),
      temp: num(f.temperature),
      low: num(f.templow),
      cond: f.condition,
      precip: num(f.precipitation),
      prob: num(f.precipitation_probability),
      wind: num(f.wind_speed),
      gust: num(f.wind_gust_speed),
      bearing: bearingDeg(f.wind_bearing),
      humidity: num(f.humidity),
      uv: num(f.uv_index),
      cloud: num(f.cloud_coverage),
      apparent: num(f.apparent_temperature),
      dew: num(f.dew_point),
      pressure: num(f.pressure),
      isDay: f.is_daytime,
    }))
    .filter((f) => Number.isFinite(f.t))
    .sort((a, b) => a.t - b.t);
}

const CONDITION_RANK = ["sunny", "clear-night", "windy", "partlycloudy", "windy-variant", "cloudy", "fog", "rainy", "snowy-rainy", "snowy", "pouring", "hail", "lightning", "lightning-rainy", "exceptional"];

class CieloWeatherCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement(EDITOR_TYPE);
  }

  static getStubConfig(hass) {
    const id = Object.keys(hass?.states || {}).find((e) => e.startsWith("weather."));
    return { entity: id || "" };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = Math.random().toString(36).slice(2, 8);
    this._forecast = { hourly: null, daily: null, twice_daily: null };
    this._dataVersion = 0;
    this._unsubs = [];
    this._subToken = 0;
    this._subKey = null;
    this._sel = null;
    this._hover = null;
    this._dayKey = null;
    this._time = Math.random() * 500;
    this._wind = [Math.random() * 200, Math.random() * 200];
    this._par = [0, 0];
    this._parTarget = [0, 0];
    this._flash = { v: 0, t: 99, az: 0, bolt: 0, seed: 0, next: 2.5, hasBolt: false };
    this._view = { w: 0, h: 0, hfov: 2, hMin: -0.4, hMax: 0.7, front: -0.1 };
    this._ground = 52;
    this._perf = { ema: 0, slowFor: 0 };
    this._onVisibility = () => this._startLoop();
    this._tick = this._tick.bind(this);
  }

  // Home Assistant Lovelace card API

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid card configuration.");
    if (config.entity && !String(config.entity).startsWith("weather.")) {
      throw new Error("Cielo Weather Card requires an entity in the weather domain.");
    }
    const prevEntity = this._config?.entity;
    if (this._config && this._config.quality !== config.quality) this._cinemaOff = false;
    const merged = { ...DEFAULTS, ...config };
    merged.show_clock = config.show_clock !== undefined ? Boolean(config.show_clock) : merged.layout === "kiosk";
    merged.clock_style = CLOCK_STYLES.includes(merged.clock_style) ? merged.clock_style : DEFAULTS.clock_style;
    merged.clock_size = CLOCK_SIZES.includes(merged.clock_size) ? merged.clock_size : DEFAULTS.clock_size;
    if (!Array.isArray(merged.metrics)) merged.metrics = DEFAULTS.metrics.slice();
    this._config = merged;
    this._build();
    if (prevEntity !== this._config.entity) {
      this._sel = this._hover = this._dayKey = null;
      this._forecast = { hourly: null, daily: null, twice_daily: null };
      this._dataVersion++;
      this._subKey = null;
    }
    if (this._hass) {
      this._maybeSubscribe();
      this._updateAll();
    }
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    this._maybeSubscribe(old);
    if (!old || this._changed(old, hass)) this._updateAll();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    const c = this._config || DEFAULTS;
    if (c.layout === "kiosk") return 12;
    return Math.round((Number(c.sky_height) || 220) / 50) + (c.show_hourly ? 3 : 0) + (c.show_daily ? 3 : 0);
  }

  getGridOptions() {
    if (this._config?.layout === "kiosk") return { columns: "full", min_columns: 12 };
    return { columns: 12, min_columns: 6 };
  }

  connectedCallback() {
    this._connected = true;
    clearTimeout(this._disposeTimer);
    if (!this._els) return;
    this._attach();
  }

  disconnectedCallback() {
    this._connected = false;
    this._detach();
  }

  // Element lifecycle and observers

  _attach() {
    if (!this._ro) {
      this._ro = new ResizeObserver(() => {
        this._layout();
        for (const el of this._scrollers || []) this._edges(el);
        this._renderGraph();
        this._updateCursor(this._lastFocus);
        this._requestStill();
      });
    }
    this._ro.observe(this._els.card);
    this._ro.observe(this._els.deck);
    if ("IntersectionObserver" in window) {
      this._visible = null;
      if (!this._io) {
        this._io = new IntersectionObserver(
          (entries) => {
            this._onIntersect(entries[entries.length - 1].isIntersecting);
          },
          { rootMargin: "40px 0px" }
        );
      }
      this._io.observe(this._els.hero);
      const r = this._els.hero.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.bottom >= -40 && r.top <= (window.innerHeight || 900) + 40) {
        this._onIntersect(true);
      }
    } else {
      this._visible = true;
      this._ensureRenderer();
    }
    document.addEventListener("visibilitychange", this._onVisibility);
    this._scheduleMinute();
    if (this._hass) {
      this._maybeSubscribe();
      this._updateAll();
    }
    this._layout();
    this._startLoop();
  }

  _onIntersect(vis) {
    if (this._visible === vis) return;
    this._visible = vis;
    if (vis) {
      clearTimeout(this._releaseTimer);
      if (this._renderer) {
        ACTIVE_GL.delete(this);
        ACTIVE_GL.add(this);
      } else {
        this._ensureRenderer();
      }
      this._requestStill();
      this._startLoop();
    } else {
      cancelAnimationFrame(this._raf);
      this._raf = 0;
      clearTimeout(this._releaseTimer);
      // Release off-screen WebGL contexts promptly so scrolling pages never hit mobile caps.
      const delay = ACTIVE_GL.size >= Math.max(2, maxGlContexts() - 1) ? 200 : 1800;
      this._releaseTimer = setTimeout(() => {
        if (this._visible || !this._renderer) return;
        this._releaseRenderer();
      }, delay);
    }
  }

  // Align periodic refreshes to the minute boundary so the clock and "now"
  // marker advance immediately with the system clock.
  _scheduleMinute() {
    clearTimeout(this._minuteTimer);
    this._minuteTimer = setTimeout(() => {
      this._updateAll();
      this._scheduleMinute();
    }, 60050 - (Date.now() % 60000));
  }
  _detach() {
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    clearTimeout(this._minuteTimer);
    clearTimeout(this._idleTimer);
    clearTimeout(this._releaseTimer);
    clearTimeout(this._recoverTimer);
    this._ro?.disconnect();
    this._io?.disconnect();
    document.removeEventListener("visibilitychange", this._onVisibility);
    this._unsubscribe();
    // Defer WebGL context teardown so transient DOM reparenting during dashboard
    // layout updates does not trigger expensive shader recompilation.
    clearTimeout(this._disposeTimer);
    this._disposeTimer = setTimeout(() => {
      if (this._connected) return;
      this._releaseRenderer();
    }, 4000);
  }

  _build() {
    if (!this._els) {
      this.shadowRoot.innerHTML = `<style>${STYLES}</style>${TEMPLATE}`;
      const $ = (s) => this.shadowRoot.querySelector(s);
      this._els = {
        card: $("ha-card"),
        wrap: $(".wrap"),
        hero: $(".hero"),
        canvas: $("canvas"),
        place: $(".place"),
        when: $(".when"),
        nowBtn: $(".now-btn"),
        nowLabel: $(".now-label"),
        temp: $(".tv"),
        cond: $(".cond"),
        hilo: $(".hilo"),
        metrics: $(".metrics"),
        deck: $(".deck"),
        panel: $(".panel"),
        clock: $(".clock"),
        ctime: $(".ctime"),
        cnum: $(".cnum"),
        cper: $(".cper"),
        cstack: $(".cstack"),
        csH: $(".cs-h"),
        csM: $(".cs-m"),
        csP: $(".cs-p"),
        cflip: $(".cflip"),
        cfTileH: $(".cf-h"),
        cfTileM: $(".cf-m"),
        cfH: $(".cf-h .cf-val"),
        cfM: $(".cf-m .cf-val"),
        cfP: $(".cf-per"),
        canalog: $(".canalog"),
        ah: $(".ah"),
        am: $(".am"),
        cday: $(".cday"),
        cdate: $(".cdate"),
        hourly: $(".hourly"),
        graph: $(".graph"),
        graphEmpty: $(".graph-empty"),
        daily: $(".daily"),
        alert: $(".alert"),
      };
      this._bindEvents();
      if (this._connected) this._attach();
    }
    const c = this._config;
    this._kiosk = c.layout === "kiosk";
    this._showClock = c.show_clock;
    this.toggleAttribute("kiosk", this._kiosk);
    this._els.wrap.classList.toggle("kiosk", this._kiosk);
    this._els.wrap.classList.toggle("has-clock", this._showClock);
    if (this._els.wrap.dataset.clockStyle !== c.clock_style) this._flipH = this._flipM = null;
    this._els.wrap.dataset.clockStyle = c.clock_style;
    this._els.wrap.dataset.clockSize = c.clock_size;
    this._els.clock.hidden = !this._showClock;
    this._els.ctime.hidden = c.clock_style !== "minimal";
    this._els.cstack.hidden = c.clock_style !== "stack";
    this._els.cflip.hidden = c.clock_style !== "flip";
    this._els.canalog.hidden = c.clock_style !== "analog";
    this._els.panel.hidden = this._kiosk && !c.show_hourly && !c.show_daily;
    this._ground = c.show_metrics ? 52 : 12;
    const height = clamp(Number(c.sky_height) || DEFAULTS.sky_height, 120, 600);
    const overlayH = Math.max(40, height - 16 - (this._ground + 12));
    this._els.card.style.setProperty("--cw-sky-height", `${height}px`);
    this._els.card.style.setProperty("--cw-ground", `${this._ground}px`);
    this._els.card.style.setProperty("--cw-overlay-h", `${overlayH}px`);
    this._kioskGround = null;
    this._kioskSkyFree = null;
    this._els.metrics.hidden = !c.show_metrics;
    this._els.hourly.hidden = !c.show_hourly;
    this._els.daily.hidden = !c.show_daily;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    this._still = c.animations === false || reduce || this._perfStill === true;
    if (this._renderer && this._qualityName() === "cinema" && !this._renderer.gl2 && !this._renderer.software) {
      // Canvas elements cannot switch from WebGL 1 to WebGL 2 in place; replace the canvas to upgrade.
      this._releaseRenderer();
      if (this._connected && this._visible === true) this._ensureRenderer();
    } else if (this._renderer) {
      this._renderer.setQuality(this._qualityName());
      if (this._renderer.failed) this._noGL();
    }
    this._graphKey = null;
    this._metricsHtml = null;
    this._dailyHtml = null;
    this._layout();
    this._startLoop();
  }

  _bindEvents() {
    const e = this._els;
    const moreInfo = () => {
      const id = this._config?.entity;
      if (id) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true }));
    };
    e.hero.addEventListener("click", (ev) => {
      if (ev.target.closest(".now-btn")) return;
      moreInfo();
    });
    e.hero.addEventListener("keydown", (ev) => {
      if (ev.target !== e.hero) return;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        moreInfo();
      }
    });
    e.hero.addEventListener("pointermove", (ev) => {
      if (ev.pointerType !== "mouse" || this._config?.parallax === false) return;
      const r = e.hero.getBoundingClientRect();
      this._parTarget = [((ev.clientX - r.left) / r.width) * 2 - 1, -(((ev.clientY - r.top) / r.height) * 2 - 1)];
    });
    e.hero.addEventListener("pointerleave", () => {
      this._parTarget = [0, 0];
    });
    e.nowBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this._resetFocus();
    });
    e.metrics.addEventListener("click", moreInfo);

    const g = e.graph;
    g.addEventListener("pointerdown", (ev) => {
      if (!this._graph || ev.button > 0) return;
      this._dragging = ev.pointerId;
      try {
        g.setPointerCapture(ev.pointerId);
      } catch (err) {
        /* Pointer capture is optional on synthetic events. */
      }
      this._scrub(ev, true);
    });
    g.addEventListener("pointermove", (ev) => {
      if (!this._graph) return;
      if (this._dragging === ev.pointerId) this._scrub(ev, true);
      else if (ev.pointerType === "mouse") this._scrub(ev, false);
    });
    const end = (ev) => {
      if (this._dragging === ev.pointerId) this._dragging = null;
    };
    g.addEventListener("pointerup", end);
    g.addEventListener("pointercancel", end);
    g.addEventListener("pointerleave", (ev) => {
      if (ev.pointerType === "mouse" && this._dragging == null && this._hover) {
        this._hover = null;
        this._updateFocus();
      }
    });
    g.addEventListener("keydown", (ev) => this._onGraphKey(ev));

    e.daily.addEventListener("click", (ev) => {
      const b = ev.target.closest(".day");
      if (b) this._selectDay(b.dataset.key);
    });
    this._scrollers = [e.metrics, e.daily];
    for (const el of this._scrollers) this._bindScroller(el);
  }

  // Enable wheel and mouse-drag horizontal scrolling on overflow strips while
  // suppressing click propagation immediately after a drag gesture.
  _bindScroller(el) {
    el.addEventListener("scroll", () => this._edges(el), { passive: true });
    el.addEventListener(
      "wheel",
      (ev) => {
        if (Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
        const before = el.scrollLeft;
        el.scrollLeft += ev.deltaY * (ev.deltaMode === 1 ? 16 : 1);
        if (el.scrollLeft !== before) ev.preventDefault();
      },
      { passive: false }
    );
    let drag = null;
    let dragEnd = 0;
    el.addEventListener(
      "click",
      (ev) => {
        if (performance.now() - dragEnd < 250) ev.stopPropagation();
      },
      { capture: true }
    );
    el.addEventListener("pointerdown", (ev) => {
      if (ev.pointerType !== "mouse" || ev.button !== 0 || el.scrollWidth <= el.clientWidth) return;
      drag = { id: ev.pointerId, x: ev.clientX, left: el.scrollLeft, moved: false };
    });
    el.addEventListener("pointermove", (ev) => {
      if (!drag || ev.pointerId !== drag.id) return;
      const dx = ev.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      if (!drag.moved) {
        drag.moved = true;
        el.setPointerCapture(ev.pointerId);
        el.classList.add("dragging");
      }
      el.scrollLeft = drag.left - dx;
    });
    const end = (ev) => {
      if (!drag || ev.pointerId !== drag.id) return;
      if (drag.moved) {
        el.classList.remove("dragging");
        dragEnd = performance.now();
      }
      drag = null;
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }

  _edges(el) {
    const max = el.scrollWidth - el.clientWidth;
    el.classList.toggle("more-l", max > 1 && el.scrollLeft > 1);
    el.classList.toggle("more-r", max > 1 && el.scrollLeft < max - 1);
  }

  // Forecast WebSocket subscriptions

  _maybeSubscribe(old) {
    const hass = this._hass;
    const id = this._config?.entity;
    if (!hass || !id || !this._connected) return;
    const so = hass.states[id];
    if (!so) return;
    const key = `${id}|${so.attributes.supported_features}`;
    if (key !== this._subKey || (old && old.connection !== hass.connection)) this._subscribe(so, key);
  }

  _subscribe(so, key) {
    this._unsubscribe();
    this._subKey = key;
    const hass = this._hass;
    if (!hass.connection?.subscribeMessage) return;
    const feat = Number(so.attributes.supported_features) || 0;
    const types = [];
    if (feat & 2) types.push("hourly");
    if (feat & 1) types.push("daily");
    // Subscribe to twice_daily when hourly or daily is missing so integrations like ARPAV/NWS
    // can populate the forecast curve and/or daily strip.
    if ((feat & 4) && (!(feat & 2) || !(feat & 1))) types.push("twice_daily");
    const token = ++this._subToken;
    for (const type of types) {
      hass.connection
        .subscribeMessage(
          (msg) => {
            if (token !== this._subToken) return;
            this._forecast[type] = normalizeForecast(msg?.forecast);
            this._dataVersion++;
            this._updateAll();
          },
          { type: "weather/subscribe_forecast", forecast_type: type, entity_id: so.entity_id }
        )
        .then((unsub) => {
          if (token !== this._subToken) Promise.resolve(unsub()).catch(() => {});
          else this._unsubs.push(unsub);
        })
        .catch((err) => console.warn(`Cielo Weather Card: unable to subscribe to ${type} forecast for ${so.entity_id}`, err?.message || err));
    }
  }

  _unsubscribe() {
    this._subToken++;
    this._subKey = null;
    for (const u of this._unsubs) {
      try {
        Promise.resolve(u()).catch(() => {});
      } catch (err) {
        /* Subscription already closed. */
      }
    }
    this._unsubs = [];
  }

  _changed(old, hass) {
    const id = this._config.entity;
    return (
      old.states[id] !== hass.states[id] ||
      old.locale !== hass.locale ||
      old.language !== hass.language ||
      old.themes !== hass.themes ||
      old.config !== hass.config
    );
  }

  // Data normalization and view model

  _buildModel() {
    const hass = this._hass;
    const c = this._config;
    const so = hass.states[c.entity];
    if (!so) return null;
    const a = so.attributes;
    const us = hass.config?.unit_system || {};
    const units = {
      temp: a.temperature_unit || us.temperature || "°C",
      wind: a.wind_speed_unit || us.wind_speed || "km/h",
      pressure: a.pressure_unit || us.pressure || "hPa",
      visibility: a.visibility_unit || us.length || "km",
      precip: a.precipitation_unit || us.accumulated_precipitation || "mm",
    };
    const now = Date.now();
    const lat = num(hass.config?.latitude) ?? 45;
    const lon = num(hass.config?.longitude) ?? 9;

    let hourly = this._forecast.hourly;
    let daily = this._forecast.daily;
    const twice = this._forecast.twice_daily;
    if (!hourly && !daily && !twice && Array.isArray(a.forecast) && a.forecast.length) {
      const legacy = normalizeForecast(a.forecast);
      const gap = legacy.length > 1 ? legacy[1].t - legacy[0].t : 86400000;
      if (gap < 3 * 3600000) hourly = legacy;
      else daily = legacy;
    }
    hourly = (hourly || []).filter((h) => h.t > now - 3600000);
    for (const h of hourly) {
      const p = dateParts(h.t, hass);
      h.key = p.key;
      h.hour = p.hour;
    }
    const hoursByDay = new Map();
    for (const h of hourly) {
      if (!hoursByDay.has(h.key)) hoursByDay.set(h.key, []);
      hoursByDay.get(h.key).push(h);
    }
    const todayKey = dateParts(now, hass).key;
    const tomorrowKey = dateParts(now + 86400000, hass).key;

    let days = [];
    if (daily && daily.length) {
      days = daily.map((d) => ({ ...d, key: dateParts(d.t, hass).key, high: d.temp }));
    } else if (twice && twice.length) {
      const byKey = new Map();
      for (const e of twice) {
        const key = dateParts(e.t, hass).key;
        if (!byKey.has(key)) byKey.set(key, { key, t: e.t, entries: [] });
        byKey.get(key).entries.push(e);
      }
      days = [...byKey.values()].map((d) => this._mergeDay(d.key, d.t, d.entries));
    } else if (hourly.length) {
      days = [...hoursByDay.entries()].map(([key, hrs]) => this._mergeDay(key, hrs[0].t, hrs));
    }
    const seen = new Set();
    days = days.filter((d) => d.key >= todayKey && !seen.has(d.key) && seen.add(d.key));
    for (const d of days) {
      const hrs = hoursByDay.get(d.key);
      if (hrs && hrs.length) {
        const temps = hrs.map((h) => h.temp).filter((v) => v !== undefined);
        if (d.low === undefined && temps.length) d.low = Math.min(...temps);
        if (d.high === undefined && temps.length) d.high = Math.max(...temps);
      }
    }
    days = days.slice(0, clamp(Number(c.forecast_days) || DEFAULTS.forecast_days, 1, 14));

    const cur = {
      t: now,
      temp: num(a.temperature),
      apparent: num(a.apparent_temperature),
      cond: so.state,
      humidity: num(a.humidity),
      wind: num(a.wind_speed),
      gust: num(a.wind_gust_speed),
      bearing: bearingDeg(a.wind_bearing),
      pressure: num(a.pressure),
      visibility: num(a.visibility),
      dew: num(a.dew_point),
      cloud: num(a.cloud_coverage),
      uv: num(a.uv_index),
    };
    const first = hourly.find((h) => h.t <= now + 1800000 && h.t > now - 3600000) || (hourly[0] && hourly[0].t - now < 5400000 ? hourly[0] : null);
    if (first) {
      cur.precip = first.precip;
      cur.prob = first.prob;
      if (cur.uv === undefined) cur.uv = first.uv;
      if (cur.cloud === undefined) cur.cloud = first.cloud;
    } else if (days[0] && days[0].key === todayKey) {
      cur.prob = days[0].prob;
    }
    if (NO_VALUE.has(cur.cond) && first) cur.cond = first.cond;

    // Build the graph timeline: prefer hourly, fall back to twice_daily (extended with
    // subsequent daily points when few slots remain), and finally daily highs.
    let timeline = hourly;
    let timelineMode = "hourly";
    if (hourly.length < 2) {
      const pts = [];
      const seenT = new Set();
      const pushPt = (pt) => {
        if (pt.temp === undefined || seenT.has(pt.t)) return;
        seenT.add(pt.t);
        pts.push(pt);
      };
      const upcomingTwice = (twice || [])
        .filter((e) => e.t > now - 2 * 3600000)
        .map((e) => {
          const p = dateParts(e.t, hass);
          return { ...e, temp: e.temp !== undefined ? e.temp : e.low, key: p.key, hour: p.hour };
        });
      if (upcomingTwice.length) {
        if (cur.temp !== undefined && upcomingTwice[0].t > now + 1800000) {
          const p = dateParts(now, hass);
          pushPt({ ...cur, t: now, key: todayKey, hour: p.hour, isNow: true });
        }
        for (const e of upcomingTwice.slice(0, 8)) pushPt(e);
        if (pts.length < 4 && days.length) {
          const lastKey = upcomingTwice[upcomingTwice.length - 1].key;
          for (const d of days) {
            if (d.key <= lastKey) continue;
            const p = dateParts(d.t, hass);
            const noon = d.t + ((13 - p.hour) * 60 - p.minute) * 60000;
            const temp = d.high !== undefined ? d.high : d.low;
            pushPt({ ...d, t: noon, temp, key: d.key, hour: 13, isDay: true, dailyOnly: true });
            if (pts.length >= 6) break;
          }
        }
        pts.sort((a, b) => a.t - b.t);
        if (pts.length >= 2) {
          timeline = pts;
          timelineMode = "twice_daily";
        }
      }
      if (timelineMode === "hourly" && days.length >= 2) {
        for (const d of days) {
          const isToday = d.key === todayKey;
          const temp = isToday && cur.temp !== undefined ? cur.temp : d.high !== undefined ? d.high : d.low;
          const p = dateParts(d.t, hass);
          const t = isToday ? now : d.t + ((13 - p.hour) * 60 - p.minute) * 60000;
          pushPt({
            ...(isToday && cur.temp !== undefined ? { ...d, ...cur } : d),
            t,
            temp,
            key: d.key,
            hour: isToday ? dateParts(now, hass).hour : 13,
            isDay: isToday && cur.temp !== undefined ? undefined : true,
            isNow: isToday && cur.temp !== undefined,
            dailyOnly: !(isToday && cur.temp !== undefined),
          });
        }
        pts.sort((a, b) => a.t - b.t);
        if (pts.length >= 2) {
          timeline = pts;
          timelineMode = "daily";
        }
      }
    }

    return { so, units, now, lat, lon, hourly, hoursByDay, days, todayKey, tomorrowKey, cur, timeline, timelineMode };
  }

  // Aggregates multiple forecast entries (hourly or twice-daily) into one daily summary.
  _mergeDay(key, t, entries) {
    const temps = entries.map((e) => e.temp).filter((v) => v !== undefined);
    const lows = entries.map((e) => (e.low !== undefined ? e.low : e.temp)).filter((v) => v !== undefined);
    const dayEntries = entries.filter((e) => e.isDay !== false && (e.hour === undefined || (e.hour >= 8 && e.hour <= 19)));
    const pool = dayEntries.length ? dayEntries : entries;
    let cond = pool[0]?.cond;
    let rank = -1;
    const counts = {};
    for (const e of pool) counts[e.cond] = (counts[e.cond] || 0) + 1;
    for (const [k, n] of Object.entries(counts)) {
      const r = n * 10 + CONDITION_RANK.indexOf(k);
      if (r > rank) {
        rank = r;
        cond = k;
      }
    }
    const max = (f) => {
      const v = entries.map((e) => e[f]).filter((x) => x !== undefined);
      return v.length ? Math.max(...v) : undefined;
    };
    const precipSum = entries.some((e) => e.precip !== undefined) ? entries.reduce((s, e) => s + (e.precip || 0), 0) : undefined;
    return {
      key,
      t,
      cond,
      high: temps.length ? Math.max(...temps) : undefined,
      low: lows.length ? Math.min(...lows) : undefined,
      temp: temps.length ? Math.max(...temps) : undefined,
      prob: max("prob"),
      precip: precipSum,
      wind: max("wind"),
      gust: max("gust"),
      bearing: pool[0]?.bearing,
      humidity: max("humidity"),
      uv: max("uv"),
      cloud: max("cloud"),
    };
  }

  // Resolves the active display focus: current weather, scrubbed hour, or selected day.
  _focus() {
    const m = this._model;
    const tSel = this._hover?.t ?? this._sel?.t;
    if (tSel !== undefined && m.timeline.length) {
      const e = this._nearest(m.timeline, tSel);
      if ((m.timelineMode === "daily" || e.dailyOnly) && !e.isNow) {
        return { kind: "day", t: e.t, key: e.key, v: e, day: m.days.find((d) => d.key === e.key) };
      }
      return { kind: "time", t: tSel, key: e.key, v: e };
    }
    if (this._dayKey && this._dayKey !== m.todayKey) {
      const day = m.days.find((d) => d.key === this._dayKey);
      const hrs = m.hoursByDay.get(this._dayKey);
      if (hrs && hrs.length >= 3) {
        const e = hrs.reduce((best, h) => (Math.abs(h.hour - 13) < Math.abs(best.hour - 13) ? h : best));
        return { kind: "dayhour", t: e.t, key: this._dayKey, v: e, day };
      }
      if (m.timelineMode === "twice_daily") {
        const slots = m.timeline.filter((e) => e.key === this._dayKey);
        if (slots.length) {
          const e = slots.find((s) => s.isDay !== false) || slots[0];
          return { kind: "dayhour", t: e.t, key: this._dayKey, v: e, day };
        }
      }
      if (day) {
        const p = dateParts(day.t, this._hass);
        const noon = day.t + ((13 - p.hour) * 60 - p.minute) * 60000;
        return { kind: "day", t: noon, key: day.key, v: { ...day, temp: day.high }, day };
      }
    }
    return { kind: "now", t: Date.now(), key: m.todayKey, v: m.cur };
  }

  _nearest(list, t) {
    let best = list[0];
    for (const e of list) if (Math.abs(e.t - t) < Math.abs(best.t - t)) best = e;
    return best;
  }

  _dayRange(key) {
    const m = this._model;
    const day = m.days.find((d) => d.key === key);
    let high = day?.high;
    let low = day?.low;
    const hrs = m.hoursByDay.get(key);
    if (hrs && hrs.length) {
      const temps = hrs.map((h) => h.temp).filter((v) => v !== undefined);
      if (temps.length) {
        if (high === undefined) high = Math.max(...temps);
        if (low === undefined) low = Math.min(...temps);
      }
    }
    return { high, low };
  }

  _sunDay(key, around) {
    const m = this._model;
    const cacheKey = `${key}|${m.lat}|${m.lon}|${timeZoneOf(this._hass) || ""}`;
    if (!this._sunCache) this._sunCache = new Map();
    if (!this._sunCache.has(cacheKey)) {
      const ev = sunEvents(around - 30 * 3600000, around + 30 * 3600000, m.lat, m.lon).filter((e) => dateParts(e.t, this._hass).key === key);
      this._sunCache.set(cacheKey, ev);
      if (this._sunCache.size > 40) this._sunCache.delete(this._sunCache.keys().next().value);
    }
    return this._sunCache.get(cacheKey);
  }

  // Returns "polar_night", "midnight_sun", or null when the sun rises and sets normally that day.
  _polarState(key, around) {
    const m = this._model;
    if (Math.abs(m.lat) < 60) return null;
    if (this._sunDay(key, around).length > 0) return null;
    return isSunUp(around, m.lat, m.lon) ? "midnight_sun" : "polar_night";
  }

  // Localized formatting helpers

  _fmtTemp(v) {
    if (v === undefined) return "-";
    return `${formatNumber(this._hass, v, clamp(Number(this._config.decimals) || 0, 0, 2))}°`;
  }

  _condLabel(cond) {
    if (!cond) return "";
    const hass = this._hass;
    const so = this._model?.so;
    if (so && typeof hass.formatEntityState === "function") {
      try {
        const s = hass.formatEntityState(so, cond);
        if (s && s !== cond) return s;
      } catch (err) {
        /* Fall back to bundled condition strings. */
      }
    }
    return t(hass, `cond_${cond}`, null) ?? cond;
  }

  _dayName(key, ms, style = "long") {
    const m = this._model;
    if (key === m.todayKey) return t(this._hass, "today");
    if (key === m.tomorrowKey && style === "long") return t(this._hass, "tomorrow");
    return capitalize(formatWeekday(ms, this._hass, style));
  }

  // DOM rendering

  _updateAll() {
    if (!this._els || !this._hass || !this._config) return;
    const e = this._els;
    const id = this._config.entity;
    const so = id ? this._hass.states[id] : null;
    if (!so) {
      e.wrap.classList.add("missing");
      e.alert.hidden = false;
      e.alert.firstElementChild.textContent = id ? t(this._hass, "entity_missing", { entity: id }) : t(this._hass, "no_entity");
      this._model = null;
      return;
    }
    e.wrap.classList.remove("missing");
    e.alert.hidden = true;
    this._model = this._buildModel();
    this._renderGraph();
    this._renderDaily();
    this._updateFocus();
  }

  _updateFocus(skyOnly) {
    if (!this._model) return;
    const f = this._focus();
    this._lastFocus = f;
    this._focusKind = f.kind;
    this._setSkyTarget(f);
    if (skyOnly) return;
    const hass = this._hass;
    const m = this._model;
    const e = this._els;
    const v = f.v;

    const place = this._config.name || m.so.attributes.friendly_name || hass.config?.location_name || "";
    e.place.textContent = place;
    const scrubbing = f.kind !== "now";
    const clockVisible = this._showClock && (this._kiosk || !scrubbing);
    e.wrap.classList.toggle("scrubbing", scrubbing);
    e.clock.hidden = !clockVisible;
    let when = "";
    if (f.kind === "now") when = clockVisible ? t(hass, "now") : `${t(hass, "now")} · ${formatTime(Date.now(), hass)}`;
    else if (f.kind === "time") when = clockVisible ? this._dayName(f.key, v.t) : `${this._dayName(f.key, v.t)} · ${formatTime(v.t, hass)}`;
    else if (!clockVisible) when = capitalize(formatDayLong(v.t, hass));
    const polar = this._polarState(f.key, f.t ?? v.t);
    if (polar) when += `${when ? " · " : ""}${t(hass, polar)}`;
    e.when.textContent = when;
    if (clockVisible) this._updateClock(f);

    const temp = v.temp;
    e.temp.textContent = temp === undefined ? "-" : formatNumber(hass, temp, clamp(Number(this._config.decimals) || 0, 0, 2));
    const condText = NO_VALUE.has(v.cond) ? this._condLabel(v.cond || "unknown") : this._condLabel(v.cond);
    e.cond.textContent = condText;
    const r = this._dayRange(f.key);
    const parts = [];
    if (r.high !== undefined) parts.push(`↑ ${this._fmtTemp(r.high)}`);
    if (r.low !== undefined) parts.push(`↓ ${this._fmtTemp(r.low)}`);
    let hilo = parts.join("  ");
    if (v.apparent !== undefined) hilo += `${hilo ? " · " : ""}${t(hass, "feels_like")} ${this._fmtTemp(v.apparent)}`;
    e.hilo.textContent = hilo;
    e.hero.setAttribute("aria-label", `${place}: ${condText}, ${temp === undefined ? "" : formatNumber(hass, temp, 0)}${m.units.temp}. ${t(hass, "open_details")}`);

    e.nowBtn.hidden = f.kind === "now";
    e.nowLabel.textContent = t(hass, "now");
    e.nowBtn.setAttribute("aria-label", t(hass, "back_to_now"));

    this._renderMetrics(f);
    this._updateCursor(f);
    this._markSelectedDay(f.key);
    for (const el of this._scrollers || []) this._edges(el);
  }

  _updateClock(f) {
    const hass = this._hass;
    const e = this._els;
    const style = this._config.clock_style;
    const kind = f?.kind || "now";
    const isDay = kind === "day" || kind === "dayhour";
    const at = kind === "now" ? Date.now() : f.v.t;

    e.ctime.hidden = isDay || style !== "minimal";
    e.cstack.hidden = isDay || style !== "stack";
    e.cflip.hidden = isDay || style !== "flip";
    e.canalog.hidden = isDay || style !== "analog";
    e.cday.hidden = !isDay;

    if (isDay) {
      const label = this._dayName(f.key, at, "long");
      const sub = f.key === this._model?.tomorrowKey ? capitalize(formatDayLong(at, hass)) : capitalize(formatMonthDay(at, hass));
      e.cday.textContent = label;
      e.cdate.textContent = sub;
      e.clock.setAttribute("aria-label", `${label}, ${sub}`);
      return;
    }

    const parts = cachedFormatter("d", dateLocale(hass), {
      timeZone: timeZoneOf(hass),
      hour: "numeric",
      minute: "2-digit",
      hour12: hour12Of(hass),
    }).formatToParts(new Date(at));
    const period = parts.find((p) => p.type === "dayPeriod")?.value || "";
    const numText = parts.filter((p) => p.type !== "dayPeriod").map((p) => p.value).join("").trim();
    const w = e.hero.clientWidth || 0;
    const compact = !this._kiosk && w > 0 && w < 460;
    this._clockCompact = compact;
    const dateStr = capitalize((compact ? formatDayShort : formatDayLong)(at, hass));
    e.cdate.textContent = dateStr;
    e.clock.setAttribute("aria-label", `${period ? `${numText} ${period}` : numText}, ${dateStr}`);

    if (style === "minimal") {
      e.cnum.textContent = numText;
      e.cper.textContent = period;
      e.cper.hidden = !period;
      return;
    }
    if (style === "analog") {
      const dp = dateParts(at, hass);
      e.ah.setAttribute("transform", `rotate(${(((dp.hour % 12) + dp.minute / 60) * 30).toFixed(2)} 60 60)`);
      e.am.setAttribute("transform", `rotate(${(dp.minute * 6).toFixed(2)} 60 60)`);
      return;
    }
    const hourPart = parts.find((p) => p.type === "hour")?.value || "";
    const minPart = parts.find((p) => p.type === "minute")?.value || "";
    const h2 = hourPart.padStart(2, "0");
    const m2 = minPart.padStart(2, "0");
    if (style === "stack") {
      e.csH.textContent = h2;
      e.csM.textContent = m2;
      e.csP.textContent = period;
      e.csP.hidden = !period;
      return;
    }
    // Split-flap style: zero-padded in 24-hour mode, natural hour with corner AM/PM in 12-hour mode.
    const flipH = period ? hourPart : h2;
    const pulse = (tile) => {
      if (this._still) return;
      tile.classList.remove("tick");
      void tile.offsetWidth;
      tile.classList.add("tick");
    };
    if (this._flipH !== null && this._flipH !== undefined && this._flipH !== flipH) pulse(e.cfTileH);
    if (this._flipM !== null && this._flipM !== undefined && this._flipM !== m2) pulse(e.cfTileM);
    this._flipH = flipH;
    this._flipM = m2;
    e.cfH.textContent = flipH;
    e.cfM.textContent = m2;
    e.cfP.textContent = period;
    e.cfP.hidden = !period;
  }
  _renderMetrics(f) {
    if (!this._config.show_metrics) return;
    const html = this._config.metrics.map((k) => this._chip(k, f)).join("");
    if (html !== this._metricsHtml) {
      this._els.metrics.innerHTML = html;
      this._metricsHtml = html;
    }
  }

  _chip(key, f) {
    const hass = this._hass;
    const v = f.v;
    const u = this._model.units;
    const n = (x, d = 0) => formatNumber(hass, x, d);
    let value;
    let extra = "";
    switch (key) {
      case "feels_like":
        if (v.apparent === undefined) return "";
        value = this._fmtTemp(v.apparent);
        break;
      case "dew_point":
        if (v.dew === undefined) return "";
        value = this._fmtTemp(v.dew);
        break;
      case "wind":
        if (v.wind === undefined) return "";
        value = `${n(v.wind, u.wind === "m/s" ? 1 : 0)} ${u.wind}`;
        if (v.bearing !== undefined) {
          extra = windArrow(v.bearing);
          value += ` ${cardinal(v.bearing, hass)}`;
        }
        break;
      case "wind_gust":
        if (v.gust === undefined) return "";
        value = `${n(v.gust, u.wind === "m/s" ? 1 : 0)} ${u.wind}`;
        break;
      case "humidity":
        if (v.humidity === undefined) return "";
        value = `${n(v.humidity)}%`;
        break;
      case "cloud_coverage":
        if (v.cloud === undefined) return "";
        value = `${n(v.cloud)}%`;
        break;
      case "precipitation": {
        const bits = [];
        if (v.precip !== undefined) bits.push(`${n(v.precip, /in/i.test(u.precip) ? 2 : 1)} ${u.precip}`);
        if (v.prob !== undefined) bits.push(`${n(v.prob)}%`);
        if (!bits.length) return "";
        value = bits.join(" · ");
        break;
      }
      case "uv_index": {
        if (v.uv === undefined) return "";
        const level = v.uv < 3 ? "uv_low" : v.uv < 6 ? "uv_moderate" : v.uv < 8 ? "uv_high" : v.uv < 11 ? "uv_very_high" : "uv_extreme";
        value = `${n(v.uv)} · ${t(hass, level)}`;
        break;
      }
      case "pressure": {
        if (v.pressure === undefined) return "";
        const d = /inhg/i.test(u.pressure) ? 2 : /kpa/i.test(u.pressure) ? 1 : 0;
        value = `${n(v.pressure, d)} ${u.pressure}`;
        break;
      }
      case "visibility":
        if (v.visibility === undefined) return "";
        value = `${n(v.visibility, v.visibility < 10 ? 1 : 0)} ${u.visibility}`;
        break;
      case "sunrise":
      case "sunset": {
        const ev = this._sunDay(f.key, v.t ?? f.t).find((x) => x.type === (key === "sunrise" ? "rise" : "set"));
        if (!ev) return "";
        value = formatTime(ev.t, hass);
        break;
      }
      default:
        return "";
    }
    const label = t(hass, key);
    return `<div class="chip" title="${escapeHtml(label)}">${metricIcon(key)}<span class="ct"><span class="cl">${escapeHtml(label)}</span><span class="cv">${extra}${escapeHtml(value)}</span></span></div>`;
  }

  _graphWindow() {
    const m = this._model;
    if (m.timelineMode !== "hourly") {
      if (!m.timeline || m.timeline.length < 2) return null;
      return { points: m.timeline, t0: m.timeline[0].t, t1: m.timeline[m.timeline.length - 1].t, mode: m.timelineMode };
    }
    if (!m.hourly.length) return null;
    if (this._dayKey && this._dayKey !== m.todayKey) {
      const hrs = m.hoursByDay.get(this._dayKey);
      if (!hrs || hrs.length < 3) return { empty: true };
      return { points: hrs, t0: hrs[0].t, t1: hrs[hrs.length - 1].t, mode: "hourly" };
    }
    let start = m.hourly.findIndex((h) => h.t + 3600000 > m.now);
    if (start < 0) start = 0;
    const count = clamp(Number(this._config.hours_to_show) || DEFAULTS.hours_to_show, 6, 72);
    const pts = m.hourly.slice(start, start + count + 1);
    if (pts.length < 2) return null;
    return { points: pts, t0: pts[0].t, t1: pts[pts.length - 1].t, mode: "hourly" };
  }

  _renderGraph() {
    if (!this._model || !this._config.show_hourly) return;
    const e = this._els;
    const win = this._graphWindow();
    if (!win) {
      e.hourly.hidden = true;
      this._graph = null;
      this._win = null;
      return;
    }
    e.hourly.hidden = false;
    if (win.empty) {
      e.graph.hidden = true;
      e.graphEmpty.hidden = false;
      e.graphEmpty.textContent = t(this._hass, "hourly_missing");
      this._graph = null;
      this._win = null;
      this._graphKey = null;
      return;
    }
    e.graph.hidden = false;
    e.graphEmpty.hidden = true;
    const width = Math.round(e.graph.clientWidth || e.card.clientWidth || 360);
    const m = this._model;
    const hass = this._hass;
    const key = [win.mode, win.t0, win.t1, width, langOf(hass), hass.locale?.time_format, hass.locale?.number_format, Math.floor(m.now / 60000), this._config.decimals, this._dataVersion, m.units.temp].join("|");
    this._win = win;
    if (key === this._graphKey && this._graph) return;
    this._graphKey = key;
    const pts = win.points.map((p) => ({
      ...p,
      night: p.dailyOnly ? false : p.isDay !== undefined ? !p.isDay : !isSunUp(p.t, m.lat, m.lon),
    }));
    this._graphPoints = pts;
    const showNights = win.t1 - win.t0 <= 56 * 3600000;
    this._graph = buildGraph({
      uid: this._uid,
      width,
      mode: win.mode,
      points: pts,
      t0: win.t0,
      t1: win.t1,
      now: m.now,
      unit: m.units.temp,
      fmtTemp: (v) => this._fmtTemp(v),
      fmtHour: (ms) => formatHour(ms, hass),
      fmtTime: (ms) => formatTime(ms, hass),
      fmtDay: (ms, k) => this._dayName(k, ms, "short"),
      hourOf: (ms) => dateParts(ms, hass).hour,
      nights: showNights ? nightIntervals(win.t0, win.t1, m.lat, m.lon) : [],
      events: win.mode === "hourly" ? sunEvents(win.t0, win.t1, m.lat, m.lon) : [],
      labels: { now: t(hass, "now"), sunrise: t(hass, "sunrise"), sunset: t(hass, "sunset") },
    });
    if (!this._graph) {
      e.graph.innerHTML = "";
      return;
    }
    e.graph.innerHTML = this._graph.svg;
    const cg = e.graph.querySelector(".cursor");
    this._cursorEls = { g: cg, dot: cg.querySelector(".cdot"), pill: cg.querySelector(".cpill"), text: cg.querySelector("text") };
    e.graph.setAttribute("aria-label", t(hass, "graph_label"));
  }

  _updateCursor(f) {
    const gr = this._graph;
    const ce = this._cursorEls;
    if (!gr || !ce || !f || !this._win) return;
    const hass = this._hass;
    const g = this._els.graph;
    let tc = null;
    if (f.kind === "time") tc = f.t;
    else if (f.kind === "dayhour") tc = f.v.t;
    else if (f.kind === "day" && this._win.mode !== "hourly") tc = f.t;
    const inWin = tc !== null && tc >= this._win.t0 - 60000 && tc <= this._win.t1 + 60000;
    if (!inWin) {
      ce.g.style.display = "none";
      g.setAttribute("aria-valuenow", "0");
      g.setAttribute("aria-valuetext", t(hass, "now"));
      return;
    }
    const x = gr.xOf(tc);
    ce.g.style.display = "";
    ce.g.setAttribute("transform", `translate(${x.toFixed(1)} 0)`);
    ce.dot.setAttribute("cy", gr.yAt(x).toFixed(1));
    const tempC = toCelsius(f.v.temp, this._model.units.temp);
    ce.dot.style.stroke = tempC === undefined ? "var(--primary-text-color)" : tempColorVar(tempC);
    const isDaySlot = this._win.mode === "daily" || f.kind === "day" || f.v.dailyOnly;
    const pillLabel = isDaySlot ? this._dayName(f.key, f.v.t ?? f.t, "short") : formatHour(f.v.t, hass);
    ce.text.textContent = pillLabel;
    const shift = clamp(x, 28, gr.width - 28) - x;
    ce.pill.setAttribute("transform", `translate(${shift.toFixed(1)} 0)`);
    const pct = ((tc - this._win.t0) / Math.max(this._win.t1 - this._win.t0, 1)) * 100;
    g.setAttribute("aria-valuenow", pct.toFixed(0));
    g.setAttribute("aria-valuetext", `${pillLabel}, ${this._fmtTemp(f.v.temp)}, ${this._condLabel(f.v.cond)}`);
  }

  _renderDaily() {
    if (!this._config.show_daily) return;
    const m = this._model;
    const e = this._els;
    if (!m.days.length) {
      e.daily.innerHTML = "";
      this._dailyHtml = "";
      return;
    }
    const hass = this._hass;
    const unit = m.units.temp;
    const highs = m.days.map((d) => d.high).filter((v) => v !== undefined);
    const lows = m.days.map((d) => (d.low !== undefined ? d.low : d.high)).filter((v) => v !== undefined);
    if (m.cur.temp !== undefined) {
      highs.push(m.cur.temp);
      lows.push(m.cur.temp);
    }
    const wMax = highs.length ? Math.max(...highs) : 1;
    const wMin = lows.length ? Math.min(...lows) : 0;
    const range = Math.max(wMax - wMin, 1);
    const grad = tempGradientCss(wMin, wMax, unit);
    const html = m.days
      .map((d) => {
        const hi = d.high;
        const lo = d.low !== undefined ? d.low : d.high;
        const label = this._dayName(d.key, d.t, "short");
        const top = hi === undefined ? 100 : ((wMax - hi) / range) * 100;
        const bottom = lo === undefined ? 0 : ((lo - wMin) / range) * 100;
        let dot = "";
        if (d.key === m.todayKey && m.cur.temp !== undefined) {
          dot = `<span class="tdot" style="bottom:${(((m.cur.temp - wMin) / range) * 100).toFixed(1)}%"></span>`;
        }
        const prob = d.prob !== undefined && d.prob >= 10 ? `${formatNumber(hass, d.prob)}%` : "";
        const aria = `${capitalize(formatDayLong(d.t, hass))}: ${this._condLabel(d.cond)}, ${this._fmtTemp(hi)} / ${this._fmtTemp(lo)}`;
        return `<button class="day" type="button" data-key="${escapeHtml(d.key)}" aria-label="${escapeHtml(aria)}" aria-pressed="false"><span class="dn">${escapeHtml(label)}</span>${weatherIcon(d.cond, false, { size: 30 })}<span class="dp">${escapeHtml(prob)}</span><span class="dh">${escapeHtml(this._fmtTemp(hi))}</span><span class="track"><span class="fill" style="background:${grad};clip-path:inset(${top.toFixed(1)}% 0 ${bottom.toFixed(1)}% 0 round 99px)"></span>${dot}</span><span class="dl">${escapeHtml(this._fmtTemp(lo))}</span></button>`;
      })
      .join("");
    if (html !== this._dailyHtml) {
      e.daily.innerHTML = html;
      this._dailyHtml = html;
      this._selectedDayEl = null;
    }
  }

  _markSelectedDay(key) {
    const sel = this._dayKey && this._dayKey !== this._model.todayKey ? this._dayKey : key;
    for (const b of this._els.daily.children) {
      const on = b.dataset.key === sel;
      b.classList.toggle("sel", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  // Scrubbing, keyboard navigation, and day selection

  _scrub(ev, persist) {
    const gr = this._graph;
    if (!gr) return;
    const rect = this._els.graph.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / Math.max(rect.width, 1)) * gr.width;
    const tt = clamp(gr.tOf(x), this._win.t0, this._win.t1);
    if (persist) {
      this._sel = { t: tt };
      this._hover = null;
      this._touch();
    } else {
      this._hover = { t: tt };
    }
    this._updateFocus();
  }

  _onGraphKey(ev) {
    const pts = this._graphPoints;
    if (!pts || !pts.length || !this._graph) return;
    const curT = this._sel?.t ?? (this._lastFocus?.kind === "dayhour" ? this._lastFocus.v.t : pts[0].t);
    let i = pts.findIndex((p) => p.t >= curT - 1800000);
    if (i < 0) i = 0;
    let next = null;
    if (ev.key === "ArrowRight" || ev.key === "ArrowUp") next = Math.min(i + 1, pts.length - 1);
    else if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") next = Math.max(i - 1, 0);
    else if (ev.key === "Home") next = 0;
    else if (ev.key === "End") next = pts.length - 1;
    else if (ev.key === "Escape") {
      this._resetFocus();
      ev.preventDefault();
      return;
    }
    if (next === null) return;
    ev.preventDefault();
    if (!this._sel && ev.key.startsWith("Arrow") && this._lastFocus?.kind === "now") next = Math.min(i + (ev.key === "ArrowRight" || ev.key === "ArrowUp" ? 1 : 0), pts.length - 1);
    this._sel = { t: pts[next].t };
    this._touch();
    this._updateFocus();
  }

  _selectDay(key) {
    const m = this._model;
    if (!m) return;
    this._sel = null;
    this._hover = null;
    if (!key || key === m.todayKey || key === this._dayKey) this._dayKey = null;
    else this._dayKey = key;
    this._touch();
    this._renderGraph();
    this._updateFocus();
  }

  _resetFocus() {
    this._sel = null;
    this._hover = null;
    const hadDay = this._dayKey;
    this._dayKey = null;
    clearTimeout(this._idleTimer);
    if (hadDay) this._renderGraph();
    this._updateFocus();
  }

  // Return unattended wall panels to live conditions after IDLE_RESET_MS.
  _touch() {
    clearTimeout(this._idleTimer);
    this._idleTimer = setTimeout(() => this._resetFocus(), IDLE_RESET_MS);
  }

  // WebGL sky lifecycle and adaptive performance control

  // Select initial tier for quality "auto" before frame timings are observed:
  // software renderers switch to still frames, constrained hardware starts low, others medium.
  _guessQuality(r) {
    const auto = !this._config.quality || this._config.quality === "auto";
    if (r.software && auto) {
      this._autoQuality = "lite";
      this._goStill();
      return;
    }
    const cores = navigator.hardwareConcurrency || 8;
    const memory = navigator.deviceMemory || 8;
    this._autoQuality = cores <= 4 || memory <= 2 ? "low" : "medium";
  }
  _goStill() {
    this._perfStill = true;
    this._still = true;
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._requestStill();
  }
  _qualityName() {
    const q = this._config?.quality;
    if (q === "cinema") return this._cinemaOff ? "high" : "cinema";
    if (q === "low" || q === "medium" || q === "high") return q;
    return this._autoQuality || "medium";
  }

  _ensureRenderer() {
    if (this._renderer || this._glFailed || !this._els || !this._connected || this._visible !== true) return;
    const cap = maxGlContexts();
    if (ACTIVE_GL.size >= cap) {
      // Prefer evicting an off-screen card first; otherwise evict the oldest active card.
      let victim = null;
      for (const card of ACTIVE_GL) {
        if (card !== this && !card._visible) {
          victim = card;
          break;
        }
      }
      if (!victim) {
        for (const card of ACTIVE_GL) {
          if (card !== this) {
            victim = card;
            break;
          }
        }
      }
      if (victim) victim._releaseRenderer();
    }
    const r = new SkyRenderer(this._els.canvas, {
      webgl2: this._qualityName() === "cinema",
      onLost: () => this._onContextLost(),
      onRestored: () => this._onContextRestored(),
    });
    if (!r.failed && !this._autoQuality) this._guessQuality(r);
    if (!r.failed) r.setQuality(this._qualityName());
    if (r.failed) {
      r.dispose();
      this._noGL();
      return;
    }
    this._renderer = r;
    ACTIVE_GL.delete(this);
    ACTIVE_GL.add(this);
    this._els.hero.classList.remove("nogl", "canvas-off");
    this._layout();
  }

  _releaseRenderer() {
    clearTimeout(this._releaseTimer);
    clearTimeout(this._recoverTimer);
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    ACTIVE_GL.delete(this);
    if (this._renderer) {
      this._renderer.dispose();
      this._renderer = null;
      this._sky = null;
      // dispose() calls loseContext(), permanently marking the canvas lost; swap in a fresh element.
      if (this._els?.canvas) {
        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        this._els.canvas.replaceWith(canvas);
        this._els.canvas = canvas;
      }
    }
    this._els?.hero.classList.add("canvas-off");
    this._paintFallback();
  }

  _onContextLost() {
    cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._els?.hero.classList.add("canvas-off");
    this._paintFallback();
    // If the browser does not auto-restore (e.g. context-limit eviction), rebuild on a fresh canvas.
    clearTimeout(this._recoverTimer);
    this._recoverTimer = setTimeout(() => {
      if (!this._connected || !this._renderer?.lost) return;
      if ((this._lostCount || 0) >= 3) {
        this._releaseRenderer();
        this._noGL();
        return;
      }
      this._lostCount = (this._lostCount || 0) + 1;
      this._releaseRenderer();
      if (this._visible === true) {
        this._ensureRenderer();
        this._requestStill();
        this._startLoop();
      }
    }, 1200);
  }

  _onContextRestored() {
    clearTimeout(this._recoverTimer);
    this._lostCount = 0;
    if (!this._renderer || this._renderer.failed) {
      this._noGL();
      return;
    }
    this._els?.hero.classList.remove("canvas-off");
    this._layout();
    this._requestStill();
    this._startLoop();
  }

  _noGL() {
    this._glFailed = true;
    this._releaseRenderer();
    this._els?.hero.classList.add("nogl");
    this._paintFallback();
  }

  _paintFallback() {
    const s = this._skyTarget;
    if (!this._els || !s) return;
    const k = s.exposure;
    this._els.hero.style.background = `linear-gradient(to bottom, ${linCss(s.zenith, k)}, ${linCss(s.horizon, k)} calc(100% - var(--cw-ground) - 20px), ${linCss(s.ridge, k * 0.75)} calc(100% - var(--cw-ground)))`;
  }

  _layout() {
    if (!this._els) return;
    const hero = this._els.hero;
    const w = hero.clientWidth;
    const h = hero.clientHeight;
    if (!w || !h) return;
    let ground = this._ground;
    // Choose wall panel sub-layout based on viewport aspect ratio and height.
    const kiosk = !!this._kiosk;
    const split = kiosk && (w >= 1000 || (w >= 820 && h < 760));
    this._els.wrap.classList.toggle("tall", kiosk && h > w * 1.15);
    this._els.wrap.classList.toggle("split", split);
    this._els.wrap.classList.toggle("compact", kiosk && (split ? h < 480 : h < 720));
    if (this._kiosk) {
      // Compute ground band height from deck offsetTop rather than getBoundingClientRect
      // so parent CSS transforms (e.g. scaled demo frames) do not skew sky framing.
      ground = clamp(Math.round(h - this._els.deck.offsetTop), 12, h * 0.8);
      if (ground !== this._kioskGround) {
        this._kioskGround = ground;
        this._els.card.style.setProperty("--cw-ground", `${ground}px`);
      }
      const skyFree = Math.max(120, Math.round(h - ground - 96));
      if (skyFree !== this._kioskSkyFree) {
        this._kioskSkyFree = skyFree;
        this._els.card.style.setProperty("--cw-sky-free", `${skyFree}px`);
      }
    } else if (this._showClock && this._hass) {
      const compact = w < 460;
      if (compact !== this._clockCompact) this._updateClock(this._lastFocus);
    }
    const range = 1.1;
    const f = (ground + 0.18 * (h - ground)) / h;
    const hMin = -f * range;
    const pxh = range / h;
    const hfov = clamp(range * (w / h), 1.1, 2.9);
    const changed = Math.abs(hfov - this._view.hfov) > 0.005;
    this._view = { w, h, hfov, hMin, hMax: hMin + range, front: hMin + (ground + 9) * pxh };
    this._renderer?.resize(w, h);
    if (changed && this._skyInput) {
      this._skyInput.hfov = hfov;
      this._skyTarget = buildSkyTarget(this._skyInput);
    }
  }

  _setSkyTarget(f) {
    const m = this._model;
    const v = f.v;
    let cond = v.cond;
    if (NO_VALUE.has(cond) || !cond) cond = m.hourly[0]?.cond || "partlycloudy";
    const input = {
      t: f.t,
      lat: m.lat,
      lon: m.lon,
      hfov: this._view.hfov,
      cond,
      cloud: v.cloud,
      precip: v.precip,
      windMs: windToMs(v.wind, m.units.wind),
      bearing: v.bearing,
      tempC: toCelsius(v.temp, m.units.temp),
    };
    this._skyInput = input;
    this._skyTarget = buildSkyTarget(input);
    this._targetStamp = performance.now();
    this._paintFallback();
    this._requestStill();
    this._startLoop();
  }

  _requestStill() {
    if (!this._still || !this._renderer || this._stillPending) return;
    this._stillPending = true;
    requestAnimationFrame(() => {
      this._stillPending = false;
      this._frame(0, true);
    });
  }

  _shouldRun() {
    return this._connected && !this._still && !document.hidden && this._visible === true && this._renderer && !this._renderer.failed && !this._renderer.lost && this._skyTarget;
  }

  _startLoop() {
    if (this._raf || !this._shouldRun()) return;
    this._lastTs = 0;
    this._raf = requestAnimationFrame(this._tick);
  }

  _tick(ts) {
    this._raf = 0;
    if (!this._shouldRun()) return;
    this._raf = requestAnimationFrame(this._tick);
    const q = QUALITY[this._renderer.quality] || QUALITY.medium;
    const minDt = 1000 / q.fps;
    if (!this._lastTs) this._lastTs = ts - minDt;
    const elapsed = ts - this._lastTs;
    if (elapsed < minDt - 2) return;
    this._lastTs = ts;
    this._watchPerf(elapsed, minDt);
    this._frame(Math.min(elapsed / 1000, 0.1), false);
  }

  // EMA frame-time watchdog for quality "auto" and "cinema": steps down from medium to low,
  // lite, and still frames (or drops cinema once to high) when frame times exceed budget for >3 s.
  _watchPerf(elapsed, minDt) {
    const cinema = this._renderer.quality === "cinema";
    if (this._config.quality && this._config.quality !== "auto" && !cinema) return;
    const p = this._perf;
    p.ema = p.ema ? p.ema * 0.92 + elapsed * 0.08 : elapsed;
    if (p.ema > minDt * 1.7 && elapsed < 500) p.slowFor += elapsed;
    else p.slowFor = Math.max(0, p.slowFor - elapsed * 0.5);
    if (p.slowFor > 3000) {
      p.ema = 0;
      p.slowFor = 0;
      if (cinema) {
        this._cinemaOff = true;
        this._renderer.setQuality("high");
        this._layout();
        return;
      }
      const next = { high: "medium", medium: "low", low: "lite" }[this._qualityName()];
      if (!next) {
        this._goStill();
        return;
      }
      this._autoQuality = next;
      this._renderer.setQuality(next);
      this._layout();
    }
  }

  _frame(dt, snap) {
    const tgt = this._skyTarget;
    if (!tgt || !this._renderer) return;
    if (!snap && this._focusKind === "now" && performance.now() - this._targetStamp > 30000 && this._model) {
      this._updateFocus(true);
    }
    let s = this._sky;
    if (!s || snap) {
      s = this._sky = JSON.parse(JSON.stringify(this._skyTarget));
    } else {
      const k = 1 - Math.exp(-dt * 5);
      const kw = 1 - Math.exp(-dt * 2.5);
      for (const key of SKY_VEC3) s[key] = v3mix(s[key], this._skyTarget[key], k);
      s.sunDir = v3norm(s.sunDir);
      s.moonDir = v3norm(s.moonDir);
      s.lightDir = v3norm(s.lightDir);
      for (const key of SKY_FLOAT) s[key] = lerp(s[key], this._skyTarget[key], key === "rain" || key === "snow" || key === "hail" ? kw : k);
      s.moonPhase += wrapPi(this._skyTarget.moonPhase - s.moonPhase) * k;
      s.slant = lerp(s.slant, this._skyTarget.slant, kw);
      s.lightning = lerp(s.lightning, this._skyTarget.lightning, kw);
      s.windSpeed = lerp(s.windSpeed, this._skyTarget.windSpeed, kw);
      s.windDir = [lerp(s.windDir[0], this._skyTarget.windDir[0], kw), lerp(s.windDir[1], this._skyTarget.windDir[1], kw)];
    }
    this._time = (this._time + dt) % 100000;
    this._wind[0] = (this._wind[0] + s.windDir[0] * s.windSpeed * dt) % 4096;
    this._wind[1] = (this._wind[1] + s.windDir[1] * s.windSpeed * dt) % 4096;
    this._stepLightning(dt, s.lightning);
    const kp = snap ? 1 : 1 - Math.exp(-dt * 4);
    this._par = [lerp(this._par[0], this._parTarget[0], kp), lerp(this._par[1], this._parTarget[1], kp)];
    const v = this._view;
    const L = this._flash;
    this._renderer.draw(s, {
      time: this._time,
      wind: this._wind,
      flash: L.v,
      flashAz: L.az,
      bolt: L.bolt,
      boltSeed: L.seed,
      hfov: v.hfov,
      hMin: v.hMin,
      hMax: v.hMax,
      front: v.front,
      par: this._par,
      scenery: SCENERY[this._config.scenery] ?? 1,
      snap,
    });
  }

  _stepLightning(dt, amount) {
    const L = this._flash;
    if (amount > 0.3 && !this._still) {
      L.next -= dt;
      if (L.next <= 0) {
        L.t = 0;
        L.az = (Math.random() - 0.5) * this._view.hfov * 0.75;
        L.hasBolt = Math.random() < 0.65;
        L.seed = Math.random() * 100;
        L.next = (2.2 + Math.random() * 6) / amount;
      }
    }
    L.t += dt;
    const env = L.t < 0.05 ? 1 : L.t < 0.1 ? 0.25 : L.t < 0.17 ? 0.85 : Math.exp(-(L.t - 0.17) * 9);
    L.v = L.t > 1.2 ? 0 : env * Math.min(amount, 1);
    L.bolt = L.hasBolt && L.t < 0.28 ? env : 0;
  }
}

// ---- 95-editor.js ----
// Visual configuration editor backed by Home Assistant's ha-form schema renderer.

async function loadHaForm() {
  if (customElements.get("ha-form")) return;
  try {
    const helpers = await window.loadCardHelpers?.();
    const card = await helpers?.createCardElement({ type: "entities", entities: [] });
    await card?.constructor?.getConfigElement?.();
  } catch (err) {
    /* Fall back to YAML editing if ha-form cannot be loaded. */
  }
}

function editorSchema(hass, config) {
  const kiosk = config?.layout === "kiosk";
  const showClock = config?.show_clock !== undefined ? Boolean(config.show_clock) : kiosk;
  const opt = (prefix, values) => values.map((value) => ({ value, label: t(hass, `${prefix}_${value}`) }));
  return [
    { name: "entity", required: true, selector: { entity: { filter: { domain: "weather" } } } },
    {
      type: "grid",
      name: "",
      schema: [
        { name: "name", selector: { text: {} } },
        { name: "layout", selector: { select: { mode: "dropdown", options: opt("layout", ["card", "kiosk"]) } } },
      ],
    },
    {
      name: "content",
      type: "expandable",
      flatten: true,
      title: t(hass, "section_content"),
      schema: [
        {
          type: "grid",
          name: "",
          schema: [
            { name: "show_metrics", selector: { boolean: {} } },
            { name: "show_hourly", selector: { boolean: {} } },
            { name: "show_daily", selector: { boolean: {} } },
            { name: "show_clock", selector: { boolean: {} } },
          ],
        },
        ...(showClock
          ? [
              {
                type: "grid",
                name: "",
                schema: [
                  { name: "clock_style", selector: { select: { mode: "dropdown", options: opt("clock_style", CLOCK_STYLES) } } },
                  { name: "clock_size", selector: { select: { mode: "dropdown", options: opt("clock_size", CLOCK_SIZES) } } },
                ],
              },
            ]
          : []),
        {
          name: "metrics",
          selector: {
            select: {
              multiple: true,
              reorder: true,
              mode: "list",
              options: METRIC_KEYS.map((value) => ({ value, label: t(hass, value) })),
            },
          },
        },
        {
          type: "grid",
          name: "",
          schema: [
            { name: "hours_to_show", selector: { number: { min: 6, max: 72, step: 1, mode: "box" } } },
            { name: "forecast_days", selector: { number: { min: 1, max: 14, step: 1, mode: "box" } } },
            { name: "decimals", selector: { number: { min: 0, max: 2, step: 1, mode: "box" } } },
          ],
        },
      ],
    },
    {
      name: "sky",
      type: "expandable",
      flatten: true,
      title: t(hass, "section_sky"),
      schema: [
        {
          type: "grid",
          name: "",
          schema: [
            { name: "scenery", selector: { select: { mode: "dropdown", options: opt("scenery", ["mountains", "hills", "none"]) } } },
            { name: "quality", selector: { select: { mode: "dropdown", options: opt("quality", ["auto", "low", "medium", "high", "cinema"]) } } },
          ],
        },
        ...(kiosk ? [] : [{ name: "sky_height", selector: { number: { min: 140, max: 420, step: 10, mode: "slider", unit_of_measurement: "px" } } }]),
        {
          type: "grid",
          name: "",
          schema: [
            { name: "animations", selector: { boolean: {} } },
            { name: "parallax", selector: { boolean: {} } },
          ],
        },
      ],
    },
  ];
}

class CieloWeatherCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._render();
  }

  set hass(hass) {
    const langChanged = this._hass?.language !== hass?.language;
    this._hass = hass;
    if (langChanged) this._schema = null;
    this._render();
  }

  connectedCallback() {
    loadHaForm()
      .then(() => customElements.whenDefined("ha-form"))
      .then(() => this._render());
  }

  _render() {
    if (!this._hass || !this._config || !customElements.get("ha-form")) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.addEventListener("value-changed", (ev) => {
        const config = { ...ev.detail.value };
        const prevLayout = this._config.layout || DEFAULTS.layout;
        const nextLayout = config.layout || DEFAULTS.layout;
        // Preserve layout-specific show_clock default when switching layout without an explicit override.
        if (prevLayout !== nextLayout && this._config.show_clock === undefined) delete config.show_clock;
        for (const [key, value] of Object.entries(DEFAULTS)) {
          if (JSON.stringify(config[key]) === JSON.stringify(value)) delete config[key];
        }
        if (config.show_clock === (nextLayout === "kiosk")) delete config.show_clock;
        for (const key of Object.keys(config)) if (config[key] === "" || config[key] === undefined) delete config[key];
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    // Rebuild the ha-form schema whenever the active language, layout, or clock visibility changes.
    const kiosk = this._config.layout === "kiosk";
    const showClock = this._config.show_clock !== undefined ? Boolean(this._config.show_clock) : kiosk;
    const key = `${langOf(this._hass)}|${kiosk}|${showClock}`;
    if (this._schemaKey !== key) {
      this._schema = editorSchema(this._hass, this._config);
      this._schemaKey = key;
    }
    this._form.hass = this._hass;
    this._form.data = { ...DEFAULTS, show_clock: kiosk, ...this._config };
    this._form.schema = this._schema;
    this._form.computeLabel = (s) => t(this._hass, `editor_${s.name}`, null) ?? s.name;
    this._form.computeHelper = (s) => t(this._hass, `helper_${s.name}`, null);
  }
}

// ---- 99-register.js ----
// Defer custom element registration until Home Assistant initializes its element
// registry; registering too early can trigger "Custom element doesn't exist" errors.

const defineCielo = () => {
  const registry = window.customElements;
  if (!registry.get(CARD_TYPE)) registry.define(CARD_TYPE, CieloWeatherCard);
  if (!registry.get(EDITOR_TYPE)) registry.define(EDITOR_TYPE, CieloWeatherCardEditor);
};

if (window.customElements.get("home-assistant") || window.customElements.get("hc-main")) {
  defineCielo();
} else {
  Promise.race([
    window.customElements.whenDefined("home-assistant"),
    window.customElements.whenDefined("hc-main"),
    new Promise((resolve) => setTimeout(resolve, 30000)),
  ]).then(defineCielo);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === CARD_TYPE)) {
  window.customCards.push({
    type: CARD_TYPE,
    name: "Cielo Weather Card",
    description: "A living sky for any weather entity, with astronomical sun and moon tracking, volumetric clouds, precipitation, and an interactive forecast.",
    preview: true,
    documentationURL: "https://github.com/fabioscarparo/cielo-weather-card",
  });
}

console.info(`%c CIELO-WEATHER-CARD %c ${VERSION} `, "color: #fff; background: #3a72c3; font-weight: 500", "");
