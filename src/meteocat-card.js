import "./meteocat-card-editor.js";
const WORLD_LAND = [[[107.0,77.0],[114.1,75.8],[109.4,74.2],[127.0,73.6],[131.3,70.8],[140.5,72.8],[169.6,68.7],[170.5,70.1],[175.7,69.9],[180,69.0],[180,65.0],[177.4,64.6],[179.2,62.3],[163.5,59.9],[162.1,54.9],[156.8,51.0],[155.9,56.8],[164.5,62.6],[160.1,60.5],[156.7,61.4],[155.0,59.1],[142.2,59.0],[135.1,54.7],[139.9,54.2],[141.4,52.2],[138.2,46.3],[127.5,39.8],[129.1,35.1],[126.5,34.4],[125.3,39.6],[121.1,38.9],[121.6,40.9],[118.0,39.2],[118.9,37.4],[122.4,37.5],[119.2,34.9],[121.9,31.7],[121.7,28.2],[115.9,22.8],[105.9,19.8],[109.3,13.4],[105.2,8.6],[100.1,13.4],[99.2,9.2],[104.2,1.3],[98.3,7.8],[97.2,16.9],[94.2,16.0],[91.4,22.8],[87.0,21.5],[80.3,15.9],[79.9,10.4],[77.5,8.0],[72.6,21.4],[70.5,20.9],[66.4,25.4],[57.4,25.7],[48.0,30.0],[51.8,24.0],[56.4,26.4],[59.8,22.3],[55.3,17.2],[43.5,12.6],[34.9,29.5],[33.9,27.6],[32.4,29.9],[42.7,11.7],[44.6,10.4],[51.1,12.0],[51.0,10.6],[47.7,4.2],[39.2,-4.7],[40.8,-14.7],[34.8,-19.8],[35.6,-23.7],[32.6,-25.7],[32.2,-28.8],[25.8,-33.9],[18.4,-34.1],[11.8,-18.1],[13.7,-10.7],[8.8,-1.1],[9.4,3.7],[4.3,6.3],[-9.0,4.8],[-16.6,12.2],[-17.0,21.9],[-5.9,35.8],[9.5,37.4],[11.1,36.9],[10.3,33.8],[19.1,30.3],[21.5,32.8],[33.8,31.0],[36.2,36.7],[27.6,36.7],[26.2,39.5],[33.5,42.0],[41.7,42.0],[36.7,45.2],[39.1,47.3],[33.9,44.4],[30.7,46.6],[27.7,42.6],[28.8,41.1],[22.6,40.3],[24.0,37.7],[22.5,36.4],[19.5,41.7],[13.1,45.7],[12.6,44.1],[18.5,40.2],[16.9,40.4],[16.1,38.0],[8.9,44.4],[3.1,43.1],[-2.1,36.7],[-8.9,36.9],[-9.4,43.0],[-1.4,44.0],[-1.2,46.0],[-4.6,48.7],[8.1,53.5],[8.5,57.1],[10.6,57.7],[10.9,54.0],[19.7,54.4],[21.6,57.4],[24.1,57.0],[23.3,59.2],[29.1,60.0],[21.3,60.7],[21.5,63.2],[25.4,65.1],[22.2,65.7],[17.8,62.7],[18.8,60.1],[15.9,56.1],[12.9,55.4],[10.4,59.5],[5.7,58.6],[5.0,62.0],[24.5,71.0],[41.1,67.5],[33.2,66.6],[37.0,63.8],[43.9,66.1],[43.5,68.6],[46.3,68.3],[46.3,66.7],[53.7,68.9],[59.9,68.3],[60.6,69.9],[68.5,68.1],[66.7,71.0],[72.6,72.8],[72.4,66.2],[75.1,67.8],[73.1,71.4],[74.7,72.8],[76.4,71.2],[81.5,71.8],[80.5,73.6],[87.2,75.1],[107.0,77.0]],[[-90.5,69.5],[-87.4,67.2],[-85.5,69.9],[-82.6,69.7],[-81.3,67.6],[-93.2,62.0],[-94.7,58.9],[-92.3,57.1],[-82.3,55.1],[-79.9,51.2],[-78.6,52.6],[-79.8,54.7],[-76.5,56.5],[-78.5,58.8],[-78.1,62.3],[-73.8,62.4],[-69.6,61.1],[-67.6,58.2],[-64.6,60.3],[-55.7,52.1],[-66.4,50.2],[-71.1,46.8],[-65.1,49.2],[-64.5,46.2],[-59.8,45.9],[-65.4,43.5],[-64.4,45.3],[-67.1,45.1],[-70.7,43.0],[-70.0,41.6],[-75.5,39.5],[-75.9,37.2],[-76.3,39.2],[-75.7,35.6],[-81.3,31.4],[-80.4,25.2],[-84.1,30.1],[-96.6,28.3],[-97.9,22.4],[-96.3,19.3],[-92.0,18.7],[-87.1,21.5],[-88.9,15.9],[-83.4,15.3],[-83.8,11.1],[-81.4,8.8],[-76.8,8.6],[-71.8,12.4],[-71.7,9.1],[-69.9,12.2],[-68.2,10.6],[-61.9,10.7],[-57.1,6.0],[-51.3,4.2],[-50.4,-0.1],[-40.0,-2.9],[-34.7,-7.3],[-38.7,-13.1],[-40.9,-21.9],[-47.6,-24.9],[-53.8,-34.4],[-58.4,-33.9],[-56.8,-36.9],[-65.1,-41.1],[-63.5,-42.6],[-67.3,-45.6],[-66.0,-48.1],[-71.0,-53.8],[-74.9,-52.3],[-75.6,-48.7],[-74.1,-46.9],[-75.6,-46.6],[-72.7,-42.4],[-74.3,-43.2],[-70.2,-19.8],[-76.0,-14.6],[-81.2,-6.1],[-79.8,-2.7],[-80.9,-1.1],[-77.1,3.8],[-78.2,8.3],[-80.9,7.2],[-85.7,9.9],[-87.5,13.3],[-103.5,18.3],[-114.8,31.8],[-109.4,23.2],[-112.2,24.7],[-124.4,40.3],[-124.7,48.2],[-122.6,47.1],[-122.8,49.0],[-127.4,50.8],[-134.1,58.1],[-147.1,60.9],[-151.7,59.2],[-150.6,61.3],[-158.4,56.0],[-164.8,54.4],[-157.0,58.9],[-162.0,58.7],[-166.1,61.5],[-160.8,64.8],[-168.1,65.7],[-161.7,66.1],[-166.8,68.4],[-156.6,71.4],[-136.5,68.9],[-128.1,70.5],[-108.9,67.4],[-106.2,68.8],[-96.1,67.3],[-94.2,69.1],[-96.5,70.1],[-95.2,71.9],[-90.5,69.5]],[[-27.1,83.5],[-20.8,82.7],[-31.9,82.2],[-12.2,81.3],[-20.0,80.2],[-17.7,80.1],[-19.7,78.8],[-18.5,77.0],[-21.7,76.6],[-19.4,74.3],[-24.8,72.3],[-21.8,70.7],[-26.4,70.2],[-22.3,70.1],[-39.8,65.5],[-43.4,60.1],[-48.3,60.9],[-51.6,63.6],[-54.0,67.2],[-50.9,69.9],[-54.7,69.6],[-51.4,70.6],[-55.8,71.7],[-54.7,72.6],[-58.6,75.5],[-73.3,78.0],[-65.7,79.4],[-68.0,80.1],[-62.7,81.8],[-27.1,83.5]],[[143.6,-13.8],[153.1,-26.1],[152.9,-31.6],[150.0,-37.4],[146.3,-39.0],[140.6,-38.0],[138.2,-34.4],[136.8,-35.3],[137.8,-32.9],[136.0,-34.9],[131.3,-31.5],[118.0,-35.1],[115.0,-34.2],[114.1,-21.8],[120.9,-19.7],[125.7,-14.2],[129.6,-15.0],[132.4,-11.1],[136.5,-11.9],[135.5,-15.0],[140.2,-17.7],[142.5,-10.7],[143.6,-13.8]],[[134.1,-1.2],[135.5,-3.4],[138.3,-1.7],[144.6,-3.9],[150.7,-10.6],[144.7,-7.6],[142.6,-9.3],[137.6,-8.4],[137.9,-5.4],[133.0,-4.1],[132.0,-2.8],[133.7,-2.2],[130.5,-0.9],[134.1,-1.2]],[[-86.6,73.2],[-72.2,71.6],[-61.9,66.9],[-63.9,65.0],[-68.0,66.3],[-64.7,63.4],[-68.8,63.7],[-66.2,61.9],[-77.7,64.2],[-74.0,65.5],[-72.9,67.7],[-89.9,71.2],[-89.4,73.1],[-86.6,73.2]],[[-68.5,83.1],[-61.9,82.6],[-76.9,79.3],[-75.4,78.5],[-80.6,76.2],[-89.5,76.5],[-85.0,77.5],[-88.0,78.4],[-85.1,79.3],[-86.9,80.3],[-81.8,80.5],[-91.6,81.9],[-68.5,83.1]],[[125.2,1.4],[120.2,0.2],[120.9,-1.4],[123.3,-0.6],[121.5,-1.9],[123.2,-5.3],[121.0,-2.6],[119.4,-5.4],[120.0,0.6],[125.2,1.4]],[[-114.2,73.1],[-108.2,71.7],[-108.4,73.1],[-106.5,73.1],[-101.1,69.6],[-113.3,68.5],[-117.3,70.0],[-112.4,70.4],[-119.4,71.6],[-114.2,73.1]],[[117.9,1.8],[119.0,0.9],[116.1,-4.0],[110.2,-2.9],[109.1,-0.5],[109.7,2.0],[116.7,6.9],[119.2,5.4],[117.9,1.8]],[[141.0,37.1],[140.3,35.1],[135.8,33.5],[131.0,33.9],[130.2,31.4],[129.4,33.3],[135.7,35.5],[141.4,41.4],[141.0,37.1]],[[-3.0,58.6],[-3.1,56.0],[1.4,51.3],[-5.2,50.0],[-2.9,54.0],[-6.2,56.8],[-3.0,58.6]],[[-175.0,66.6],[-169.9,66.0],[-173.0,64.3],[-178.7,66.1],[-180,65.0],[-180,69.0],[-175.0,66.6]],[[57.5,70.7],[51.5,72.0],[55.6,75.1],[68.9,76.5],[58.5,74.3],[55.4,72.4],[57.5,70.7]],[[173.0,-40.9],[174.2,-41.3],[173.1,-43.9],[169.3,-46.6],[166.7,-46.2],[173.0,-40.9]],[[50.1,-13.6],[47.1,-24.9],[44.0,-25.0],[44.4,-16.2],[49.2,-12.0],[50.1,-13.6]],[[-79.7,22.8],[-74.2,20.3],[-77.8,19.9],[-81.8,22.6],[-85.0,21.9],[-79.7,22.8]],[[174.6,-36.2],[178.5,-37.7],[175.2,-41.7],[172.6,-34.5],[174.6,-36.2]],[[105.8,-5.9],[102.6,-4.2],[95.3,5.5],[103.8,0.1],[105.8,-5.9]],[[-120.5,71.4],[-125.9,71.9],[-124.9,74.3],[-115.5,73.5],[-120.5,71.4]],[[-94.7,77.1],[-79.8,74.9],[-89.8,74.5],[-97.1,76.8],[-94.7,77.1]],[[18.3,79.7],[21.5,79.0],[15.9,76.8],[10.4,79.7],[18.3,79.7]]];


// Traducciones embebidas
const translations = {
  en: {
    title_default: "Meteocat",
    entity_not_found: "Entity not found: {entity}",
    feels_like: "Feels like {value}°C",
    max_temp: "Max {value}°C",
    min_temp: "Min {value}°C",
    humidity: "{value}%",
    wind: "{value}",
    gust: "Gust",
    precipitation: "{value}",
    precipitation_probability: "{value}%",
    pressure: "{value} hPa",
    uv_index: "{value}",
    solar_global_irradiance: "{value} W/m²",
    eto_daily: "ETo {value} mm",
    eto_hourly: "ETo {value} mm/h",
    below_horizon: "Below horizon",
    above_horizon: "Above horizon",
    azimuth: "{value}°",
    sunrise: "{value}",
    sunset: "{value}",
    lightning_town: "{value}",
    lightning_region: "{value}",
    moon_phase: "{value}",
    illuminated_percentage: "{value}%",
    moonrise: "{value}",
    moonset: "{value}",
    daily_forecast: "Daily Forecast",
    hourly_forecast: "Hourly Forecast",
    daily: "Daily",
    hourly: "Hourly",
    astronomy: "Astronomy",
    astronomy_unavailable: "Astronomy data unavailable",
    sun_title: "Sun",
    moon_title: "Moon",
    sunrise_label: "Sunrise",
    sunset_label: "Sunset",
    moonrise_label: "Moonrise",
    moonset_label: "Moonset",
    daylight_duration: "Daylight",
    solar_noon: "Solar noon",
    next_sunrise: "Next sunrise",
    next_sunset: "Next sunset",
    next_full_moon: "Next full moon",
    next_new_moon: "Next new moon",
    moon_phase_label: "Moon phase",
    moon_visibility: "Visible time",
    moon_distance_label: "Distance",
    moon_day_label: "Lunar day",
    moon_full_event: "Full moon",
    moon_new_event: "New moon",
    golden_hour: "Golden hour",
    blue_hour: "Blue hour",
    twilight: "Twilight",
    night: "Night",
    day: "Day",
    sun_altitude: "Altitude",
    sun_direction: "Direction",
    shadow_1_8m: "Shadow (1.80 m)",
    sun_globe_hint: "Drag to rotate · double-click or double-tap to centre",
    now: "Now",
    center_globe: "Centre globe",
    forecast_slider: "Forecast slider",
    forecast_slider_hint: "Drag or use the arrow keys",
    forecast_start: "Start",
    daylight_slider: "Time of day",
    azimuth_label: "Azimuth",
    elevation: "Elevation",
    elevation_azimuth: "Elevation / Azimuth",
    forecast_trend: "Forecast trend",
    chart_temperature: "Temperature",
    chart_max: "Max",
    chart_min: "Min",
    chart_rain: "Rain",
    chart_rain_max: "max {value} mm",
    chart_first_rain: "Start",
    chart_go_max_temp: "Go to highest temperature",
    chart_go_min_temp: "Go to lowest temperature",
    chart_go_first_rain: "Go to first rain",
    chart_go_max_rain: "Go to peak rain",
    today: "Today",
    tomorrow: "Tomorrow",
    no_forecast_data: "No forecast data available. Check entity or logs.",
    no_hourly_forecast: "Hourly forecasts not supported by this entity.",
    alerts: "Alerts",
    no_alerts: "No alerts",
    active_alerts: "Active alerts = {count}",
    alerts_details: "Alerts details",
    alert_level_active: "Active",
    alert_level_moderate: "Moderate",
    alert_level_high: "High",
    alert_level_very_high: "Very high",
    wind_alert: "Wind",
    rain_intensity_alert: "Rain Intensity",
    rain_intensity_alert_30_min: "Rain Intensity 30 min",
    rain_intensity_alert_3_hours: "Rain Intensity 3 hours",
    rain_alert: "Rain",
    sea_alert: "Sea",
    cold_alert: "Cold",
    warm_alert: "Warm",
    warm_night_alert: "Warm Night",
    snow_alert: "Snow",
    inicio: "Start",
    fin: "End",
    upcoming: "Upcoming",
    ends: "Ends",
    fecha: "Date",
    periodo: "Period",
    comentario: "Comment",
    umbral: "Threshold",
    peligro: "Danger",
    nivel: "Level",
    source: "Source",
    source_api: "API",
    source_public: "Public feed",
    attribution: "Powered by Meteocatpy & Solarmoonpy",
    sun: "Sun",
    mon: "Mon",
    tue: "Tue",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    sat: "Sat",
    unknown: "Unknown",
    new_moon: "New Moon",
    waxing_crescent: "Waxing Crescent",
    first_quarter: "First Quarter",
    waxing_gibbous: "Waxing Gibbous",
    full_moon: "Full Moon",
    waning_gibbous: "Waning Gibbous",
    last_quarter: "Last Quarter",
    waning_crescent: "Waning Crescent",
    clear: "Clear",
    clear_night: "Clear Night",
    sunny: "Sunny",
    partlycloudy: "Partly Cloudy",
    cloudy: "Cloudy",
    rainy: "Rainy",
    pouring: "Pouring",
    lightning_rainy: "Thunderstorm",
    fog: "Fog",
    hail: "Hail",
    snowy: "Snowy",
    snowy_rainy: "Snowy Rainy",
    threshold: {
      alert_wind: {
        wind_gusts_25: "Wind gusts > 25 m/s",
        microburst: "Microburst",
        tornadoes: "Tornadoes or waterspouts",
        wind_40: "Max. wind speed > 40 m/s",
        wind_35: "Max. wind speed > 35 m/s",
        wind_30: "Max. wind speed > 30 m/s",
        wind_25: "Max. wind speed > 25 m/s",
        wind_20: "Max. wind speed > 20 m/s",
        wind_72: "Max. wind speed > 72 km/h",
        wind_90: "Max. wind speed > 90 km/h",
        wind_108: "Max. wind speed > 108 km/h",
        wind_126: "Max. wind speed > 126 km/h",
        wind_144: "Max. wind speed > 144 km/h",
        unknown: "Unknown",
      },
      alert_rain_intensity: {
        hail_2_cm: "Hail with diameter > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensity > 40 mm / 30 minutes",
        intensity_20_30: "Intensity > 20 mm / 30 minutes",
        intensity_60_3: "Intensity > 60 mm / 3 hours",
        intensity_90_3: "Intensity > 90 mm / 3 hours",
        unknown: "Unknown",
      },
      alert_rain_intensity_30_min: {
        hail_2_cm: "Hail with diameter > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensity > 40 mm / 30 minutes",
        intensity_20_30: "Intensity > 20 mm / 30 minutes",
        intensity_60_3: "Intensity > 60 mm / 3 hours",
        intensity_90_3: "Intensity > 90 mm / 3 hours",
        unknown: "Unknown",
      },
      alert_rain_intensity_3_hours: {
        hail_2_cm: "Hail with diameter > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensity > 40 mm / 30 minutes",
        intensity_20_30: "Intensity > 20 mm / 30 minutes",
        intensity_60_3: "Intensity > 60 mm / 3 hours",
        intensity_90_3: "Intensity > 90 mm / 3 hours",
        unknown: "Unknown",
      },
      alert_rain: {
        microburst: "Microburst",
        rain_200_24: "Amount > 200 mm /24 hours",
        rain_100_24: "Amount > 100 mm /24 hours",
        unknown: "Unknown",
      },
      alert_sea: {
        microburst: "Microburst",
        tornadoes: "Tornadoes or waterspouts",
        waves_4: "Waves > 4.00 meters (rough sea)",
        waves_2_50: "Waves > 2.50 meters (tidal)",
        unknown: "Unknown",
      },
      alert_cold: {
        cold_very_intense: "Very intense cold",
        cold_intense: "Intense cold",
        unknown: "Unknown",
      },
      alert_warm: {
        heat_very_intense: "Very intense hot",
        heat_intense: "Intense heat",
        unknown: "Unknown",
      },
      alert_warm_night: {
        heat_night_very_intense: "Very intense night heat",
        heat_night_intense: "Intense night heat",
        unknown: "Unknown",
      },
      alert_snow: {
        hail_2_cm: "Hail with diameter > 2 cm",
        thickness_50_at_1000: "Thickness > 50 cm at altitudes above 1000 meters up to 1500 meters",
        thickness_30_at_800: "Thickness > 30 cm at altitudes above 800 meters up to 1000 meters",
        thickness_20_at_600: "Thickness > 20 cm at altitudes above 600 meters up to 800 meters",
        thickness_20_at_1000: "Thickness > 20 cm at altitudes above 1000 meters up to 1500 meters",
        thickness_15_at_300: "Thickness > 15 cm at altitudes above 300 meters up to 600 meters",
        thickness_10_at_800: "Thickness > 10 cm at altitudes above 800 meters up to 1000 meters",
        thickness_5_at_300: "Thickness > 5 cm at altitudes below 300 meters",
        thickness_5_at_600: "Thickness > 5 cm at altitudes above 600 meters up to 800 meters",
        thickness_2_at_400: "Thickness > 2 cm at altitudes above 400 meters",
        thickness_2_at_300: "Thickness > 2 cm at altitudes above 300 meters up to 600 meters",
        thickness_0_at_300: "Thickness ≥ 0 cm at altitudes below 300 meters",
        thickness_0_at_200: "Thickness ≥ 0 cm at altitudes above 200 meters",
        unknown: "Unknown",
      },
    },
    cardinal_directions: [
      "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
      "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"
    ]
  },
  es: {
    title_default: "Meteocat",
    entity_not_found: "Entidad no encontrada: {entity}",
    feels_like: "Sensación {value}°C",
    max_temp: "Máx {value}°C",
    min_temp: "Mín {value}°C",
    humidity: "{value}%",
    wind: "{value}",
    gust: "Ráfaga",
    precipitation: "{value}",
    precipitation_probability: "{value}%",
    pressure: "{value} hPa",
    uv_index: "{value}",
    solar_global_irradiance: "{value} W/m²",
    eto_daily: "ETo {value} mm",
    eto_hourly: "ETo {value} mm/h",
    below_horizon: "Bajo horizonte",
    above_horizon: "Sobre horizonte",
    azimuth: "{value}°",
    sunrise: "{value}",
    sunset: "{value}",
    lightning_town: "{value}",
    lightning_region: "{value}",
    moon_phase: "{value}",
    illuminated_percentage: "{value}%",
    moonrise: "{value}",
    moonset: "{value}",
    daily_forecast: "Pronóstico diario",
    hourly_forecast: "Pronóstico horario",
    daily: "Diario",
    hourly: "Horario",
    astronomy: "Astronomía",
    astronomy_unavailable: "Datos astronómicos no disponibles",
    sun_title: "Sol",
    moon_title: "Luna",
    sunrise_label: "Amanecer",
    sunset_label: "Atardecer",
    moonrise_label: "Salida de la luna",
    moonset_label: "Puesta de la luna",
    daylight_duration: "Duración del día",
    solar_noon: "Mediodía solar",
    next_sunrise: "Siguiente amanecer",
    next_sunset: "Siguiente atardecer",
    next_full_moon: "Próxima luna llena",
    next_new_moon: "Próxima luna nueva",
    moon_phase_label: "Fase lunar",
    moon_visibility: "Tiempo visible",
    moon_distance_label: "Distancia",
    moon_day_label: "Día lunar",
    moon_full_event: "Luna llena",
    moon_new_event: "Luna nueva",
    golden_hour: "Hora dorada",
    blue_hour: "Hora azul",
    twilight: "Crepúsculo",
    night: "Noche",
    day: "Día",
    sun_altitude: "Altitud",
    sun_direction: "Dirección",
    shadow_1_8m: "Sombra (1,80 m)",
    sun_globe_hint: "Arrastra para girar · doble clic o doble toque para centrar",
    now: "Ahora",
    center_globe: "Centrar globo",
    forecast_slider: "Desplazar previsión",
    forecast_slider_hint: "Desliza o usa las flechas",
    forecast_start: "Inicio",
    daylight_slider: "Hora del día",
    azimuth_label: "Acimut",
    elevation: "Elevación",
    elevation_azimuth: "Elevación / Acimut",
    forecast_trend: "Tendencia de la previsión",
    chart_temperature: "Temperatura",
    chart_max: "Máx",
    chart_min: "Mín",
    chart_rain: "Lluvia",
    chart_rain_max: "máx. {value} mm",
    chart_first_rain: "Inicio",
    chart_go_max_temp: "Ir a la temperatura máxima",
    chart_go_min_temp: "Ir a la temperatura mínima",
    chart_go_first_rain: "Ir a la primera lluvia",
    chart_go_max_rain: "Ir a la lluvia máxima",
    today: "Hoy",
    tomorrow: "Mañana",
    no_forecast_data: "No hay datos de pronóstico disponibles. Verifica la entidad o los registros.",
    no_hourly_forecast: "Pronósticos horarios no soportados por esta entidad.",
    alerts: "Alertas",
    no_alerts: "Sin alertas",
    active_alerts: "Alertas activas = {count}",
    alerts_details: "Detalles de alertas",
    alert_level_active: "Activa",
    alert_level_moderate: "Moderado",
    alert_level_high: "Alto",
    alert_level_very_high: "Muy alto",
    wind_alert: "Viento",
    rain_intensity_alert: "Intensidad de lluvia",
    rain_intensity_alert_30_min: "Intensidad de lluvia 30 min",
    rain_intensity_alert_3_hours: "Intensidad de lluvia 3 horas",
    rain_alert: "Lluvia",
    sea_alert: "Mar",
    cold_alert: "Frío",
    warm_alert: "Calor",
    warm_night_alert: "Noche cálida",
    snow_alert: "Nieve",
    inicio: "Inicio",
    fin: "Fin",
    upcoming: "Prevista",
    ends: "Finaliza",
    fecha: "Fecha",
    periodo: "Período",
    comentario: "Comentario",
    umbral: "Umbral",
    peligro: "Peligro",
    nivel: "Nivel",
    source: "Origen",
    source_api: "API",
    source_public: "Feed público",
    attribution: "Powered by Meteocatpy & Solarmoonpy",
    sun: "Dom",
    mon: "Lun",
    tue: "Mar",
    wed: "Mié",
    thu: "Jue",
    fri: "Vie",
    sat: "Sáb",
    unknown: "Desconocido",
    new_moon: "Luna nueva",
    waxing_crescent: "Luna creciente",
    first_quarter: "Cuarto creciente",
    waxing_gibbous: "Gibosa creciente",
    full_moon: "Luna llena",
    waning_gibbous: "Gibosa menguante",
    last_quarter: "Cuarto menguante",
    waning_crescent: "Luna menguante",
    clear: "Despejado",
    clear_night: "Noche despejada",
    sunny: "Soleado",
    partlycloudy: "Parcialmente nublado",
    cloudy: "Nublado",
    rainy: "Lluvioso",
    pouring: "Lluvia intensa",
    lightning_rainy: "Tormenta",
    fog: "Niebla",
    hail: "Granizo",
    snowy: "Nevado",
    snowy_rainy: "Nieve y lluvia",
    threshold: {
      alert_wind: {
        wind_gusts_25: "Ráfagas de viento > 25 m/s",
        microburst: "Microburst",
        tornadoes: "Tornados o trombas marinas",
        wind_40: "Velocidad máxima del viento > 40 m/s",
        wind_35: "Velocidad máxima del viento > 35 m/s",
        wind_30: "Velocidad máxima del viento > 30 m/s",
        wind_25: "Velocidad máxima del viento > 25 m/s",
        wind_20: "Velocidad máxima del viento > 20 m/s",
        wind_72: "Velocidad máxima del viento > 72 km/h",
        wind_90: "Velocidad máxima del viento > 90 km/h",
        wind_108: "Velocidad máxima del viento > 108 km/h",
        wind_126: "Velocidad máxima del viento > 126 km/h",
        wind_144: "Velocidad máxima del viento > 144 km/h",
        unknown: "Desconocido",
      },
      alert_rain_intensity: {
        hail_2_cm: "Granizo con diámetro > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensidad > 40 mm / 30 minutos",
        intensity_20_30: "Intensidad > 20 mm / 30 minutos",
        intensity_60_3: "Intensidad > 60 mm / 3 horas",
        intensity_90_3: "Intensidad > 90 mm / 3 horas",
        unknown: "Desconocido",
      },
      alert_rain_intensity_30_min: {
        hail_2_cm: "Granizo con diámetro > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensidad > 40 mm / 30 minutos",
        intensity_20_30: "Intensidad > 20 mm / 30 minutos",
        intensity_60_3: "Intensidad > 60 mm / 3 horas",
        intensity_90_3: "Intensidad > 90 mm / 3 horas",
        unknown: "Desconocido",
      },
      alert_rain_intensity_3_hours: {
        hail_2_cm: "Granizo con diámetro > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensidad > 40 mm / 30 minutos",
        intensity_20_30: "Intensidad > 20 mm / 30 minutos",
        intensity_60_3: "Intensidad > 60 mm / 3 horas",
        intensity_90_3: "Intensidad > 90 mm / 3 horas",
        unknown: "Desconocido",
      },
      alert_rain: {
        microburst: "Microburst",
        rain_200_24: "Cantidad > 200 mm / 24 horas",
        rain_100_24: "Cantidad > 100 mm / 24 horas",
        unknown: "Desconocido",
      },
      alert_sea: {
        microburst: "Microburst",
        tornadoes: "Tornados o trombas marinas",
        waves_4: "Olas > 4,00 metros (mar gruesa)",
        waves_2_50: "Olas > 2,50 metros (marejada)",
        unknown: "Desconocido",
      },
      alert_cold: {
        cold_very_intense: "Frío muy intenso",
        cold_intense: "Frío intenso",
        unknown: "Desconocido",
      },
      alert_warm: {
        heat_very_intense: "Calor muy intenso",
        heat_intense: "Calor intenso",
        unknown: "Desconocido",
      },
      alert_warm_night: {
        heat_night_very_intense: "Calor nocturno muy intenso",
        heat_night_intense: "Calor nocturno intenso",
        unknown: "Desconocido",
      },
      alert_snow: {
        hail_2_cm: "Granizo con diámetro > 2 cm",
        thickness_50_at_1000: "Grosor > 50 cm en cotas superiores a 1000 metros hasta 1500 metros",
        thickness_30_at_800: "Grosor > 30 cm en cotas superiores a 800 metros hasta 1000 metros",
        thickness_20_at_600: "Grosor > 20 cm en cotas superiores a 600 metros hasta 800 metros",
        thickness_20_at_1000: "Grosor > 20 cm en cotas superiores a 1000 metros hasta 1500 metros",
        thickness_15_at_300: "Grosor > 15 cm en cotas superiores a 300 metros hasta 600 metros",
        thickness_10_at_800: "Grosor > 10 cm en cotas superiores a 800 metros hasta 1000 metros",
        thickness_5_at_300: "Grosor > 5 cm en cotas inferiores a 300 metros",
        thickness_5_at_600: "Grosor > 5 cm en cotas superiores a 600 metros hasta 800 metros",
        thickness_2_at_400: "Grosor > 2 cm en cotas superiores a 400 metros",
        thickness_2_at_300: "Grosor > 2 cm en cotas superiores a 300 metros hasta 600 metros",
        thickness_0_at_300: "Grosor ≥ 0 cm en cotas inferiores a 300 metros",
        thickness_0_at_200: "Grosor ≥ 0 cm en cotas superiores a 200 metros",
        unknown: "Desconocido",
      },
    },
    cardinal_directions: [
      "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
      "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"
    ]
  },
  ca: {
    title_default: "Meteocat",
    entity_not_found: "Entitat no trobada: {entity}",
    feels_like: "Sensació {value}°C",
    max_temp: "Màx {value}°C",
    min_temp: "Mín {value}°C",
    humidity: "{value}%",
    wind: "{value}",
    gust: "Ràfega",
    precipitation: "{value}",
    precipitation_probability: "{value}%",
    pressure: "{value} hPa",
    uv_index: "{value}",
    solar_global_irradiance: "{value} W/m²",
    eto_daily: "ETo {value} mm",
    eto_hourly: "ETo {value} mm/h",
    below_horizon: "Sota horitzó",
    above_horizon: "Sobre horitzó",
    azimuth: "{value}°",
    sunrise: "{value}",
    sunset: "{value}",
    lightning_town: "{value}",
    lightning_region: "{value}",
    moon_phase: "{value}",
    illuminated_percentage: "{value}%",
    moonrise: "{value}",
    moonset: "{value}",
    daily_forecast: "Previsió diària",
    hourly_forecast: "Previsió horària",
    daily: "Diari",
    hourly: "Horari",
    astronomy: "Astronomia",
    astronomy_unavailable: "Dades astronòmiques no disponibles",
    sun_title: "Sol",
    moon_title: "Lluna",
    sunrise_label: "Sortida del sol",
    sunset_label: "Posta del sol",
    moonrise_label: "Sortida de la lluna",
    moonset_label: "Posta de la lluna",
    daylight_duration: "Durada del dia",
    solar_noon: "Migdia solar",
    next_sunrise: "Propera sortida del sol",
    next_sunset: "Propera posta del sol",
    next_full_moon: "Propera lluna plena",
    next_new_moon: "Propera lluna nova",
    moon_phase_label: "Fase lunar",
    moon_visibility: "Temps visible",
    moon_distance_label: "Distància",
    moon_day_label: "Dia lunar",
    moon_full_event: "Lluna plena",
    moon_new_event: "Lluna nova",
    golden_hour: "Hora daurada",
    blue_hour: "Hora blava",
    twilight: "Crepuscle",
    night: "Nit",
    day: "Dia",
    sun_altitude: "Altitud",
    sun_direction: "Direcció",
    shadow_1_8m: "Ombra (1,80 m)",
    sun_globe_hint: "Arrossega per girar · doble clic o doble toc per centrar",
    now: "Ara",
    center_globe: "Centrar globus",
    forecast_slider: "Desplaça la previsió",
    forecast_slider_hint: "Llisca o usa les fletxes",
    forecast_start: "Inici",
    daylight_slider: "Hora del dia",
    azimuth_label: "Azimut",
    elevation: "Elevació",
    elevation_azimuth: "Elevació / Azimut",
    forecast_trend: "Tendència de la previsió",
    chart_temperature: "Temperatura",
    chart_max: "Màx",
    chart_min: "Mín",
    chart_rain: "Pluja",
    chart_rain_max: "màx. {value} mm",
    chart_first_rain: "Inici",
    chart_go_max_temp: "Anar a la temperatura màxima",
    chart_go_min_temp: "Anar a la temperatura mínima",
    chart_go_first_rain: "Anar a la primera pluja",
    chart_go_max_rain: "Anar a la pluja màxima",
    today: "Avui",
    tomorrow: "Demà",
    no_forecast_data: "No hi ha dades de previsió disponibles. Comprova l'entitat o els registres.",
    no_hourly_forecast: "Previsions horàries no suportades per aquesta entitat.",
    alerts: "Alertes",
    no_alerts: "Sense alertes",
    active_alerts: "Alertes actives = {count}",
    alerts_details: "Detalls de les alertes",
    alert_level_active: "Activa",
    alert_level_moderate: "Moderat",
    alert_level_high: "Alt",
    alert_level_very_high: "Molt alt",
    wind_alert: "Vent",
    rain_intensity_alert: "Intensitat de pluja",
    rain_intensity_alert_30_min: "Intensitat de pluja 30 min",
    rain_intensity_alert_3_hours: "Intensitat de pluja 3 hores",
    rain_alert: "Pluja",
    sea_alert: "Mar",
    cold_alert: "Fred",
    warm_alert: "Calor",
    warm_night_alert: "Nit càlida",
    snow_alert: "Neu",
    inicio: "Inici",
    fin: "Fi",
    upcoming: "Prevista",
    ends: "Finalitza",
    fecha: "Data",
    periodo: "Període",
    comentario: "Comentari",
    umbral: "Llindar",
    peligro: "Perill",
    nivel: "Nivell",
    source: "Origen",
    source_api: "API",
    source_public: "Feed públic",
    attribution: "Powered by Meteocatpy & Solarmoonpy",
    sun: "Dg",
    mon: "Dl",
    tue: "Dt",
    wed: "Dc",
    thu: "Dj",
    fri: "Dv",
    sat: "Ds",
    unknown: "Desconegut",
    new_moon: "Lluna nova",
    waxing_crescent: "Lluna creixent",
    first_quarter: "Quart creixent",
    waxing_gibbous: "Gibosa creixent",
    full_moon: "Lluna plena",
    waning_gibbous: "Gibosa minvant",
    last_quarter: "Quart minvant",
    waning_crescent: "Lluna minvant",
    clear: "Clar",
    clear_night: "Nit serena",
    sunny: "Assolellat",
    partlycloudy: "Parcialment ennuvolat",
    cloudy: "Ennuvolat",
    rainy: "Plujós",
    pouring: "Tempesta",
    lightning_rainy: "Tempesta amb llamps",
    fog: "Boira",
    hail: "Calamarsa",
    snowy: "Nevat",
    snowy_rainy: "Aiguaneu",
    threshold: {
      alert_wind: {
        wind_gusts_25: "Ràfegues de vent > 25 m/s",
        microburst: "Microburst",
        tornadoes: "Tornados o trombes marines",
        wind_40: "Velocitat màx. del vent > 40 m/s",
        wind_35: "Velocitat màx. del vent > 35 m/s",
        wind_30: "Velocitat màx. del vent > 30 m/s",
        wind_25: "Velocitat màx. del vent > 25 m/s",
        wind_20: "Velocitat màx. del vent > 20 m/s",
        wind_72: "Velocitat màx. del vent > 72 km/h",
        wind_90: "Velocitat màx. del vent > 90 km/h",
        wind_108: "Velocitat màx. del vent > 108 km/h",
        wind_126: "Velocitat màx. del vent > 126 km/h",
        wind_144: "Velocitat màx. del vent > 144 km/h",
        unknown: "Desconegut",
      },
      alert_rain_intensity: {
        hail_2_cm: "Calamarsa amb diàmetre > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensitat > 40 mm / 30 minuts",
        intensity_20_30: "Intensitat > 20 mm / 30 minuts",
        intensity_60_3: "Intensitat > 60 mm / 3 hores",
        intensity_90_3: "Intensitat > 90 mm / 3 hores",
        unknown: "Desconegut",
      },
      alert_rain_intensity_30_min: {
        hail_2_cm: "Calamarsa amb diàmetre > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensitat > 40 mm / 30 minuts",
        intensity_20_30: "Intensitat > 20 mm / 30 minuts",
        intensity_60_3: "Intensitat > 60 mm / 3 hores",
        intensity_90_3: "Intensitat > 90 mm / 3 hores",
        unknown: "Desconegut",
      },
      alert_rain_intensity_3_hours: {
        hail_2_cm: "Calamarsa amb diàmetre > 2 cm",
        microburst: "Microburst",
        intensity_40_30: "Intensitat > 40 mm / 30 minuts",
        intensity_20_30: "Intensitat > 20 mm / 30 minuts",
        intensity_60_3: "Intensitat > 60 mm / 3 hores",
        intensity_90_3: "Intensitat > 90 mm / 3 hores",
        unknown: "Desconegut",
      },
      alert_rain: {
        microburst: "Microburst",
        rain_200_24: "Quantitat > 200 mm / 24 hores",
        rain_100_24: "Quantitat > 100 mm / 24 hores",
        unknown: "Desconegut",
      },
      alert_sea: {
        microburst: "Microburst",
        tornadoes: "Tornados o trombes marines",
        waves_4: "Ones > 4,00 metres (mar aspra)",
        waves_2_50: "Ones > 2,50 metres (marejada)",
        unknown: "Desconegut",
      },
      alert_cold: {
        cold_very_intense: "Fred molt intens",
        cold_intense: "Fred intens",
        unknown: "Desconegut",
      },
      alert_warm: {
        heat_very_intense: "Calor molt intens",
        heat_intense: "Calor intens",
        unknown: "Desconegut",
      },
      alert_warm_night: {
        heat_night_very_intense: "Calor nocturn molt intens",
        heat_night_intense: "Calor nocturn intens",
        unknown: "Desconegut",
      },
      alert_snow: {
        hail_2_cm: "Calamarsa amb diàmetre > 2 cm",
        thickness_50_at_1000: "Gruix > 50 cm a cotes superiors a 1000 metres fins a 1500 metres",
        thickness_30_at_800: "Gruix > 30 cm a cotes superiors a 800 metres fins a 1000 metres",
        thickness_20_at_600: "Gruix > 20 cm a cotes superiors a 600 metres fins a 800 metres",
        thickness_20_at_1000: "Gruix > 20 cm a cotes superiors a 1000 metres fins a 1500 metres",
        thickness_15_at_300: "Gruix > 15 cm a cotes superiors a 300 metres fins a 600 metres",
        thickness_10_at_800: "Gruix > 10 cm a cotes superiors a 800 metres fins a 1000 metres",
        thickness_5_at_300: "Gruix > 5 cm a cotes inferiors a 300 metres",
        thickness_5_at_600: "Gruix > 5 cm a cotes superiors a 600 metres fins a 800 metres",
        thickness_2_at_400: "Gruix > 2 cm a cotes superiors a 400 metres",
        thickness_2_at_300: "Gruix > 2 cm a cotes superiors a 300 metres fins a 600 metres",
        thickness_0_at_300: "Gruix ≥ 0 cm a cotes inferiors a 300 metres",
        thickness_0_at_200: "Gruix ≥ 0 cm a cotes superiors a 200 metres",
        unknown: "Desconegut",
      },
    },
    cardinal_directions: [
      "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
      "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"
    ]
  },
};

// Helper para obtener traducciones
function getTranslation(hass, key, params = {}, fallback = key) {
  const lang = hass?.language || 'en';
  let text = translations[lang]?.[key] || translations.en[key] || fallback;
  Object.entries(params).forEach(([param, value]) => {
    text = text.replace(`{${param}}`, value);
  });
  return text;
}

// Helper para obtener traducciones de umbral según el tipo de alerta
function getThresholdTranslation(hass, alertKey, thresholdValue, fallback = thresholdValue) {
  const lang = hass?.language || 'en';
  const thresholdTranslations = translations[lang]?.threshold?.[alertKey] || translations.en.threshold[alertKey] || {};
  return thresholdTranslations[thresholdValue] || fallback;
}

function getAlertSourceLabel(hass, source) {
  if (source === "public") return getTranslation(hass, "source_public");
  if (source === "api") return getTranslation(hass, "source_api");
  return source || getTranslation(hass, "unknown");
}

// Helper para obtener el color y la etiqueta de la escala SMP segun el grado de peligro
function getAlertLevelMeta(hass, danger) {
  const level = Number.parseInt(danger, 10);
  if (!Number.isFinite(level) || level <= 0) {
    return {
      key: "active",
      color: "#546e7a",
      background: "#dfe6e9",
      textColor: "#34464e",
      label: getTranslation(hass, "alert_level_active"),
    };
  }
  if (level <= 2) {
    return {
      key: "moderate",
      color: "#8a6d00",
      background: "#ffe79a",
      textColor: "#5f4b00",
      label: getTranslation(hass, "alert_level_moderate"),
    };
  }
  if (level <= 4) {
    return {
      key: "high",
      color: "#c2410c",
      background: "#ffd08a",
      textColor: "#4a1f00",
      label: getTranslation(hass, "alert_level_high"),
    };
  }
  return {
    key: "very_high",
    color: "#b71c1c",
    background: "#ffc9cc",
    textColor: "#6b1b1b",
    label: getTranslation(hass, "alert_level_very_high"),
  };
}

function getNoAlertMeta(hass) {
  return {
    key: "none",
    color: "#2e7d32",
    background: "#dff3d8",
    textColor: "#1f4d1f",
    label: getTranslation(hass, "no_alerts"),
  };
}

// Helper para obtener el array de direcciones cardinales traducidas
function getCardinalDirections(hass) {
  const lang = hass?.language || 'en';
  return translations[lang]?.cardinal_directions || translations.en.cardinal_directions;
}

const MARKETPLACE_ICON_PATH = "/local/community/meteocat-card/icons/";
const MANUAL_ICON_PATH = "/local/meteocat-card/icons/";
const LEGACY_HACS_ICON_PREFIX = "/hacsfiles/meteocat-card";
const EFFECT_ASSET_FILES = [
  "cloud-1.webp",
  "cloud-2.webp",
  "cloud-3.webp",
  "bolt.webp",
  "rain-texture.webp",
  "fog-1.webp",
  "fog-2.webp",
];
const EFFECT_ASSET_CACHE = new Map();
const CLOUD_SPRITE_ASPECTS = {
  "cloud-1": 1.99,
  "cloud-2": 3.05,
  "cloud-3": 1.61,
};
const DARK_CLOUD_KINDS = new Set([
  "rain",
  "pouring",
  "storm",
  "storm-rain",
  "exceptional",
  "tropical",
]);
const HEADER_CLOUD_KINDS = new Set([
  "partly-day",
  "partly-night",
  "cloudy",
  "rain",
  "pouring",
  "storm",
  "storm-rain",
  "hail",
  "snow",
  "sleet",
  "exceptional",
  "tropical",
]);
const FORECAST_ITEM_WIDTH = 108;
const FORECAST_ITEM_CENTER = 50;
const FORECAST_CHART_HEIGHT = 150;

function normalizeIconPathType(type) {
  return type === "manual" ? "manual" : "marketplace";
}

function normalizeIconPack(pack) {
  return pack === "photoreal" || pack === "photoreal_header"
    ? pack
    : "classic";
}

function normalizeWeatherEffects(value) {
  return value === "subtle" || value === "full" ? value : "off";
}

function fxRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function fxSeed(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

const WEATHER_EFFECTS_CSS = `
  :host { position: relative; display: block; }
  ha-card { position: relative; }
  .mc-content { position: relative; z-index: 1; }
  ha-card.mc-fx-active.mc-dark-theme .header,
  ha-card.mc-fx-active.mc-dark-theme .town-name,
  ha-card.mc-fx-active.mc-dark-theme .station-timestamp,
  ha-card.mc-fx-active.mc-dark-theme .current-condition,
  ha-card.mc-fx-active.mc-dark-theme .current-temp,
  ha-card.mc-fx-active.mc-dark-theme .current-feels {
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.95), 0 0 10px rgba(0, 0, 0, 0.75);
  }
  ha-card.mc-fx-active.mc-dark-theme .town-name,
  ha-card.mc-fx-active.mc-dark-theme .station-timestamp,
  ha-card.mc-fx-active.mc-dark-theme .current-feels {
    color: #ffffff;
  }
  ha-card.mc-fx-active.mc-has-clouds:not(.mc-dark-theme) .header,
  ha-card.mc-fx-active.mc-has-clouds:not(.mc-dark-theme) .town-name,
  ha-card.mc-fx-active.mc-has-clouds:not(.mc-dark-theme) .station-timestamp,
  ha-card.mc-fx-active.mc-has-clouds:not(.mc-dark-theme) .current-temp,
  ha-card.mc-fx-active.mc-has-clouds:not(.mc-dark-theme) .current-feels {
    color: #ffffff;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.95), 0 0 10px rgba(0, 0, 0, 0.75);
  }
  .mc-effects {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 12px);
    pointer-events: none;
    contain: layout paint;
    --mc-fx-sun-x: 66px;
    --mc-fx-sun-y: 136px;
    --mc-fx-snow: #ffffff;
    --mc-fx-snow-shadow: rgba(62, 104, 136, 0.55);
    --mc-fx-star: #ffffff;
    --mc-fx-star-glow: rgba(200, 228, 255, 0.95);
    --mc-fx-rain: rgba(176, 216, 255, 0.9);
    --mc-fx-cloud-top: rgba(248, 252, 255, 0.92);
    --mc-fx-cloud-mid: rgba(222, 236, 248, 0.72);
    --mc-fx-cloud-bottom: rgba(168, 196, 222, 0.58);
    --mc-fx-cloud-shadow: rgba(8, 18, 30, 0.3);
    --mc-fx-fog: rgba(222, 232, 238, 0.55);
    --mc-fx-wind: rgba(214, 238, 255, 0.8);
    --mc-fx-flash-max: 0.34;
  }
  :host(.narrow) .mc-effects { --mc-fx-sun-x: 40px; --mc-fx-sun-y: 106px; }
  @media (prefers-color-scheme: light) {
    .mc-effects {
      --mc-fx-snow: #93c6ea;
      --mc-fx-snow-shadow: rgba(40, 80, 110, 0.35);
      --mc-fx-star: #f5b942;
      --mc-fx-star-glow: rgba(245, 185, 66, 0.85);
      --mc-fx-rain: rgba(84, 142, 202, 0.85);
      --mc-fx-cloud-top: rgba(255, 255, 255, 0.98);
      --mc-fx-cloud-mid: rgba(226, 236, 244, 0.9);
      --mc-fx-cloud-bottom: rgba(146, 172, 196, 0.72);
      --mc-fx-cloud-shadow: rgba(40, 70, 100, 0.18);
      --mc-fx-fog: rgba(128, 150, 166, 0.42);
      --mc-fx-wind: rgba(112, 164, 204, 0.75);
    }
  }
  .mc-fx-level-full { --mc-fx-flash-max: 0.72; }
  .mc-fx-off { display: none; }
  .mc-effects::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--mc-fx-ambient, none);
    opacity: 0.5;
  }
  .mc-fx-level-full::before { opacity: 1; }
  .mc-fx-p { position: absolute; display: block; pointer-events: none; will-change: transform, opacity; }

  .mc-fx-rain {
    top: -10%;
    left: var(--x);
    width: var(--w, 1.6px);
    height: var(--l, 15px);
    border-radius: 1px;
    background: linear-gradient(to bottom, transparent 0%, var(--mc-fx-rain) 100%);
    opacity: var(--o, 0.6);
    transform: rotate(8deg);
    animation: mc-fx-rain var(--t, 1s) linear var(--d, 0s) infinite;
  }
  @keyframes mc-fx-rain {
    0% { transform: translate3d(0, 0, 0) rotate(8deg); }
    100% { transform: translate3d(var(--dx, -36px), 1150px, 0) rotate(8deg); }
  }

  .mc-fx-snow {
    top: -8%;
    left: var(--x);
    width: var(--s, 8px);
    height: var(--s, 8px);
    border-radius: 50%;
    background: var(--mc-fx-snow);
    box-shadow: 0 1px 3px var(--mc-fx-snow-shadow);
    opacity: var(--o, 0.85);
    animation: mc-fx-snow var(--t, 9s) linear var(--d, 0s) infinite;
  }
  @keyframes mc-fx-snow {
    0% { transform: translate3d(0, 0, 0); }
    25% { transform: translate3d(var(--sway, 18px), 300px, 0); }
    50% { transform: translate3d(calc(var(--sway, 18px) * -1), 600px, 0); }
    75% { transform: translate3d(var(--sway, 18px), 900px, 0); }
    100% { transform: translate3d(0, 1200px, 0); }
  }

  .mc-fx-hail {
    top: -6%;
    left: var(--x);
    width: var(--s, 5px);
    height: var(--s, 5px);
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #ffffff, #cfe7ff 60%, #9cc5e8);
    box-shadow: 0 0 3px rgba(255, 255, 255, 0.8), 0 1px 2px rgba(40, 80, 120, 0.4);
    opacity: var(--o, 0.95);
    animation: mc-fx-hail var(--t, 1s) linear var(--d, 0s) infinite;
  }
  @keyframes mc-fx-hail {
    0% { transform: translate3d(0, 0, 0); }
    100% { transform: translate3d(var(--dx, -18px), 1200px, 0); }
  }

  .mc-fx-star {
    left: 0;
    top: 0;
    width: var(--s, 2px);
    height: var(--s, 2px);
    border-radius: 50%;
    background: var(--mc-fx-star);
    box-shadow: 0 0 6px var(--mc-fx-star-glow);
    opacity: 0.15;
    animation: mc-fx-twinkle var(--t, 8s) ease-in-out var(--d, 0s) infinite;
  }
  @keyframes mc-fx-twinkle {
    0%, 100% { opacity: 0.15; transform: scale(0.75); }
    50% { opacity: var(--o, 0.95); transform: scale(1.25); }
  }

  .mc-fx-mote {
    left: var(--x);
    top: var(--y);
    width: var(--s, 4px);
    height: var(--s, 4px);
    border-radius: 50%;
    background: rgba(255, 224, 150, 0.92);
    box-shadow: 0 0 7px rgba(255, 196, 92, 0.85);
    opacity: 0.2;
    animation: mc-fx-mote var(--t, 11s) ease-in-out var(--d, 0s) infinite alternate;
  }
  @keyframes mc-fx-mote {
    0% { transform: translate3d(0, 0, 0) scale(0.7); opacity: 0.15; }
    50% { opacity: var(--o, 0.85); }
    100% { transform: translate3d(var(--dx, 18px), var(--dy, -42px), 0) scale(1.05); opacity: 0.65; }
  }

  .mc-fx-dust {
    left: var(--x);
    top: var(--y);
    width: var(--s, 4px);
    height: var(--s, 4px);
    border-radius: 50%;
    background: rgba(208, 164, 96, 0.8);
    filter: blur(0.4px);
    opacity: 0.2;
    animation: mc-fx-dust var(--t, 6s) ease-in-out var(--d, 0s) infinite alternate;
  }
  @keyframes mc-fx-dust {
    0% { transform: translate3d(calc(var(--dx, 60px) * -1), 0, 0); opacity: 0.12; }
    50% { opacity: var(--o, 0.6); }
    100% { transform: translate3d(var(--dx, 60px), var(--dy, -18px), 0); opacity: 0.25; }
  }

  .mc-fx-cloud {
    left: 0;
    top: 4px;
    width: var(--w, 190px);
    height: var(--h, 84px);
    opacity: var(--o, 0.6);
    filter: blur(0.7px) drop-shadow(0 6px 12px var(--mc-fx-cloud-shadow));
    animation: mc-fx-drift var(--t, 32s) ease-in-out var(--d, 0s) infinite alternate;
  }
  .mc-fx-cloud::before,
  .mc-fx-cloud b,
  .mc-fx-cloud c,
  .mc-fx-cloud d {
    position: absolute;
    display: block;
    content: "";
  }
  .mc-fx-cloud::before {
    left: 6%;
    right: 6%;
    bottom: 6%;
    height: 40%;
    border-radius: 999px;
    background: linear-gradient(180deg, var(--mc-fx-cloud-mid), var(--mc-fx-cloud-bottom));
  }
  .mc-fx-cloud b,
  .mc-fx-cloud c,
  .mc-fx-cloud d {
    border-radius: 50%;
    background: radial-gradient(circle at 38% 30%, var(--mc-fx-cloud-top), var(--mc-fx-cloud-mid) 58%, var(--mc-fx-cloud-bottom) 100%);
  }
  .mc-fx-cloud b { left: 8%; bottom: 22%; width: 42%; height: 62%; }
  .mc-fx-cloud c { left: 34%; bottom: 28%; width: 46%; height: 70%; }
  .mc-fx-cloud d { left: 58%; bottom: 16%; width: 34%; height: 52%; }
  .mc-fx-night .mc-fx-cloud {
    --mc-fx-cloud-top: rgba(208, 224, 246, 0.66);
    --mc-fx-cloud-mid: rgba(160, 186, 220, 0.52);
    --mc-fx-cloud-bottom: rgba(96, 126, 168, 0.44);
  }
  .mc-fx-cloud[data-role="header-backdrop"] {
    animation-name: mc-fx-drift-forward;
  }
  @keyframes mc-fx-drift {
    from { transform: translate3d(calc(var(--travel, 140px) * -1), 0, 0); }
    to { transform: translate3d(var(--travel, 140px), 0, 0); }
  }
  @keyframes mc-fx-drift-forward {
    from { transform: translate3d(0, 0, 0); }
    to { transform: translate3d(var(--travel, 60px), 0, 0); }
  }

  .mc-fx-fog {
    left: var(--x, -25%);
    top: var(--y);
    width: 150%;
    height: var(--h, 24%);
    border-radius: 50%;
    background: linear-gradient(90deg, transparent 0%, var(--mc-fx-fog) 30%, var(--mc-fx-fog) 62%, transparent 100%);
    filter: blur(16px);
    opacity: var(--o, 0.55);
    animation: mc-fx-fog var(--t, 24s) ease-in-out var(--d, 0s) infinite alternate;
  }
  @keyframes mc-fx-fog {
    from { transform: translate3d(calc(var(--travel, 70px) * -1), 0, 0); }
    to { transform: translate3d(var(--travel, 70px), 0, 0); }
  }

  .mc-fx-gust {
    left: -35%;
    top: var(--y);
    width: var(--w, 100px);
    height: var(--h, 2px);
    border-radius: 2px;
    background: linear-gradient(90deg, transparent, var(--mc-fx-wind) 45%, rgba(255, 255, 255, 0.9) 55%, transparent);
    opacity: 0;
    animation: mc-fx-gust var(--t, 3.6s) linear var(--d, 0s) infinite;
  }
  @keyframes mc-fx-gust {
    0% { transform: translate3d(0, 0, 0) scaleX(0.7); opacity: 0; }
    12% { opacity: var(--o, 0.7); }
    70% { opacity: var(--o, 0.5); }
    100% { transform: translate3d(var(--travel, 900px), 0, 0) scaleX(1.2); opacity: 0; }
  }

  .mc-fx-rays {
    position: absolute;
    left: var(--mc-fx-sun-x);
    top: var(--mc-fx-sun-y);
    width: 300px;
    height: 300px;
    margin: -150px 0 0 -150px;
    border-radius: 50%;
    background: repeating-conic-gradient(from 0deg, rgba(255, 214, 130, 0.45) 0deg 5deg, transparent 5deg 22deg);
    -webkit-mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.35) 32%, transparent 66%);
    mask-image: radial-gradient(circle, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.35) 32%, transparent 66%);
    opacity: 0.5;
    animation: mc-fx-rotate 90s linear infinite;
    will-change: transform;
  }
  @keyframes mc-fx-rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .mc-fx-flash {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 32% 26%, rgba(220, 238, 255, 0.95), rgba(150, 194, 255, 0.35) 45%, transparent 78%);
    opacity: 0;
    animation: mc-fx-flash var(--t, 7s) linear var(--d, -1.5s) infinite;
    will-change: opacity;
  }
  .mc-fx-bolt {
    position: absolute;
    left: var(--x, 64%);
    top: var(--y, 12%);
    width: 34px;
    height: 88px;
    background: linear-gradient(180deg, #ffffff 0%, #b9deff 55%, #8fc2ff 100%);
    clip-path: polygon(56% 0%, 14% 54%, 44% 54%, 20% 100%, 88% 38%, 55% 38%, 78% 0%);
    filter: drop-shadow(0 0 10px rgba(170, 214, 255, 0.95));
    opacity: 0;
    animation: mc-fx-flash var(--t, 7s) linear var(--d, -1.5s) infinite;
    will-change: opacity;
  }
  @keyframes mc-fx-flash {
    0%, 74%, 100% { opacity: 0; }
    76% { opacity: var(--mc-fx-flash-max, 0.35); }
    78% { opacity: 0.04; }
    80% { opacity: calc(var(--mc-fx-flash-max, 0.35) * 0.75); }
    84% { opacity: 0; }
  }

  .mc-fx-kind-sun {
    --mc-fx-ambient: radial-gradient(280px circle at var(--mc-fx-sun-x) var(--mc-fx-sun-y), rgba(255, 202, 98, 0.38), rgba(255, 214, 130, 0.12) 45%, transparent 72%);
  }
  .mc-fx-kind-night {
    --mc-fx-ambient: radial-gradient(300px circle at var(--mc-fx-sun-x) var(--mc-fx-sun-y), rgba(150, 196, 255, 0.28), rgba(110, 160, 230, 0.08) 50%, transparent 75%), linear-gradient(180deg, rgba(12, 34, 70, 0.22), transparent 65%);
  }
  .mc-fx-kind-partly-day {
    --mc-fx-ambient: radial-gradient(260px circle at var(--mc-fx-sun-x) var(--mc-fx-sun-y), rgba(255, 202, 98, 0.3), transparent 70%), linear-gradient(180deg, rgba(150, 185, 215, 0.16), transparent 65%);
  }
  .mc-fx-kind-partly-night {
    --mc-fx-ambient: radial-gradient(280px circle at var(--mc-fx-sun-x) var(--mc-fx-sun-y), rgba(150, 196, 255, 0.24), transparent 72%), linear-gradient(180deg, rgba(12, 34, 70, 0.2), transparent 65%);
  }
  .mc-fx-kind-cloudy {
    --mc-fx-ambient: linear-gradient(180deg, rgba(140, 165, 185, 0.22), rgba(140, 165, 185, 0.04) 60%, transparent);
  }
  .mc-fx-kind-rain {
    --mc-fx-ambient: linear-gradient(180deg, rgba(84, 132, 182, 0.26), rgba(84, 132, 182, 0.06) 70%, transparent);
  }
  .mc-fx-kind-pouring {
    --mc-fx-ambient: linear-gradient(180deg, rgba(54, 96, 146, 0.36), rgba(54, 96, 146, 0.08) 75%, transparent);
  }
  .mc-fx-kind-storm,
  .mc-fx-kind-storm-rain,
  .mc-fx-kind-exceptional {
    --mc-fx-ambient: radial-gradient(260px circle at 70% 8%, rgba(150, 190, 255, 0.16), transparent 70%), linear-gradient(180deg, rgba(36, 44, 84, 0.4), rgba(36, 44, 84, 0.1) 75%, transparent);
  }
  .mc-fx-kind-hail {
    --mc-fx-ambient: linear-gradient(180deg, rgba(104, 140, 175, 0.24), transparent 70%);
  }
  .mc-fx-kind-snow {
    --mc-fx-ambient: linear-gradient(180deg, rgba(160, 200, 235, 0.28), rgba(200, 225, 245, 0.08) 70%, transparent);
  }
  .mc-fx-kind-sleet {
    --mc-fx-ambient: linear-gradient(180deg, rgba(122, 160, 200, 0.26), rgba(122, 160, 200, 0.05) 72%, transparent);
  }
  .mc-fx-kind-fog {
    --mc-fx-ambient: linear-gradient(180deg, transparent, rgba(170, 185, 195, 0.22) 35%, rgba(190, 202, 210, 0.3) 70%, transparent);
  }
  .mc-fx-kind-wind {
    --mc-fx-ambient: linear-gradient(110deg, rgba(160, 205, 235, 0.26), transparent 55%);
  }
  .mc-fx-kind-dust {
    --mc-fx-ambient: radial-gradient(120% 90% at 50% 100%, rgba(206, 152, 76, 0.36), rgba(206, 152, 76, 0.12) 50%, transparent 78%);
  }
  .mc-fx-kind-tropical {
    --mc-fx-ambient: linear-gradient(150deg, rgba(40, 84, 120, 0.38), rgba(60, 110, 140, 0.12) 65%, transparent);
  }

  /* Soft realistic effects: CSS fallback and shared particles for the realistic style */
  .mc-effects:is(.mc-fx-style-soft, .mc-fx-style-realistic) {
    --mc-fx-cloud-top: rgba(250, 253, 255, 0.94);
    --mc-fx-cloud-mid: rgba(214, 229, 243, 0.72);
    --mc-fx-cloud-bottom: rgba(142, 171, 200, 0.55);
    --mc-fx-cloud-shadow: rgba(8, 18, 30, 0.42);
    --mc-fx-star: #ffffff;
    --mc-fx-star-glow: rgba(190, 222, 255, 0.95);
    --mc-fx-rain: rgba(190, 224, 255, 0.9);
    --mc-fx-snow: #ffffff;
    --mc-fx-fog: rgba(224, 234, 240, 0.55);
    --mc-fx-wind: rgba(220, 240, 255, 0.75);
  }
  @media (prefers-color-scheme: light) {
    .mc-effects:is(.mc-fx-style-soft, .mc-fx-style-realistic) {
      --mc-fx-cloud-top: rgba(255, 255, 255, 0.98);
      --mc-fx-cloud-mid: rgba(225, 236, 245, 0.95);
      --mc-fx-cloud-bottom: rgba(138, 165, 190, 0.85);
      --mc-fx-cloud-shadow: rgba(45, 75, 105, 0.25);
      --mc-fx-rain: rgba(100, 154, 208, 0.88);
      --mc-fx-snow: #e9f5ff;
      --mc-fx-star: #f5b942;
      --mc-fx-star-glow: rgba(245, 185, 66, 0.9);
    }
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-cloud {
    filter: blur(2px) drop-shadow(0 10px 18px var(--mc-fx-cloud-shadow));
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-cloud::before {
    filter: blur(2px);
    background: linear-gradient(180deg, var(--mc-fx-cloud-mid), var(--mc-fx-cloud-bottom) 92%);
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-cloud b,
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-cloud c,
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-cloud d {
    filter: blur(1.1px);
    background: radial-gradient(
      circle at 38% 30%,
      var(--mc-fx-cloud-top) 0%,
      var(--mc-fx-cloud-mid) 52%,
      var(--mc-fx-cloud-bottom) 82%,
      transparent 100%
    );
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-rain {
    width: calc(var(--w, 1.6px) * 1.5);
    border-radius: 999px;
    background: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(210, 232, 255, 0.15) 25%,
      var(--mc-fx-rain) 85%,
      rgba(255, 255, 255, 0.9) 100%
    );
    filter: blur(0.7px) drop-shadow(0 0 2px rgba(180, 215, 255, 0.45));
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-snow {
    background: radial-gradient(
      circle at 35% 30%,
      #ffffff 0%,
      var(--mc-fx-snow) 50%,
      rgba(170, 205, 235, 0.25) 80%,
      transparent 100%
    );
    box-shadow: none;
    filter: blur(0.8px) drop-shadow(0 0 5px rgba(230, 245, 255, 0.75));
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-hail {
    filter: blur(0.3px) drop-shadow(0 1px 2px rgba(40, 80, 120, 0.5));
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-star {
    width: calc(var(--s, 2px) * 1.35);
    height: calc(var(--s, 2px) * 1.35);
    background: radial-gradient(
      circle,
      #ffffff 0%,
      var(--mc-fx-star) 45%,
      transparent 100%
    );
    box-shadow: 0 0 8px var(--mc-fx-star-glow);
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-mote {
    background: radial-gradient(
      circle,
      #fff8dc 0%,
      rgba(255, 214, 120, 0.9) 45%,
      transparent 100%
    );
    box-shadow: 0 0 10px rgba(255, 196, 92, 0.75);
    filter: blur(0.5px);
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-dust {
    background: radial-gradient(
      circle,
      rgba(232, 196, 132, 0.9) 0%,
      rgba(198, 150, 88, 0.6) 55%,
      transparent 100%
    );
    filter: blur(1.4px);
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-fog {
    background: linear-gradient(
      90deg,
      transparent 0%,
      var(--mc-fx-fog) 25%,
      rgba(240, 246, 250, 0.55) 55%,
      var(--mc-fx-fog) 78%,
      transparent 100%
    );
    filter: blur(26px);
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-gust {
    filter: blur(1.2px);
    background: linear-gradient(
      90deg,
      transparent,
      var(--mc-fx-wind) 40%,
      rgba(255, 255, 255, 0.65) 55%,
      transparent
    );
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-rays {
    filter: blur(3px);
    opacity: 0.38;
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-flash {
    background: radial-gradient(
      circle at 40% 30%,
      rgba(220, 236, 255, 0.95),
      rgba(150, 194, 255, 0.4) 45%,
      transparent 80%
    );
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-bolt {
    background: none;
    clip-path: none;
    overflow: visible;
    filter: drop-shadow(0 0 12px rgba(160, 210, 255, 0.75));
  }
  :is(.mc-fx-style-soft, .mc-fx-style-realistic) .mc-fx-bolt--realistic {
    width: 60px;
    height: 132px;
  }

  /* Photoreal sprite effects (realistic style) */
  .mc-fx-style-realistic .mc-fx-cloud--sprite {
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
    filter: drop-shadow(0 10px 18px var(--mc-fx-cloud-shadow));
  }
  .mc-fx-style-realistic .mc-fx-cloud--sprite::before,
  .mc-fx-style-realistic .mc-fx-cloud--sprite::after {
    content: none !important;
    display: none !important;
  }
  .mc-fx-style-realistic .mc-fx-fog--sprite {
    filter: blur(1.2px);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
  }
  .mc-fx-style-realistic .mc-fx-bolt--sprite {
    width: 66px;
    height: 132px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    background-color: transparent;
    border-radius: 0;
  }
  .mc-fx-rain-layer {
    position: absolute;
    left: 0;
    width: 100%;
    top: calc(var(--tile, 340px) * -1);
    height: calc(100% + var(--tile, 340px) * 2);
    background-repeat: repeat-y;
    background-position: 0 0;
    opacity: var(--o, 0.55);
    filter: blur(0.35px);
    animation: mc-fx-rain-scroll var(--t, 0.6s) linear var(--d, 0s) infinite;
    will-change: transform;
  }
  @keyframes mc-fx-rain-scroll {
    from { transform: translate3d(0, 0, 0); }
    to { transform: translate3d(0, var(--tile, 340px), 0); }
  }

  .mc-effects.mc-fx-static .mc-fx-p,
  .mc-effects.mc-fx-static .mc-fx-rays {
    animation-play-state: paused !important;
  }
  .mc-effects.mc-fx-static .mc-fx-star,
  .mc-effects.mc-fx-static .mc-fx-gust,
  .mc-effects.mc-fx-static .mc-fx-mote,
  .mc-effects.mc-fx-static .mc-fx-dust {
    opacity: var(--o, 0.8) !important;
  }
  .mc-effects.mc-fx-static .mc-fx-bolt {
    opacity: 0.88 !important;
  }
  .mc-effects.mc-fx-static .mc-fx-flash {
    opacity: 0.22 !important;
  }
  @media (prefers-reduced-motion: reduce) {
    .mc-effects .mc-fx-p,
    .mc-effects .mc-fx-rays { display: none !important; animation: none !important; }
  }
  @media print {
    .mc-effects { display: none !important; }
  }
`;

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

function detectInstalledIconPath() {
  try {
    const basePath = new URL("./", import.meta.url).pathname;
    if (basePath.startsWith(LEGACY_HACS_ICON_PREFIX)) {
      return { type: "marketplace", path: MARKETPLACE_ICON_PATH };
    }
    if (/\/meteocat-card\/$/.test(basePath)) {
      const type = basePath.includes("/community/meteocat-card/")
        ? "marketplace"
        : "manual";
      return { type, path: `${basePath}icons/` };
    }
  } catch {
    return { type: "marketplace", path: MARKETPLACE_ICON_PATH };
  }
  return { type: "marketplace", path: MARKETPLACE_ICON_PATH };
}

class MeteocatCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    const effectsStyle = document.createElement("style");
    effectsStyle.dataset.meteocatEffects = "true";
    effectsStyle.textContent = WEATHER_EFFECTS_CSS;
    this.shadowRoot.appendChild(effectsStyle);
    this._card = document.createElement("ha-card");
    this._effectsLayer = document.createElement("div");
    this._effectsLayer.className = "mc-effects mc-fx-off";
    this._effectsLayer.setAttribute("aria-hidden", "true");
    this._effectsLayer.style.display = "none";
    this._content = document.createElement("div");
    this._content.className = "mc-content";
    this._content.addEventListener("click", (event) => this._handleMoreInfoClick(event));
    this._content.addEventListener("keydown", (event) => this._handleMoreInfoKeyDown(event));
    this._card.append(this._effectsLayer, this._content);
    this.shadowRoot.appendChild(this._card);
    this._weatherEffects = "off";
    this._effectsKey = null;
    this._effectAssetsReady = false;
    this.iconPath = MARKETPLACE_ICON_PATH;
    this.useStaticIcons = false;
    this._currentForecast = "daily";
    this._astronomyTimer = null;
    this._astronomyWindow = null;
    this._astronomyPanels = { sun: false, moon: false };
    this._heroDayPalette = false;
    this._globeCenter = null;
    this._globeAttrs = null;
    this._globeId = Math.random().toString(36).slice(2, 8);
    this._globeFrame = null;
    this._dailyForecasts = [];
    this._hourlyForecasts = [];
    this._dailyForecastsCache = { data: [], timestamp: 0 };
    this._hourlyForecastsCache = { data: [], timestamp: 0 };
    this._cacheTTL = 15 * 60 * 1000; // 15 minutos
    this._entitiesDiscovered = false;
    this._currentSlide = 0;
    this._sliderValue = 0;
    this._isDragging = false;
    this._legacySliderTouchCapture = null;
    this._updateTimeout = null;
    this._pendingUpdate = false;
    this._sliderInteracting = false;
    this._sliderInteractionTimer = null;
    this._updateDebounceDelay = 200; // 0.2 segundos
    this._alertsExpanded = null;
    this._selectedAlertKey = null;
    this._debug = false; // Modo de depuración desactivado por defecto
    this.visibleItems = 4;
    this.resizeObserver = null;
    this._fadeDuration = 0.3; // Duración por defecto del fade en segundos
  }

  _log(...args) {
    if (this._debug) {
      console.log("MeteocatCard:", ...args);
    }
  }

  _getMoreInfoEntity(...entityIds) {
    if (this._config?.option_detail_tap_more_info === false) return null;
    for (const entityId of entityIds) {
      if (!entityId || typeof entityId !== "string" || entityId.startsWith("weather.")) continue;
      const state = this._hass?.states?.[entityId];
      if (state && state.state !== "unavailable") return entityId;
    }
    return null;
  }

  _getMoreInfoAttributes(entityId) {
    return entityId
      ? ` data-entity="${entityId}" role="button" tabindex="0"`
      : "";
  }

  _renderDetail(entityId, icon, content) {
    const actionClass = entityId ? " more-info-action" : "";
    return `<div class="detail${actionClass}"${this._getMoreInfoAttributes(entityId)}><ha-icon icon="${icon}"></ha-icon>${content}</div>`;
  }

  _openMoreInfo(entityId) {
    if (!entityId || this._config?.option_detail_tap_more_info === false) return;
    if (!this._hass?.states?.[entityId]) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true,
    }));
  }

  _openAlertDetails(alertKey) {
    if (!alertKey || !this.shadowRoot) return;

    const details = this.shadowRoot.querySelector('.alerts-details');
    const target = this.shadowRoot.querySelector(`.alert-detail-item[data-alert-key="${alertKey}"]`);
    if (!target) return;

    const highlightAll = this._config.option_highlight_alert_details === true;

    if (details?.open && highlightAll) {
      details.open = false;
      this._alertsExpanded = false;
      this._selectedAlertKey = null;
      return;
    }

    if (details?.open && this._selectedAlertKey === alertKey) {
      details.open = false;
      this._alertsExpanded = false;
      this._selectedAlertKey = null;
      this.shadowRoot.querySelectorAll('.alert-detail-item--highlighted').forEach((item) => {
        item.classList.remove('alert-detail-item--highlighted');
      });
      return;
    }

    this._alertsExpanded = true;
    this._selectedAlertKey = highlightAll ? null : alertKey;
    if (details) details.open = true;
    if (highlightAll) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        target.focus({ preventScroll: true });
      });
      return;
    }

    this.shadowRoot.querySelectorAll('.alert-detail-item--highlighted').forEach((item) => {
      item.classList.remove('alert-detail-item--highlighted');
    });
    target.classList.add('alert-detail-item--highlighted');

    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      target.focus({ preventScroll: true });
    });
  }

  _handleMoreInfoClick(event) {
    const action = event.target.closest?.(".more-info-action");
    if (!action) return;
    event.preventDefault();
    event.stopPropagation();
    this._openMoreInfo(action.dataset.entity);
  }

  _handleMoreInfoKeyDown(event) {
    if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
    const action = event.target.closest?.(".more-info-action");
    if (!action) return;
    event.preventDefault();
    event.stopPropagation();
    this._openMoreInfo(action.dataset.entity);
  }

  static getConfigElement() {
    return document.createElement("meteocat-card-editor");
  }

  static getStubConfig(hass) {
    const weatherEntities = Object.keys(hass?.states || {}).filter(
      (entityId) => entityId.startsWith("weather.")
    );
    const meteocatWeather = weatherEntities.find(
      (entityId) => hass?.entities?.[entityId]?.platform === "meteocat"
    );
    const iconConfig = detectInstalledIconPath();
    return {
      entity: meteocatWeather || weatherEntities[0] || "weather.home",
      option_static_icons: false,
      icon_pack: "classic",
      option_weather_effects: "off",
      icon_path_type: iconConfig.type,
      iconPath: iconConfig.path,
      debug: false,
      fade_duration: 0.3, // Duración por defecto del fade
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
    };
  }

  setConfig(config) {
    if (!config?.entity) throw new Error(getTranslation(this._hass, 'entity_not_found', { entity: config?.entity || 'unknown' }));
    this._config = {
      type: "meteocat-card",
      default_forecast_view: "daily",
      option_static_icons: false,
      icon_pack: "classic",
      option_weather_effects: "off",
      icon_path_type: "marketplace",
      debug: false,
      fade_duration: 0.3, // Duración por defecto del fade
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
      ...config,
      title: undefined,
      sunrise_entity: undefined,
      sunset_entity: undefined,
    };
    delete this._config.title;
    delete this._config.icons;
    delete this._config.sunrise_entity;
    delete this._config.sunset_entity;
    this._alertsExpanded = this._config.option_alert_details_collapsed === false;
    this._selectedAlertKey = null;
    this._currentForecast = this._config.default_forecast_view === "hourly" ? "hourly" : "daily";
    this._config.icon_path_type = normalizeIconPathType(
      this._config.icon_path_type
    );
    this._config.icon_pack = normalizeIconPack(this._config.icon_pack);
    this._iconPack = this._config.icon_pack;
    this._config.option_weather_effects = normalizeWeatherEffects(
      this._config.option_weather_effects
    );
    this._weatherEffects = this._config.option_weather_effects;
    this.iconPath = resolveIconPath(this._config);
    this._config.iconPath = this.iconPath;
    this._iconProbeId = (this._iconProbeId || 0) + 1;
    this._verifyIconPath(this._iconProbeId);
    this._fadeDuration = parseFloat(this._config.fade_duration) || 0.3; // Configuración de duración del fade
    this._debug = !!this._config.debug;
    this._log("iconPath set to", this.iconPath, "fadeDuration set to", this._fadeDuration);
    this._entitiesDiscovered = false;
    this.useStaticIcons = !!this._config.option_static_icons;
    this._updateThemeClass();
    this._discoverEntities();
    this._update();
  }

  _updateThemeClass() {
    const theme = this._hass?.themes;
    const dark =
      typeof theme?.darkMode === "boolean"
        ? theme.darkMode
        : typeof window !== "undefined" &&
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches;
    this._card?.classList.toggle("mc-dark-theme", Boolean(dark));
  }

  set hass(hass) {
    this._hass = hass;
    this._updateThemeClass();
    this._discoverEntities();
    if (this._sliderInteracting) {
      this._pendingUpdate = true;
      return;
    }
    this._pendingUpdate = false;
    this._update();
  }

  _markSliderInteraction() {
    this._sliderInteracting = true;
    if (this._sliderInteractionTimer) {
      clearTimeout(this._sliderInteractionTimer);
    }
    this._sliderInteractionTimer = setTimeout(() => {
      this._sliderInteractionTimer = null;
      this._sliderInteracting = false;
      this._flushPendingUpdate();
    }, 1200);
  }

  _flushPendingUpdate() {
    if (this._sliderInteractionTimer) {
      clearTimeout(this._sliderInteractionTimer);
      this._sliderInteractionTimer = null;
    }
    this._sliderInteracting = false;
    if (!this._pendingUpdate) return;
    this._pendingUpdate = false;
    this._update();
  }

  _captureSliderFocus() {
    const active = this.shadowRoot?.activeElement;
    if (!active) return null;
    if (active.matches?.(".slider-bar")) return { type: "forecast" };
    if (active.matches?.('[data-role="astronomy-input"]')) return { type: "astronomy" };
    return null;
  }

  _restoreSliderFocus(snapshot) {
    if (!snapshot) return;
    const target = this.shadowRoot?.querySelector(
      snapshot.type === "forecast" ? ".slider-bar" : '[data-role="astronomy-input"]',
    );
    if (target && !target.disabled) {
      target.focus({ preventScroll: true });
    }
  }

  connectedCallback() {
    this._astronomyPanels = { sun: false, moon: false };
    if (this._hass && this._config) {
      this._update();
    }
  }

  async _discoverEntities() {
    if (this._entitiesDiscovered) return;
    if (!this._hass || !this._config?.entity) return;

    try {
      const registry = await this._hass.callWS({ type: "config/entity_registry/list" });
      const entry = registry.find(e => e.entity_id === this._config.entity);
      const deviceId = entry?.device_id;

      if (!deviceId) {
        this._log("No device_id found for", this._config.entity, "- using default sunrise/sunset entities.");
        this._config.sunrise_entity = "sensor.sun_next_rising";
        this._config.sunset_entity = "sensor.sun_next_setting";
        this._entitiesDiscovered = true;
        return;
      }

      const findByKey = (key) => {
        const ent = registry.find(e => e.device_id === deviceId && e.translation_key === key);
        return ent ? ent.entity_id : null;
      };

      this._config.feels_like_entity = this._config.feels_like_entity || findByKey("feels_like");
      this._config.forecast_max_entity = this._config.forecast_max_entity || findByKey("max_temperature_forecast");
      this._config.forecast_min_entity = this._config.forecast_min_entity || findByKey("min_temperature_forecast");
      this._config.precipitation_entity = this._config.precipitation_entity || findByKey("precipitation_accumulated");
      this._config.precipitation_probability_entity = this._config.precipitation_probability_entity || findByKey("precipitation_probability");
      this._config.precipitation_intensity_entity = this._config.precipitation_intensity_entity || findByKey("precipitation_intensity");
      this._config.town_name_entity = this._config.town_name_entity || findByKey("town_name");
      this._config.alerts_entity = this._config.alerts_entity || findByKey("alerts");
      this._config.sunrise_entity = this._config.sunrise_entity || findByKey("sunrise") || "sensor.sun_next_rising";
      this._config.sunset_entity = this._config.sunset_entity || findByKey("sunset") || "sensor.sun_next_setting";
      this._config.lightning_town_entity = this._config.lightning_town_entity || findByKey("lightning_town");
      this._config.lightning_region_entity = this._config.lightning_region_entity || findByKey("lightning_region");
      this._config.moon_phase_entity = this._config.moon_phase_entity || findByKey("moon_phase");
      this._config.moonrise_entity = this._config.moonrise_entity || findByKey("moonrise");
      this._config.moonset_entity = this._config.moonset_entity || findByKey("moonset");
      this._config.station_timestamp_entity = this._config.station_timestamp_entity || findByKey("station_timestamp");
      this._config.humidity_entity = this._config.humidity_entity || findByKey("humidity");
      this._config.solar_global_irradiance_entity = this._config.solar_global_irradiance_entity || findByKey("solar_global_irradiance");
      this._config.sun_entity = this._config.sun_entity || findByKey("sun");

      // Sensores de evapotranspiración (gardenpy-meteocat)
      this._config.eto_daily_entity = this._config.eto_daily_entity || findByKey("eto_daily");
      this._config.eto_hourly_entity = this._config.eto_hourly_entity || findByKey("eto_hourly");

      // Nuevas entidades agregadas para overrides
      this._config.pressure_entity = this._config.pressure_entity || findByKey("pressure");
      this._config.uv_index_entity = this._config.uv_index_entity || findByKey("uv_index");
      this._config.temperature_entity = this._config.temperature_entity || findByKey("temperature");
      this._config.wind_bearing_entity = this._config.wind_bearing_entity || findByKey("wind_bearing");
      this._config.wind_gust_speed_entity = this._config.wind_gust_speed_entity || findByKey("wind_gust_speed");
      this._config.wind_speed_entity = this._config.wind_speed_entity || findByKey("wind_speed");

      const alertKeys = [
        "alert_wind",
        "alert_rain_intensity",
        "alert_rain_intensity_30_min",
        "alert_rain_intensity_3_hours",
        "alert_rain",
        "alert_sea",
        "alert_cold",
        "alert_warm",
        "alert_warm_night",
        "alert_snow"
      ];

      for (const key of alertKeys) {
        this._config[`${key}_entity`] = this._config[`${key}_entity`] || findByKey(key);
      }

      this._entitiesDiscovered = true;
      this._log("autodiscovered entities:", {
        feels_like: this._config.feels_like_entity,
        forecast_max: this._config.forecast_max_entity,
        forecast_min: this._config.forecast_min_entity,
        precipitation: this._config.precipitation_entity,
        precipitation_probability: this._config.precipitation_probability_entity,
        precipitation_intensity: this._config.precipitation_intensity_entity,
        town_name: this._config.town_name_entity,
        alerts: this._config.alerts_entity,
        sunrise: this._config.sunrise_entity,
        sunset: this._config.sunset_entity,
        lightning_town: this._config.lightning_town_entity,
        lightning_region: this._config.lightning_region_entity,
        moon_phase: this._config.moon_phase_entity,
        moonrise: this._config.moonrise_entity,
        moonset: this._config.moonset_entity,
        station_timestamp: this._config.station_timestamp_entity,
        humidity: this._config.humidity_entity,
        solar_global_irradiance: this._config.solar_global_irradiance_entity,
        sun: this._config.sun_entity,
        eto_daily: this._config.eto_daily_entity,
        eto_hourly: this._config.eto_hourly_entity,
        pressure: this._config.pressure_entity,
        uv_index: this._config.uv_index_entity,
        temperature: this._config.temperature_entity,
        wind_bearing: this._config.wind_bearing_entity,
        wind_gust_speed: this._config.wind_gust_speed_entity,
        wind_speed: this._config.wind_speed_entity,
        ...alertKeys.reduce((acc, key) => ({ ...acc, [key]: this._config[`${key}_entity`] }), {})
      });

      this._update();
    } catch (err) {
      console.error("MeteocatCard: Error discovering entities by translation_key:", err);
      this._config.sunrise_entity = "sensor.sun_next_rising";
      this._config.sunset_entity = "sensor.sun_next_setting";
      this._entitiesDiscovered = true;
      this._update();
    }
  }

  _convertDegreesToCardinal(degree) {
    if (!isFinite(degree) || degree === null || degree === undefined) {
      return getTranslation(this._hass, 'unknown', {}, "Unknown");
    }

    const directions = getCardinalDirections(this._hass);
    const index = Math.round(degree / 22.5) % 16;
    return directions[index];
  }

  _getTimeZone() {
    return this._hass?.config?.time_zone || this._hass?.time_zone || "Europe/Madrid";
  }

  _formatTimestamp(timestamp) {
    if (!timestamp || !isFinite(new Date(timestamp).getTime())) {
      this._log("Invalid timestamp", timestamp);
      return "-";
    }

    const date = new Date(timestamp);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const getLocalDateString = (d) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const dateStr = getLocalDateString(date);
    const todayStr = getLocalDateString(today);
    const tomorrowStr = getLocalDateString(tomorrow);

    const timeStr = date.toLocaleTimeString(this._hass?.language || "es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: this._getTimeZone(),
    });

    const days = [
      getTranslation(this._hass, 'sun'),
      getTranslation(this._hass, 'mon'),
      getTranslation(this._hass, 'tue'),
      getTranslation(this._hass, 'wed'),
      getTranslation(this._hass, 'thu'),
      getTranslation(this._hass, 'fri'),
      getTranslation(this._hass, 'sat'),
    ];
    const dayAbbr = days[date.getDay()];

    this._log("_formatTimestamp", {
      timestamp,
      dateStr,
      todayStr,
      tomorrowStr,
      timeZone: this._getTimeZone()
    });

    if (dateStr === todayStr) {
      return timeStr;
    } else if (dateStr === tomorrowStr) {
      return `${dayAbbr} ${timeStr}`;
    } else {
      const dateFormatted = date.toLocaleDateString(this._hass?.language || "es-ES", {
        day: "2-digit",
        month: "2-digit",
        timeZone: this._getTimeZone(),
      });
      return `${dayAbbr} (${dateFormatted}) ${timeStr}`;
    }
  }

  _formatStationTimestamp(timestamp) {
    if (!timestamp || !isFinite(new Date(timestamp).getTime())) {
      this._log("Invalid station timestamp", timestamp);
      return "-";
    }

    const date = new Date(timestamp);
    const lang = this._hass?.language || 'es-ES';

    const hour = date.toLocaleTimeString(lang, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: this._getTimeZone(),
    });

    const days = [
      getTranslation(this._hass, 'sun').toLowerCase(),
      getTranslation(this._hass, 'mon').toLowerCase(),
      getTranslation(this._hass, 'tue').toLowerCase(),
      getTranslation(this._hass, 'wed').toLowerCase(),
      getTranslation(this._hass, 'thu').toLowerCase(),
      getTranslation(this._hass, 'fri').toLowerCase(),
      getTranslation(this._hass, 'sat').toLowerCase(),
    ];
    const dayAbbr = days[date.getDay()];

    const dayNum = date.getDate();
    const monthAbbr = date.toLocaleDateString(lang, {
      month: 'short',
      timeZone: this._getTimeZone(),
    }).toLowerCase().replace('.', '');
    const year = date.getFullYear();

    return `${hour}, ${dayAbbr} ${dayNum} ${monthAbbr} ${year}`;
  }

  _formatForecastDate(timestamp) {
    if (!timestamp || !isFinite(new Date(timestamp).getTime())) {
      return "-";
    }
    const date = new Date(timestamp);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const getLocalDateString = (d) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    const dateStr = getLocalDateString(date);
    const todayStr = getLocalDateString(today);
    const tomorrowStr = getLocalDateString(tomorrow);

    const days = [
      getTranslation(this._hass, 'sun'),
      getTranslation(this._hass, 'mon'),
      getTranslation(this._hass, 'tue'),
      getTranslation(this._hass, 'wed'),
      getTranslation(this._hass, 'thu'),
      getTranslation(this._hass, 'fri'),
      getTranslation(this._hass, 'sat')
    ];
    const dayAbbr = days[date.getDay()];

    if (dateStr === todayStr) {
      return getTranslation(this._hass, 'today');
    } else if (dateStr === tomorrowStr) {
      return getTranslation(this._hass, 'tomorrow');
    }
    return dayAbbr;
  }

  _formatForecastHour(timestamp) {
    if (!timestamp || !isFinite(new Date(timestamp).getTime())) {
      return "-";
    }
    return new Date(timestamp).toLocaleTimeString(this._hass?.language || "es-ES", { hour: "2-digit", minute: "2-digit" });
  }

  _toFiniteNumber(value) {
    if (value === null || value === undefined || value === "") return null;
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  _isCardPickerPreview() {
    const root = this.getRootNode?.();
    return root?.host?.localName === "hui-card-picker";
  }

  _buildForecastChart(type, forecasts) {
    if ((!this._config?.option_show_chart && !this._isCardPickerPreview()) || !Array.isArray(forecasts) || forecasts.length < 2) {
      return "";
    }

    const isDaily = type === "daily";
    const width = forecasts.length * FORECAST_ITEM_WIDTH;
    const height = FORECAST_CHART_HEIGHT + (isDaily ? 0 : 26);
    const plotTop = 10;
    const xLabelY = height - 5;
    const rainLaneHeight = isDaily ? 0 : 24;
    const rainLaneBottom = isDaily ? 0 : xLabelY - 10;
    const rainLaneTop = rainLaneBottom - rainLaneHeight;
    const plotBottom = isDaily ? height - 22 : rainLaneTop - 16;
    const plotHeight = plotBottom - plotTop;

    const points = forecasts.map((forecast, index) => ({
      index,
      x: index * FORECAST_ITEM_WIDTH + FORECAST_ITEM_CENTER,
      label: isDaily
        ? this._formatForecastDate(forecast.datetime)
        : this._formatForecastHour(forecast.datetime),
      dayLabel: isDaily ? "" : this._formatForecastDate(forecast.datetime),
      temp: this._toFiniteNumber(forecast.temperature),
      templow: isDaily ? this._toFiniteNumber(forecast.templow) : null,
      precip: isDaily ? null : this._toFiniteNumber(forecast.precipitation),
    }));

    const tempValues = [];
    for (const point of points) {
      if (point.temp !== null) tempValues.push(point.temp);
      if (point.templow !== null) tempValues.push(point.templow);
    }
    if (tempValues.length < 2) return "";

    const rawMin = Math.min(...tempValues);
    const rawMax = Math.max(...tempValues);
    const span = rawMax - rawMin || 1;
    const padding = Math.max(span * 0.15, 1);
    const scaleMin = rawMin - padding;
    const scaleMax = rawMax + padding;
    const scaleSpan = scaleMax - scaleMin;
    const yForTemp = (value) => plotBottom - ((value - scaleMin) / scaleSpan) * plotHeight;

    let maxPrecip = 0;
    let maxPrecipIndex = -1;
    let maxTempIndex = -1;
    let minTempIndex = -1;
    let maxTempValue = -Infinity;
    let minTempValue = Infinity;
    let firstRainIndex = -1;
    points.forEach((point, index) => {
      if (point.precip !== null && point.precip > maxPrecip) {
        maxPrecip = point.precip;
        maxPrecipIndex = index;
      }

      if (point.temp !== null && point.temp > maxTempValue) {
        maxTempValue = point.temp;
        maxTempIndex = index;
      }

      const lowValue = isDaily ? point.templow : point.temp;
      if (lowValue !== null && lowValue < minTempValue) {
        minTempValue = lowValue;
        minTempIndex = index;
      }

      if (!isDaily && firstRainIndex === -1 && point.precip !== null && point.precip > 0) {
        firstRainIndex = index;
      }
    });
    const barMaxHeight = isDaily ? 0 : rainLaneHeight;

    const ticks = [
      { value: scaleMax, y: plotTop },
      { value: (scaleMax + scaleMin) / 2, y: plotTop + plotHeight / 2 },
      { value: scaleMin, y: plotBottom },
    ];

    const grid = ticks
      .map((tick) => `<line x1="0" y1="${tick.y.toFixed(1)}" x2="${width}" y2="${tick.y.toFixed(1)}" class="chart-grid-line"></line>`)
      .join("");

    const barWidth = FORECAST_ITEM_WIDTH;
    const bars = !isDaily && maxPrecip > 0
      ? points
          .map((point, index) => {
            if (point.precip === null) return "";
            const barHeight = (point.precip / maxPrecip) * barMaxHeight;
            if (barHeight <= 0) return "";
            const x = index * FORECAST_ITEM_WIDTH;
            const barTop = rainLaneBottom - barHeight;
            const radius = Math.min(3, barHeight / 2);
            const path = `M${x.toFixed(1)} ${rainLaneBottom.toFixed(1)} V${(barTop + radius).toFixed(1)} Q${x.toFixed(1)} ${barTop.toFixed(1)} ${(x + radius).toFixed(1)} ${barTop.toFixed(1)} H${(x + barWidth - radius).toFixed(1)} Q${(x + barWidth).toFixed(1)} ${barTop.toFixed(1)} ${(x + barWidth).toFixed(1)} ${(barTop + radius).toFixed(1)} V${rainLaneBottom.toFixed(1)} Z`;
            return `<path d="${path}" class="chart-rain-bar"></path>`;
          })
          .join("")
      : "";

    const rainBadgeWidth = 52;
    const rainBadgeHeight = 15;
    const rainBadgeY = rainLaneBottom - rainBadgeHeight;
    const rainBadges = !isDaily && maxPrecip > 0
      ? points
          .map((point) => {
            if (point.precip === null || point.precip <= 0) return "";
            const isPeakRain = point.index === maxPrecipIndex;
            return `<g class="chart-rain-value${isPeakRain ? " chart-rain-value--peak" : ""}"><rect x="${(point.x - rainBadgeWidth / 2).toFixed(1)}" y="${rainBadgeY.toFixed(1)}" width="${rainBadgeWidth}" height="${rainBadgeHeight}" rx="4" class="chart-rain-value-bg"></rect><text x="${point.x.toFixed(1)}" y="${(rainBadgeY + rainBadgeHeight / 2).toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="chart-rain-value-label">${this._formatNumber(point.precip, 1)} mm</text></g>`;
          })
          .join("")
      : "";

    const tempPoints = points.filter((point) => point.temp !== null);
    const lowPoints = isDaily ? points.filter((point) => point.templow !== null) : [];

    const tempLine = tempPoints.length > 1
      ? `<polyline points="${tempPoints.map((point) => `${point.x.toFixed(1)},${yForTemp(point.temp).toFixed(1)}`).join(" ")}" class="chart-temp-line"></polyline>`
      : "";

    const lowLine = lowPoints.length > 1
      ? `<polyline points="${lowPoints.map((point) => `${point.x.toFixed(1)},${yForTemp(point.templow).toFixed(1)}`).join(" ")}" class="chart-temp-low-line"></polyline>`
      : "";

    const band = isDaily && tempPoints.length > 1 && lowPoints.length > 1
      ? `<polygon points="${tempPoints.map((point) => `${point.x.toFixed(1)},${yForTemp(point.temp).toFixed(1)}`).join(" ")} ${lowPoints.slice().reverse().map((point) => `${point.x.toFixed(1)},${yForTemp(point.templow).toFixed(1)}`).join(" ")}" class="chart-temp-band"></polygon>`
      : "";

    const badgeRadius = 13;
    const badgeY = (value) => Math.max(badgeRadius + 1, Math.min(plotBottom, yForTemp(value)));
    const valueBadge = (point, value, className) => {
      const isPeak = isDaily
        ? (className === "chart-value-max" && point.index === maxTempIndex)
          || (className === "chart-value-min" && point.index === minTempIndex)
        : point.index === maxTempIndex || point.index === minTempIndex;
      const cy = badgeY(value);
      return `<g class="chart-value ${className}${isPeak ? " chart-value--peak" : ""}"><circle cx="${point.x.toFixed(1)}" cy="${cy.toFixed(1)}" r="${badgeRadius}" class="chart-value-circle"></circle><text x="${point.x.toFixed(1)}" y="${cy.toFixed(1)}" text-anchor="middle" dominant-baseline="central" class="chart-value-label">${this._formatNumber(value, 1)}°</text></g>`;
    };
    const valueBadges = [
      ...tempPoints.map((point) => valueBadge(point, point.temp, "chart-value-max")),
      ...lowPoints.map((point) => valueBadge(point, point.templow, "chart-value-min")),
    ].join("");

    const labels = points
      .map((point) => {
        const dayLabel = point.dayLabel
          ? `<tspan class="chart-x-label-day" dx="3">${point.dayLabel}</tspan>`
          : "";
        return `<text x="${point.x.toFixed(1)}" y="${xLabelY}" text-anchor="middle" class="chart-x-label">${point.label}${dayLabel}</text>`;
      })
      .join("");

    const axisLabels = ticks
      .map((tick) => `<span style="top:${((tick.y / height) * 100).toFixed(2)}%">${Math.round(tick.value)}</span>`)
      .join("");

    const legendButton = (label, actionLabel, markerClass, targetIndex, markerType = "line") => {
      if (!Number.isInteger(targetIndex) || targetIndex < 0) return "";
      const marker = markerType === "bar"
        ? `<span class="chart-legend-bar"></span>`
        : `<span class="chart-legend-line ${markerClass}"></span>`;
      return `<button type="button" class="chart-legend-item chart-legend-action" data-chart-index="${targetIndex}" title="${actionLabel}" aria-label="${actionLabel}">${marker}${label}</button>`;
    };

    const legendAction = (label, actionLabel, targetIndex) => {
      if (!Number.isInteger(targetIndex) || targetIndex < 0) return "";
      return `<button type="button" class="chart-legend-action" data-chart-index="${targetIndex}" title="${actionLabel}" aria-label="${actionLabel}">${label}</button>`;
    };

    const maxTempAction = getTranslation(this._hass, "chart_go_max_temp");
    const minTempAction = getTranslation(this._hass, "chart_go_min_temp");
    const firstRainAction = getTranslation(this._hass, "chart_go_first_rain");
    const maxRainAction = getTranslation(this._hass, "chart_go_max_rain");

    const dailyLegend = `${legendButton(getTranslation(this._hass, "chart_max"), maxTempAction, "chart-legend-max", maxTempIndex)}${legendButton(getTranslation(this._hass, "chart_min"), minTempAction, "chart-legend-min", minTempIndex)}`;
    const tempActions = [
      legendAction(getTranslation(this._hass, "chart_max"), maxTempAction, maxTempIndex),
      legendAction(getTranslation(this._hass, "chart_min"), minTempAction, minTempIndex),
    ].filter(Boolean);
    const rainActions = [
      legendAction(getTranslation(this._hass, "chart_first_rain"), firstRainAction, firstRainIndex),
      legendAction(getTranslation(this._hass, "chart_max"), maxRainAction, maxPrecipIndex),
    ].filter(Boolean);
    const tempGroup = tempActions.length
      ? `<span class="chart-legend-item chart-legend-group"><span class="chart-legend-line chart-legend-temp"></span><span>${getTranslation(this._hass, "chart_temperature")}</span><span class="chart-legend-subactions">${tempActions.join('<span class="chart-legend-separator">/</span>')}</span></span>`
      : "";
    const rainGroup = rainActions.length
      ? `<span class="chart-legend-item chart-legend-group"><span class="chart-legend-bar"></span><span>${getTranslation(this._hass, "chart_rain")}</span><span class="chart-legend-subactions">${rainActions.join('<span class="chart-legend-separator">/</span>')}</span></span>`
      : "";
    const legend = isDaily ? dailyLegend : `${tempGroup}${rainGroup}`;

    const viewportWidth = this.visibleItems * FORECAST_ITEM_WIDTH - 8;
    return `
      <div class="chart-block">
        <div class="chart-header">
          <span class="chart-title">${getTranslation(this._hass, "forecast_trend")}</span>
          <span class="chart-legend">${legend}</span>
        </div>
        <div class="chart-body">
          <div class="chart-viewport" style="width:${viewportWidth}px;">
            <div class="chart-track" style="width:${width}px;">
              <svg class="forecast-chart" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${getTranslation(this._hass, "forecast_trend")}">
                ${grid}
                ${bars}
                ${band}
                ${lowLine}
                ${tempLine}
                ${rainBadges}
                ${valueBadges}
                ${labels}
              </svg>
            </div>
          </div>
          <div class="chart-y-axis" style="height:${height}px;">${axisLabels}</div>
        </div>
      </div>
    `;
  }

  _toggleForecast(type) {
    if (this._currentForecast === type) return;
    this._astronomyPanels = { sun: false, moon: false };
    const section = this.shadowRoot.querySelector('.forecast-section');
    const fadeDurationMs = this._fadeDuration * 1000;

    // Si hay una sección existente, aplicar fade-out
    if (section) {
      section.style.transition = `opacity ${this._fadeDuration}s ease-in-out`;
      section.style.opacity = '0';

      // Esperar a que termine el fade-out antes de actualizar
      setTimeout(() => {
        this._currentForecast = type;
        this._currentSlide = 0;
        this._sliderValue = 0;
        this._update();
        // Seleccionar la nueva sección después de la actualización
        const newSection = this.shadowRoot.querySelector('.forecast-section');
        if (newSection) {
          newSection.style.transition = `opacity ${this._fadeDuration}s ease-in-out`;
          newSection.style.opacity = '0';
          // Usar requestAnimationFrame para asegurar que el cambio de opacidad se aplique después del renderizado
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              newSection.style.opacity = '1';
            });
          });
        }
      }, fadeDurationMs);
    } else {
      // Si no hay sección existente, actualizar directamente y aplicar fade-in
      this._currentForecast = type;
      this._currentSlide = 0;
      this._sliderValue = 0;
      this._update();
      const newSection = this.shadowRoot.querySelector('.forecast-section');
      if (newSection) {
        newSection.style.transition = `opacity ${this._fadeDuration}s ease-in-out`;
        newSection.style.opacity = '0';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            newSection.style.opacity = '1';
          });
        });
      }
    }
  }

  _formatAstronomyMoment(value) {
    if (!value) return { date: "-", time: "-" };
    const date = new Date(value);
    if (!isFinite(date.getTime())) return { date: "-", time: "-" };
    const lang = this._hass?.language || "es-ES";
    return {
      date: date.toLocaleDateString(lang, { day: "2-digit", month: "2-digit" }),
      time: date.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit" }),
    };
  }

  _formatAstronomyDate(value) {
    if (!value) return "-";
    const normalized = value.length <= 10 ? `${value}T12:00:00` : value;
    const date = new Date(normalized);
    if (!isFinite(date.getTime())) return "-";
    const lang = this._hass?.language || "es-ES";
    return date.toLocaleDateString(lang, { day: "2-digit", month: "2-digit" });
  }

  _formatAstronomyShortDate(value) {
    if (!value) return "-";
    const normalized = value.length <= 10 ? `${value}T12:00:00` : value;
    const date = new Date(normalized);
    if (!isFinite(date.getTime())) return "-";
    const lang = this._hass?.language || "es-ES";
    return date.toLocaleDateString(lang, { day: "numeric", month: "short" });
  }

  _formatNextSunMoment(value) {
    if (!value) return "-";
    const date = new Date(value);
    if (!isFinite(date.getTime())) return "-";
    const time = this._formatAstronomyMoment(date).time;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const eventDay = new Date(date);
    eventDay.setHours(0, 0, 0, 0);
    const diffDays = Math.round((eventDay.getTime() - today.getTime()) / 86400000);
    if (diffDays === 0) return time;
    if (diffDays === 1) return `${getTranslation(this._hass, "tomorrow")} · ${time}`;
    return `${this._formatAstronomyShortDate(date)} · ${time}`;
  }

  _formatAstronomyHours(hours) {
    const numeric = Number(hours);
    if (!isFinite(numeric) || numeric < 0) return "-";
    const totalMinutes = Math.round(numeric * 60);
    return `${Math.floor(totalMinutes / 60)} h ${totalMinutes % 60} min`;
  }

  _astronomyProgress(start, end, now = new Date()) {
    const startMs = start ? new Date(start).getTime() : NaN;
    const endMs = end ? new Date(end).getTime() : NaN;
    const nowMs = now.getTime();
    if (!isFinite(startMs) || !isFinite(endMs) || endMs <= startMs) {
      return { visible: false, progress: 0 };
    }
    if (nowMs < startMs) return { visible: false, progress: 0 };
    if (nowMs > endMs) return { visible: false, progress: 1 };
    return {
      visible: true,
      progress: Math.max(0, Math.min(1, (nowMs - startMs) / (endMs - startMs))),
    };
  }

  _updateAstronomyHorizon() {
    const cards = this.shadowRoot?.querySelectorAll?.(".astronomy-card") || [];
    cards.forEach((card) => {
      const arc = card.querySelector(".astronomy-arc");
      if (!arc) return;
      const cardRect = card.getBoundingClientRect();
      const arcRect = arc.getBoundingClientRect();
      if (!cardRect.height || !arcRect.height) return;
      const horizon = arcRect.top - cardRect.top + arcRect.height * ((90 - 18) / 92);
      const percent = Math.max(0, Math.min(100, (horizon / cardRect.height) * 100));
      card.style.setProperty("--astronomy-horizon", `${percent}%`);
    });
  }

  _buildAstronomyArc(progress, visible, kind) {
    const width = 320;
    const viewBoxTop = 18;
    const viewBoxHeight = 90;
    const startX = 16;
    const startY = 90;
    const endX = 304;
    const controlX = 160;
    const controlY = -10;
    const t = Math.max(0, Math.min(1, progress));
    const oneMinusT = 1 - t;
    const x = oneMinusT * oneMinusT * startX + 2 * oneMinusT * t * controlX + t * t * endX;
    const y = oneMinusT * oneMinusT * startY + 2 * oneMinusT * t * controlY + t * t * startY;
    const isSun = kind === "sun";
    const gradientId = isSun ? "mc-astronomy-sun-arc" : "mc-astronomy-moon-arc";
    const fillId = isSun ? "mc-astronomy-sun-fill" : "mc-astronomy-moon-fill";
    const stroke = isSun ? `url(#${gradientId})` : "var(--secondary-text-color, #90a4ae)";
    const markerColor = isSun ? `url(#${gradientId})` : "var(--secondary-text-color, #90a4ae)";
    const marker = visible
      ? `<circle cx="${x}" cy="${y}" r="${isSun ? 18 : 15}" fill="${markerColor}" opacity="0.18" />
         <circle cx="${x}" cy="${y}" r="${isSun ? 8 : 7}" fill="${markerColor}" stroke="var(--ha-card-background, var(--card-background-color, #fff))" stroke-width="2" />`
      : "";
    const defs = isSun
      ? `<defs>
          <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="var(--warning-color, #ef6c00)" stop-opacity="0.55"/>
            <stop offset="50%" stop-color="var(--warning-color, #ef6c00)"/>
            <stop offset="100%" stop-color="var(--warning-color, #ef6c00)" stop-opacity="0.55"/>
          </linearGradient>
          <linearGradient id="${fillId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--warning-color, #ef6c00)" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="var(--warning-color, #ef6c00)" stop-opacity="0.02"/>
          </linearGradient>
        </defs>`
      : `<defs>
          <linearGradient id="${fillId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--secondary-text-color, #90a4ae)" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="var(--secondary-text-color, #90a4ae)" stop-opacity="0.01"/>
          </linearGradient>
        </defs>`;
    const dash = visible ? "" : ' stroke-dasharray="6 6"';
    return `
      <svg class="astronomy-arc" viewBox="0 ${viewBoxTop} ${width} ${viewBoxHeight}" role="img" aria-label="${getTranslation(this._hass, isSun ? "sun_title" : "moon_title")}">
        ${defs}
        <line x1="${startX}" y1="${startY}" x2="${endX}" y2="${startY}" stroke="currentColor" opacity="0.25" stroke-width="1" />
        <path d="M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${startY} L ${startX} ${startY} Z" fill="url(#${fillId})" />
        <path d="M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${startY}" fill="none" stroke="${stroke}" stroke-width="3" stroke-linecap="round"${dash} />
        ${marker}
      </svg>
    `;
  }

  _resolveDaylight(sunToday) {
    const rise = sunToday?.sunrise;
    const riseDate = rise ? new Date(rise) : null;
    if (!riseDate || !isFinite(riseDate.getTime())) return null;

    const start = new Date(riseDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    const startMs = start.getTime();
    const endMs = end.getTime();

    const toMs = (value) => {
      if (!value) return null;
      const ms = new Date(value).getTime();
      return isFinite(ms) ? ms : null;
    };

    const hasLightBands = Boolean(
      sunToday.blue_hour_morning_end
      && sunToday.golden_hour_morning_end
      && sunToday.golden_hour_evening_start
      && sunToday.blue_hour_evening_start
    );

    const bands = hasLightBands
      ? [
        { time: startMs, color: "#071a2c", label: "night" },
        { time: toMs(sunToday.dawn_astronomical), color: "#0e2a45", label: "astronomical_twilight" },
        { time: toMs(sunToday.dawn_nautical), color: "#174063", label: "nautical_twilight" },
        { time: toMs(sunToday.dawn_civil), color: "#2f6f9f", label: "blue_hour" },
        { time: toMs(sunToday.blue_hour_morning_end), color: "#f2a33c", label: "golden_hour" },
        { time: toMs(sunToday.golden_hour_morning_end), color: "#ffd166", label: "day" },
        { time: toMs(sunToday.golden_hour_evening_start), color: "#f2a33c", label: "golden_hour" },
        { time: toMs(sunToday.blue_hour_evening_start), color: "#2f6f9f", label: "blue_hour" },
        { time: toMs(sunToday.dusk_civil), color: "#174063", label: "nautical_twilight" },
        { time: toMs(sunToday.dusk_nautical), color: "#0e2a45", label: "astronomical_twilight" },
        { time: toMs(sunToday.dusk_astronomical), color: "#071a2c", label: "night" },
      ]
      : [
        { time: startMs, color: "#071a2c", label: "night" },
        { time: toMs(sunToday.sunrise), color: "#ffd166", label: "day" },
        { time: toMs(sunToday.sunset), color: "#071a2c", label: "night" },
      ];

    const ordered = [];
    bands
      .filter((band) => band.time != null && band.time >= startMs && band.time < endMs)
      .forEach((band) => {
        if (!ordered.length || band.time > ordered[ordered.length - 1].time) ordered.push(band);
      });

    return { startMs, endMs, bands: ordered };
  }

  _daylightPct(daylight, ms) {
    if (!daylight) return 50;
    const ratio = (ms - daylight.startMs) / (daylight.endMs - daylight.startMs);
    return Math.max(0, Math.min(100, ratio * 100));
  }

  _sunPhase(elevation) {
    if (!Number.isFinite(elevation)) return { label: "unknown", className: "is-night" };
    if (elevation >= 6) return { label: "day", className: "is-day" };
    if (elevation >= -4) return { label: "golden_hour", className: "is-golden" };
    if (elevation >= -6) return { label: "blue_hour", className: "is-blue" };
    if (elevation >= -18) return { label: "twilight", className: "is-twilight" };
    return { label: "night", className: "is-night" };
  }

  _sunPhaseAt(minute, elevation) {
    const ranges = this._heroBandRanges;
    if (ranges) {
      const within = (range) => Array.isArray(range)
        && Number.isFinite(range[0])
        && Number.isFinite(range[1])
        && minute >= range[0]
        && minute < range[1];
      if (within(ranges.goldenMorning) || within(ranges.goldenEvening)) {
        return { label: "golden_hour", className: "is-golden" };
      }
      if (within(ranges.blueMorning) || within(ranges.blueEvening)) {
        return { label: "blue_hour", className: "is-blue" };
      }
    }
    return this._sunPhase(elevation);
  }

  _formatShadow(elevation) {
    if (!Number.isFinite(elevation) || elevation <= 0) return "-";
    const metres = 1.8 / Math.tan((elevation * Math.PI) / 180);
    if (!Number.isFinite(metres)) return "-";
    if (metres > 99) return "> 99 m";
    return `${this._formatNumber(metres, 1)} m`;
  }

  _formatElevation(value) {
    const numeric = Number(value);
    if (!Number.isFinite(numeric)) return "-";
    const normalized = Math.abs(numeric) < 0.05 ? 0 : numeric;
    return `${this._formatNumber(normalized, 1)}°`;
  }

  _heroNowMinute(daylight) {
    const now = new Date();
    const start = daylight ? daylight.startMs : new Date(now).setHours(0, 0, 0, 0);
    return Math.max(0, Math.min(1439, Math.round((Date.now() - start) / 60000)));
  }

  _heroTimeLabel(minute, daylight) {
    const start = daylight ? daylight.startMs : new Date().setHours(0, 0, 0, 0);
    const moment = new Date(start);
    moment.setMinutes(minute);
    return this._formatAstronomyMoment(moment).time;
  }

  _heroPoint(minute) {
    const samples = this._heroSamples;
    if (!Array.isArray(samples) || !samples.length) return null;
    const clamped = Math.max(0, Math.min(1439, minute));
    let index = 0;
    while (index < samples.length - 1 && samples[index + 1][0] <= clamped) index += 1;
    const current = samples[index];
    const next = samples[Math.min(index + 1, samples.length - 1)];
    const span = next[0] - current[0];
    const t = span > 0 ? (clamped - current[0]) / span : 0;
    const lerp = (a, b) => a + (b - a) * t;
    const lerpAngle = (a, b) => {
      let delta = b - a;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      return (a + delta * t + 360) % 360;
    };
    return {
      elevation: lerp(current[1], next[1]),
      azimuth: lerpAngle(current[2], next[2]),
      subsolarLatitude: lerp(current[3], next[3]),
      subsolarLongitude: lerpAngle(current[4], next[4]),
    };
  }

  _renderSunHero(sun, sunToday) {
    const attrs = sun?.attributes || {};
    const daylight = this._resolveDaylight(sunToday);
    this._heroSamples = Array.isArray(attrs.today_positions) ? attrs.today_positions : null;
    const dayStartMs = daylight ? daylight.startMs : new Date().setHours(0, 0, 0, 0);
    const toMinute = (value) => {
      if (!value) return null;
      const ms = new Date(value).getTime();
      return isFinite(ms) ? Math.round((ms - dayStartMs) / 60000) : null;
    };
    const blueMorningEnd = toMinute(sunToday?.blue_hour_morning_end);
    const goldenMorningEnd = toMinute(sunToday?.golden_hour_morning_end);
    const goldenEveningStart = toMinute(sunToday?.golden_hour_evening_start);
    const blueEveningStart = toMinute(sunToday?.blue_hour_evening_start);
    this._heroBandRanges = {
      blueMorning: [toMinute(sunToday?.dawn_civil), blueMorningEnd],
      goldenMorning: [blueMorningEnd, goldenMorningEnd],
      goldenEvening: [goldenEveningStart, blueEveningStart],
      blueEvening: [blueEveningStart, toMinute(sunToday?.dusk_civil)],
    };
    const bandButton = (from, to) => {
      if (!from || !to) return "";
      const startMinute = toMinute(from);
      if (startMinute == null) return "";
      const label = `${this._formatAstronomyMoment(from).time}–${this._formatAstronomyMoment(to).time}`;
      return `<button type="button" class="astronomy-band-range" data-role="jump" data-minute="${startMinute}">${label}</button>`;
    };
    const nowMinute = this._heroNowMinute(daylight);
    const selectedMinute = this._sliderMinute != null ? this._sliderMinute : nowMinute;
    const liveElevation = Number(attrs.elevation);
    const liveAzimuth = Number(attrs.azimuth);
    const useLivePosition = this._sliderMinute == null
      && Number.isFinite(liveElevation)
      && Number.isFinite(liveAzimuth);
    const point = useLivePosition ? null : this._heroPoint(selectedMinute);
    const elevation = useLivePosition
      ? liveElevation
      : (point ? point.elevation : liveElevation);
    const azimuth = useLivePosition
      ? liveAzimuth
      : (point ? point.azimuth : liveAzimuth);
    const hasPosition = Number.isFinite(elevation) && Number.isFinite(azimuth);
    const phase = this._sunPhaseAt(selectedMinute, elevation);
    const phaseLabel = getTranslation(this._hass, phase.label);
    const timeLabel = this._heroTimeLabel(selectedMinute, daylight);
    const altitudeLabel = this._formatElevation(elevation);
    const directionLabel = hasPosition
      ? `${this._convertDegreesToCardinal(azimuth)} ${this._formatNumber(azimuth, 0)}°`
      : "-";
    const shadowLabel = hasPosition ? this._formatShadow(elevation) : "-";
    const showReset = this._sliderMinute != null;

    const rangeText = (from, to) => {
      const startTime = from ? this._formatAstronomyMoment(from).time : null;
      const endTime = to ? this._formatAstronomyMoment(to).time : null;
      return startTime && endTime ? `${startTime}–${endTime}` : null;
    };
    const ranges = (pairs) => pairs.map(([from, to]) => rangeText(from, to)).filter(Boolean).join(" · ");
    const golden = ranges([
      [sunToday?.blue_hour_morning_end, sunToday?.golden_hour_morning_end],
      [sunToday?.golden_hour_evening_start, sunToday?.blue_hour_evening_start],
    ]);
    const blue = ranges([
      [sunToday?.dawn_civil, sunToday?.blue_hour_morning_end],
      [sunToday?.blue_hour_evening_start, sunToday?.dusk_civil],
    ]);

    const gradient = daylight
      ? `linear-gradient(90deg, ${daylight.bands
        .map((band) => `${band.color} ${this._daylightPct(daylight, band.time).toFixed(1)}%`)
        .join(", ")}, #071a2c 100%)`
      : "linear-gradient(90deg, #071a2c, #ffd166 25%, #ffd166 75%, #071a2c)";

    const marks = [];
    if (daylight) {
      [
        ["sunrise_label", sunToday.sunrise],
        ["solar_noon", sunToday.noon],
        ["sunset_label", sunToday.sunset],
      ].forEach(([label, value]) => {
        if (!value) return;
        const ms = new Date(value).getTime();
        if (!isFinite(ms)) return;
        marks.push({
          label,
          time: this._formatAstronomyMoment(ms).time,
          pct: this._daylightPct(daylight, ms),
        });
      });
    }

    const selectedMoment = new Date(daylight ? daylight.startMs : new Date().setHours(0, 0, 0, 0));
    selectedMoment.setMinutes(selectedMinute);
    const sliderPct = this._daylightPct(daylight, selectedMoment.getTime());
    const dayPalette = phase.className === "is-day" || phase.className === "is-golden";
    const isNightHero = !dayPalette;
    this._heroDayPalette = dayPalette;

    const subsolarLatitude = point ? point.subsolarLatitude : Number(attrs.subsolar_latitude);
    const subsolarLongitude = point ? point.subsolarLongitude : Number(attrs.subsolar_longitude);
    this._globeAttrs = attrs;
    this._astronomyWindow = daylight;
    this._globePreview = showReset
      ? { subsolar_latitude: subsolarLatitude, subsolar_longitude: subsolarLongitude }
      : null;
    if (
      !this._globeCenter
      && Number.isFinite(Number(attrs.latitude))
      && Number.isFinite(Number(attrs.longitude))
    ) {
      this._globeCenter = { lat: Number(attrs.latitude), lon: Number(attrs.longitude) };
    }

    const globeAttrs = {
      ...attrs,
      subsolar_latitude: subsolarLatitude,
      subsolar_longitude: subsolarLongitude,
    };

    return `
      <div class="astronomy-hero-shell">
      <section class="astronomy-hero ${isNightHero ? "astronomy-hero--night" : "astronomy-hero--day"}" data-role="sun-hero">
        <div class="astronomy-globe-stack">
          <div class="astronomy-globe-wrap" data-role="sun-globe" role="img" aria-label="${getTranslation(this._hass, "sun_title")}">
            ${this._buildSunGlobe(globeAttrs)}
            <div class="astronomy-globe-hint">${getTranslation(this._hass, "sun_globe_hint")}</div>
          </div>
          <button type="button" class="astronomy-globe-center" data-role="globe-center" hidden aria-label="${getTranslation(this._hass, "center_globe")}" title="${getTranslation(this._hass, "center_globe")}">
            <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
          </button>
        </div>
        <div class="astronomy-hero-head">
          <span class="astronomy-hero-clock" data-role="astronomy-clock">${timeLabel}</span>
          <div class="astronomy-hero-phase-row">
            <span class="astronomy-phase ${phase.className}" data-role="hero-phase"><i></i><span data-role="hero-phase-label">${phaseLabel}</span></span>
            <button type="button" class="astronomy-now-btn" data-role="astronomy-reset" ${showReset ? "" : "hidden"}>${getTranslation(this._hass, "now")}</button>
          </div>
          <div class="astronomy-hero-bands">
            ${golden ? `<div class="astronomy-band astronomy-band--golden"><span class="astronomy-band-label">${getTranslation(this._hass, "golden_hour")}</span><span class="astronomy-band-ranges">${bandButton(sunToday?.blue_hour_morning_end, sunToday?.golden_hour_morning_end)}${bandButton(sunToday?.golden_hour_evening_start, sunToday?.blue_hour_evening_start)}</span></div>` : ""}
            ${blue ? `<div class="astronomy-band astronomy-band--blue"><span class="astronomy-band-label">${getTranslation(this._hass, "blue_hour")}</span><span class="astronomy-band-ranges">${bandButton(sunToday?.dawn_civil, sunToday?.blue_hour_morning_end)}${bandButton(sunToday?.blue_hour_evening_start, sunToday?.dusk_civil)}</span></div>` : ""}
          </div>
        </div>
        <div class="astronomy-hero-body">
          <div class="astronomy-hero-vals">
            <div><div class="astronomy-hero-k">${getTranslation(this._hass, "sun_altitude")}</div><div class="astronomy-hero-v" data-role="hero-altitude">${altitudeLabel}</div></div>
            <div><div class="astronomy-hero-k">${getTranslation(this._hass, "sun_direction")}</div><div class="astronomy-hero-v" data-role="hero-direction">${directionLabel}</div></div>
            <div><div class="astronomy-hero-k">${getTranslation(this._hass, "shadow_1_8m")}</div><div class="astronomy-hero-v" data-role="hero-shadow">${shadowLabel}</div></div>
          </div>
          ${daylight ? `
            <div class="astronomy-slider">
              <div class="astronomy-slider-track" style="background:${gradient}"></div>
              ${marks.map((mark) => `<span class="astronomy-slider-mark" style="left:${mark.pct.toFixed(2)}%" title="${getTranslation(this._hass, mark.label)}"></span>`).join("")}
              <span class="astronomy-slider-now" data-role="astronomy-now" style="left:${sliderPct.toFixed(2)}%"></span>
              <input class="astronomy-slider-input" data-role="astronomy-input" type="range" min="0" max="1439" step="1" value="${selectedMinute}" ${this._heroSamples ? "" : "disabled"} aria-label="${getTranslation(this._hass, "daylight_slider")}" aria-valuetext="${timeLabel}" />
            </div>
            <div class="astronomy-slider-marks">
              ${marks.map((mark) => `<span style="left:${mark.pct.toFixed(2)}%">${mark.time}</span>`).join("")}
            </div>
          ` : ""}
        </div>
      </section>
      </div>
    `;
  }

  _buildSunGlobe(attrs = {}) {
    const size = 200;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 86;
    const rad = Math.PI / 180;
    const center = this._globeCenter || { lat: 0, lon: 0 };
    const id = this._globeId;

    const toVector = (latDeg, lonDeg) => {
      const lat = latDeg * rad;
      const lon = (lonDeg - center.lon) * rad;
      const lat0 = center.lat * rad;
      return {
        x: Math.cos(lat) * Math.sin(lon),
        y: Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * Math.cos(lat) * Math.cos(lon),
        z: Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * Math.cos(lat) * Math.cos(lon),
      };
    };
    const toScreen = (point) => ({ x: cx + point.x * radius, y: cy - point.y * radius });
    const pathOf = (points) => points
      .map((point, index) => {
        const screen = toScreen(point);
        return `${index ? "L" : "M"}${screen.x.toFixed(1)} ${screen.y.toFixed(1)}`;
      })
      .join(" ");

    const clipRing = (ring) => {
      const visible = [];
      for (let i = 0; i < ring.length; i += 1) {
        const previous = ring[(i - 1 + ring.length) % ring.length];
        const current = ring[i];
        const previousIn = previous.z >= 0;
        const currentIn = current.z >= 0;
        if (currentIn !== previousIn) {
          const t = previous.z / (previous.z - current.z);
          visible.push({
            x: previous.x + t * (current.x - previous.x),
            y: previous.y + t * (current.y - previous.y),
            z: 0,
          });
        }
        if (currentIn) visible.push(current);
      }
      return visible;
    };

    const landPaths = WORLD_LAND.map((ring) => {
      const points = clipRing(ring.map(([lon, lat]) => toVector(lat, lon)));
      return points.length > 2 ? `<path d="${pathOf(points)}" />` : "";
    }).join("");

    const graticule = [];
    for (let lon = -180; lon < 180; lon += 30) {
      let run = [];
      for (let lat = -90; lat <= 90; lat += 3) {
        const point = toVector(lat, lon);
        if (point.z >= 0) {
          run.push(point);
        } else if (run.length > 1) {
          graticule.push(run);
          run = [];
        } else {
          run = [];
        }
      }
      if (run.length > 1) graticule.push(run);
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      let run = [];
      for (let lon = -180; lon <= 180; lon += 3) {
        const point = toVector(lat, lon);
        if (point.z >= 0) {
          run.push(point);
        } else if (run.length > 1) {
          graticule.push(run);
          run = [];
        } else {
          run = [];
        }
      }
      if (run.length > 1) graticule.push(run);
    }

    const subLat = Number(attrs.subsolar_latitude);
    const subLon = Number(attrs.subsolar_longitude);
    const obsLat = Number(attrs.latitude);
    const obsLon = Number(attrs.longitude);
    const hasSun = Number.isFinite(subLat) && Number.isFinite(subLon);
    const hasObserver = Number.isFinite(obsLat) && Number.isFinite(obsLon);

    let nightPath = "";
    let terminatorPath = "";
    let sunMarker = "";
    if (hasSun) {
      const sun = toVector(subLat, subLon);
      const sunScreen = toScreen(sun);
      let u = Math.abs(sun.z) < 0.9
        ? { x: -sun.y, y: sun.x, z: 0 }
        : { x: 1, y: 0, z: 0 };
      const uLength = Math.hypot(u.x, u.y, u.z) || 1;
      u = { x: u.x / uLength, y: u.y / uLength, z: u.z / uLength };
      const v = {
        x: sun.y * u.z - sun.z * u.y,
        y: sun.z * u.x - sun.x * u.z,
        z: sun.x * u.y - sun.y * u.x,
      };

      const phi = Math.atan2(v.z, u.z);
      const terminator = [];
      for (let i = 0; i <= 90; i += 1) {
        const angle = phi - Math.PI / 2 + (Math.PI * i) / 90;
        terminator.push({
          x: u.x * Math.cos(angle) + v.x * Math.sin(angle),
          y: u.y * Math.cos(angle) + v.y * Math.sin(angle),
          z: u.z * Math.cos(angle) + v.z * Math.sin(angle),
        });
      }
      terminatorPath = pathOf(terminator);

      const sunPlanar = Math.hypot(sun.x, sun.y);
      if (sunPlanar < 1e-4) {
        if (sun.z < 0) {
          nightPath = `M ${cx + radius} ${cy} A ${radius} ${radius} 0 1 0 ${cx - radius} ${cy} A ${radius} ${radius} 0 1 0 ${cx + radius} ${cy} Z`;
        }
      } else {
        const psi = Math.atan2(sun.y, sun.x);
        const limb = [];
        for (let i = 0; i <= 90; i += 1) {
          const angle = psi + Math.PI / 2 + (Math.PI * i) / 90;
          limb.push({ x: Math.cos(angle), y: Math.sin(angle), z: 0 });
        }
        const terminatorEnd = terminator[terminator.length - 1];
        const distance = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
        const orderedLimb = distance(terminatorEnd, limb[limb.length - 1])
          < distance(terminatorEnd, limb[0])
          ? limb.slice().reverse()
          : limb;
        nightPath = `${pathOf(terminator)} ${pathOf(orderedLimb).replace(/^M/, "L")} Z`;
      }

      if (sun.z > 0) {
        sunMarker = `
          <circle cx="${sunScreen.x.toFixed(1)}" cy="${sunScreen.y.toFixed(1)}" r="16" fill="#ffcf5c" opacity="0.26" />
          <circle cx="${sunScreen.x.toFixed(1)}" cy="${sunScreen.y.toFixed(1)}" r="8" fill="#ffcf5c" opacity="0.72" />
          <circle cx="${sunScreen.x.toFixed(1)}" cy="${sunScreen.y.toFixed(1)}" r="4.2" fill="#fff6d8" />`;
      }
    }

    let observerMarker = "";
    if (hasObserver) {
      const observer = toVector(obsLat, obsLon);
      if (observer.z > 0) {
        const screen = toScreen(observer);
        observerMarker = `
          <circle cx="${screen.x.toFixed(1)}" cy="${screen.y.toFixed(1)}" r="5.6" fill="none" stroke="#e8f4ff" stroke-width="1.4" opacity="0.9" />
          <circle cx="${screen.x.toFixed(1)}" cy="${screen.y.toFixed(1)}" r="2.2" fill="#e8f4ff" />`;
      }
    }

    const cityLights = [
      [40.4, -3.7], [48.9, 2.4], [51.5, -0.1], [41.9, 12.5], [52.5, 13.4], [55.8, 37.6],
      [59.3, 18.1], [40.7, -74.0], [34.1, -118.2], [35.7, 139.7], [37.6, 127.0],
      [-33.9, 151.2], [19.4, -99.1], [-23.5, -46.6], [28.6, 77.2], [1.35, 103.8],
      [31.2, 121.5], [25.2, 55.3], [6.5, 3.4], [-1.3, 36.8], [30.0, 31.2], [-34.6, -58.4],
    ].map(([lat, lon]) => {
      const point = toVector(lat, lon);
      if (point.z <= 0) return "";
      const screen = toScreen(point);
      return `<circle cx="${screen.x.toFixed(1)}" cy="${screen.y.toFixed(1)}" r="${(0.55 + point.z * 0.75).toFixed(2)}" />`;
    }).join("");

    return `
      <svg class="astronomy-globe" viewBox="0 0 ${size} ${size}" role="img" aria-label="${getTranslation(this._hass, "sun_title")}">
        <defs>
          <radialGradient id="mc-globe-ocean-${id}" cx="35%" cy="28%" r="78%">
            <stop offset="0%" stop-color="#2c85ad"/>
            <stop offset="55%" stop-color="#125874"/>
            <stop offset="100%" stop-color="#062838"/>
          </radialGradient>
          <clipPath id="mc-globe-clip-${id}"><circle cx="${cx}" cy="${cy}" r="${radius}" /></clipPath>
          ${nightPath ? `<clipPath id="mc-globe-night-${id}"><path d="${nightPath}" /></clipPath>` : ""}
          <filter id="mc-globe-blur-${id}" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="${radius}" fill="url(#mc-globe-ocean-${id})" />
        <g clip-path="url(#mc-globe-clip-${id})">
          <g fill="rgba(111, 191, 154, 0.78)" stroke="rgba(214, 255, 236, 0.22)" stroke-width="0.5">
            ${landPaths}
          </g>
          <g fill="none" stroke="rgba(220, 245, 255, 0.14)" stroke-width="0.8">
            ${graticule.map((run) => `<path d="${pathOf(run)}" />`).join("")}
          </g>
          ${nightPath ? `<path d="${nightPath}" fill="rgba(2, 8, 20, 0.86)" filter="url(#mc-globe-blur-${id})" />` : ""}
          ${nightPath ? `<g clip-path="url(#mc-globe-night-${id})" fill="#ffd9a0" opacity="0.6">${cityLights}</g>` : ""}
          ${terminatorPath ? `<path d="${terminatorPath}" fill="none" stroke="rgba(255, 220, 150, 0.5)" stroke-width="1" stroke-dasharray="3 3" />` : ""}
          ${sunMarker}
          ${observerMarker}
        </g>
        <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="rgba(170, 220, 245, 0.35)" stroke-width="1.2" />
      </svg>
    `;
  }

  _refreshSunGlobe() {
    const host = this.shadowRoot?.querySelector?.('[data-role="sun-globe"]');
    if (!host) return;
    const attrs = { ...(this._globeAttrs || {}), ...(this._globePreview || {}) };
    host.innerHTML = `
      ${this._buildSunGlobe(attrs)}
      <div class="astronomy-globe-hint">${getTranslation(this._hass, "sun_globe_hint")}</div>
    `;
  }

  _resetGlobeToObserver() {
    const attrs = this._globeAttrs || {};
    const lat = Number(attrs.latitude);
    const lon = Number(attrs.longitude);
    if (Number.isFinite(lat) && Number.isFinite(lon)) {
      this._globeCenter = { lat, lon };
      this._refreshSunGlobe();
      this._updateGlobeCenterButton();
    }
  }

  _updateGlobeCenterButton() {
    const button = this.shadowRoot?.querySelector?.('[data-role="globe-center"]');
    if (!button) return;
    const attrs = this._globeAttrs || {};
    const lat = Number(attrs.latitude);
    const lon = Number(attrs.longitude);
    const center = this._globeCenter;
    const displaced = Boolean(center)
      && Number.isFinite(lat)
      && Number.isFinite(lon)
      && (
        Math.abs(center.lat - lat) > 0.5
        || Math.abs(((center.lon - lon + 540) % 360) - 180) > 0.5
      );
    button.hidden = !displaced;
  }

  _scheduleSunGlobeRefresh() {
    if (this._globeFrame) return;
    this._globeFrame = requestAnimationFrame(() => {
      this._globeFrame = null;
      this._refreshSunGlobe();
    });
  }

  _bindSunGlobe() {
    const host = this.shadowRoot?.querySelector?.('[data-role="sun-globe"]');
    if (!host) return;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let moved = 0;
    let lastTapAt = 0;
    let lastTapX = 0;
    let lastTapY = 0;
    host.addEventListener("pointerdown", (event) => {
      dragging = true;
      moved = 0;
      lastX = event.clientX;
      lastY = event.clientY;
      host.classList.add("is-dragging");
      try {
        host.setPointerCapture?.(event.pointerId);
      } catch {
        // Synthetic or unsupported pointer events can skip capture.
      }
    });
    host.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      const center = this._globeCenter || { lat: 0, lon: 0 };
      center.lon = (((center.lon - dx * 0.5 + 180) % 360) + 360) % 360 - 180;
      center.lat = Math.max(-75, Math.min(75, center.lat + dy * 0.5));
      this._globeCenter = center;
      this._updateGlobeCenterButton();
      this._scheduleSunGlobeRefresh();
    });
    const endDrag = (event, cancelled = false) => {
      if (!dragging) return;
      dragging = false;
      host.classList.remove("is-dragging");
      try {
        host.releasePointerCapture?.(event.pointerId);
      } catch {
        // The pointer may not be captured; nothing to release.
      }
      if (!cancelled && (event.pointerType === "touch" || event.pointerType === "pen") && moved < 10) {
        const now = Date.now();
        const isDoubleTap = now - lastTapAt < 320
          && Math.abs(event.clientX - lastTapX) < 24
          && Math.abs(event.clientY - lastTapY) < 24;
        if (isDoubleTap) {
          lastTapAt = 0;
          this._resetGlobeToObserver();
        } else {
          lastTapAt = now;
          lastTapX = event.clientX;
          lastTapY = event.clientY;
        }
      }
    };
    host.addEventListener("pointerup", (event) => endDrag(event, false));
    host.addEventListener("pointercancel", (event) => endDrag(event, true));
    host.addEventListener("dblclick", () => this._resetGlobeToObserver());
    const centerButton = this.shadowRoot?.querySelector?.('[data-role="globe-center"]');
    if (centerButton) {
      centerButton.addEventListener("click", () => this._resetGlobeToObserver());
    }
    this._updateGlobeCenterButton();

    const input = this.shadowRoot?.querySelector?.('[data-role="astronomy-input"]');
    if (input && !input.disabled) {
      input.addEventListener("input", (event) => {
        this._markSliderInteraction();
        this._applyHeroMinute(Number(event.target.value), true);
      });
      input.addEventListener("blur", () => this._flushPendingUpdate());
    }
    const reset = this.shadowRoot?.querySelector?.('[data-role="astronomy-reset"]');
    if (reset) {
      reset.addEventListener("click", () => this._resetHeroToNow());
    }
    const bandRangeButtons = this.shadowRoot?.querySelectorAll?.('[data-role="jump"]') || [];
    bandRangeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const minute = Number(button.dataset.minute);
        if (Number.isFinite(minute)) this._applyHeroMinute(minute, true);
      });
    });
    const panelToggles = this.shadowRoot?.querySelectorAll?.('[data-role="toggle-panel"]') || [];
    panelToggles.forEach((button) => {
      button.addEventListener("click", () => {
        const panel = button.dataset.panel;
        if (!panel) return;
        const expanded = !this._astronomyPanels[panel];
        this._astronomyPanels[panel] = expanded;
        const section = this.shadowRoot?.querySelector?.(`[data-panel-section="${panel}"]`);
        if (section) section.hidden = !expanded;
        button.setAttribute("aria-expanded", String(expanded));
        const grid = this.shadowRoot?.querySelector?.(".astronomy-grid");
        if (grid) {
          const visible = ["sun", "moon"].filter((key) => this._astronomyPanels[key]).length;
          grid.classList.toggle("astronomy-grid--single", visible === 1);
        }
      });
    });
  }

  _applyHeroMinute(minute, fromUser) {
    const point = this._heroPoint(minute);
    if (!point) return;
    const nowMinute = this._heroNowMinute(this._astronomyWindow);
    const atNow = Math.abs(minute - nowMinute) < 1;
    this._sliderMinute = fromUser && !atNow ? minute : null;
    const attrs = this._globeAttrs || {};
    const liveElevation = Number(attrs.elevation);
    const liveAzimuth = Number(attrs.azimuth);
    const useLivePosition = this._sliderMinute == null
      && Number.isFinite(liveElevation)
      && Number.isFinite(liveAzimuth);
    const elevation = useLivePosition ? liveElevation : point.elevation;
    const azimuth = useLivePosition ? liveAzimuth : point.azimuth;

    const setText = (role, text) => {
      const element = this.shadowRoot?.querySelector?.(`[data-role="${role}"]`);
      if (element) element.textContent = text;
    };

    setText("astronomy-clock", this._heroTimeLabel(minute, this._astronomyWindow));
    const phase = this._sunPhaseAt(minute, elevation);
    const pill = this.shadowRoot?.querySelector?.('[data-role="hero-phase"]');
    if (pill) pill.className = `astronomy-phase ${phase.className}`;
    setText("hero-phase-label", getTranslation(this._hass, phase.label));
    setText("hero-altitude", this._formatElevation(elevation));
    setText("hero-direction", `${this._convertDegreesToCardinal(azimuth)} ${this._formatNumber(azimuth, 0)}°`);
    setText("hero-shadow", this._formatShadow(elevation));

    const moment = new Date(this._astronomyWindow ? this._astronomyWindow.startMs : new Date().setHours(0, 0, 0, 0));
    moment.setMinutes(minute);
    const marker = this.shadowRoot?.querySelector?.('[data-role="astronomy-now"]');
    if (marker && this._astronomyWindow) {
      marker.style.left = `${this._daylightPct(this._astronomyWindow, moment.getTime()).toFixed(2)}%`;
    }
    const input = this.shadowRoot?.querySelector?.('[data-role="astronomy-input"]');
    if (input) {
      input.value = String(minute);
      input.setAttribute("aria-valuetext", this._heroTimeLabel(minute, this._astronomyWindow));
    }
    const reset = this.shadowRoot?.querySelector?.('[data-role="astronomy-reset"]');
    if (reset) reset.hidden = this._sliderMinute == null;

    const dayPalette = phase.className === "is-day" || phase.className === "is-golden";
    this._heroDayPalette = dayPalette;
    const hero = this.shadowRoot?.querySelector?.('[data-role="sun-hero"]');
    if (hero) hero.classList.toggle("astronomy-hero--day", dayPalette);
    const toggles = this.shadowRoot?.querySelector?.(".astronomy-toggles");
    if (toggles) {
      toggles.classList.toggle("astronomy-toggles--day", dayPalette);
      toggles.classList.toggle("astronomy-toggles--night", !dayPalette);
    }

    this._globePreview = this._sliderMinute == null
      ? null
      : { subsolar_latitude: point.subsolarLatitude, subsolar_longitude: point.subsolarLongitude };
    this._scheduleSunGlobeRefresh();
  }

  _resetHeroToNow() {
    this._sliderMinute = null;
    this._globePreview = null;
    this._applyHeroMinute(this._heroNowMinute(this._astronomyWindow), false);
  }

  _updateAstronomyClock() {
    if (this._currentForecast !== "astronomy") return;
    if (this._sliderMinute != null) return;
    const nowMs = Date.now();
    const clock = this.shadowRoot?.querySelector?.('[data-role="astronomy-clock"]');
    if (clock) clock.textContent = this._formatAstronomyMoment(nowMs).time;
    const marker = this.shadowRoot?.querySelector?.('[data-role="astronomy-now"]');
    if (marker && this._astronomyWindow) {
      marker.style.left = `${this._daylightPct(this._astronomyWindow, nowMs).toFixed(2)}%`;
    }
    const input = this.shadowRoot?.querySelector?.('[data-role="astronomy-input"]');
    if (input && this._astronomyWindow) {
      input.value = String(this._heroNowMinute(this._astronomyWindow));
      input.setAttribute("aria-valuetext", this._formatAstronomyMoment(nowMs).time);
    }
  }

  _setupAstronomyClock() {
    if (this._astronomyTimer) {
      clearInterval(this._astronomyTimer);
      this._astronomyTimer = null;
    }
    if (this._currentForecast !== "astronomy" || !this._config.option_show_astronomy) {
      this._sliderMinute = null;
      this._globePreview = null;
      this._astronomyPanels = { sun: false, moon: false };
      return;
    }
    this._astronomyTimer = setInterval(() => this._updateAstronomyClock(), 30000);
  }

  _renderAstronomyStat(label, value, icon, accent) {
    return `<div class="astronomy-stat" style="--stat-accent:${accent}">
      <div class="astronomy-stat-head"><ha-icon icon="${icon}"></ha-icon><span>${label}</span></div>
      <div class="astronomy-stat-value">${value}</div>
      <span class="astronomy-stat-bar"></span>
    </div>`;
  }

  _renderAstronomyTab(sun, sunToday, moonPhase, moonAttrs, moonrise, moonset) {
    const showSun = this._astronomyPanels.sun === true;
    const showMoon = this._astronomyPanels.moon === true;
    const sunRise = sunToday.sunrise
      || sun?.attributes?.sunrise
      || this._hass.states[this._config.sunrise_entity]?.state;
    const sunSet = sunToday.sunset
      || sun?.attributes?.sunset
      || this._hass.states[this._config.sunset_entity]?.state;
    const noonToday = sunToday.noon || sun?.attributes?.noon;
    const noonTomorrow = sun?.attributes?.tomorrow?.noon;
    const noonTodayMs = noonToday ? new Date(noonToday).getTime() : NaN;
    const sunNoon = Number.isFinite(noonTodayMs) && noonTodayMs > Date.now()
      ? noonToday
      : (noonTomorrow || noonToday);
    const daylight = sunToday.daylight_duration ?? sun?.attributes?.daylight_duration;
    const nextRise = sun?.attributes?.next_sunrise || sunRise;
    const nextSet = sun?.attributes?.next_sunset || sunSet;

    const moonRise = moonAttrs.moonrise_current || moonrise?.state;
    const moonSet = moonAttrs.moonset_current || moonset?.state;
    const moonProgress = this._astronomyProgress(moonRise, moonSet);
    const sunProgress = this._astronomyProgress(sunRise, sunSet);
    const liveElevation = Number(sun?.attributes?.elevation);
    const liveDayPalette = Number.isFinite(liveElevation)
      ? liveElevation >= -4
      : sunProgress.visible;
    const sunParts = this._formatAstronomyMoment(sunRise);
    const sunSetParts = this._formatAstronomyMoment(sunSet);
    const moonRiseParts = this._formatAstronomyMoment(moonRise);
    const moonSetParts = this._formatAstronomyMoment(moonSet);

    const sunDuration = daylight != null
      ? this._formatAstronomyHours(daylight)
      : this._formatAstronomyHours(
        sunRise && sunSet ? (new Date(sunSet) - new Date(sunRise)) / 3600000 : null
      );
    const moonDuration = moonRise && moonSet
      ? this._formatAstronomyHours(
        ((new Date(moonSet) - new Date(moonRise) + 86400000) % 86400000) / 3600000
      )
      : "-";
    const moonPhaseLabel = getTranslation(this._hass, moonPhase?.state || "unknown");
    const moonPhaseIcon = this._getMoonIcon(moonPhase?.state);
    const moonDistance = Number(moonAttrs.moon_distance);
    const moonDistanceValue = Number.isFinite(moonDistance)
      ? `${this._formatNumber(moonDistance, 0)} km`
      : "-";
    const moonDayValue = moonAttrs.moon_day != null ? String(moonAttrs.moon_day) : "-";
    const moonEvents = [
      { label: getTranslation(this._hass, "moon_full_event"), value: moonAttrs.next_full_moon, icon: "mdi:moon-full", color: "#f2f7ff" },
      { label: getTranslation(this._hass, "moon_new_event"), value: moonAttrs.next_new_moon, icon: "mdi:moon-new", color: "#8f9db0" },
      { label: getTranslation(this._hass, "first_quarter"), value: moonAttrs.next_first_quarter, icon: "mdi:moon-first-quarter", color: "linear-gradient(90deg, #8f9db0 50%, #f2f7ff 50%)" },
      { label: getTranslation(this._hass, "last_quarter"), value: moonAttrs.next_last_quarter, icon: "mdi:moon-last-quarter", color: "linear-gradient(90deg, #f2f7ff 50%, #8f9db0 50%)" },
    ]
      .filter((event) => event.value)
      .sort((a, b) => new Date(a.value) - new Date(b.value));
    const currentElevation = sun?.attributes?.elevation;
    const currentAzimuth = sun?.attributes?.azimuth;
    const currentAzimuthLabel = currentAzimuth != null && Number.isFinite(Number(currentAzimuth))
      ? `${this._convertDegreesToCardinal(currentAzimuth)} ${this._formatNumber(currentAzimuth, 0)}°`
      : "-";

    const sunStateLabel = getTranslation(
      this._hass,
      sun?.state || "unknown",
      {},
      sun?.state || "unknown"
    );

    if (!sunRise && !sunSet && !moonRise && !moonSet) {
      return `
        <div class="forecast-section astronomy-section">
          <div class="astronomy-unavailable">${getTranslation(this._hass, "astronomy_unavailable")}</div>
        </div>
      `;
    }

    return `
      <div class="forecast-section astronomy-section">
        ${this._renderSunHero(sun, sunToday)}
        <div class="astronomy-toggles ${this._heroDayPalette ? "astronomy-toggles--day" : "astronomy-toggles--night"}">
          <button type="button" class="astronomy-toggle" data-role="toggle-panel" data-panel="sun" aria-controls="astronomy-sun-panel" aria-expanded="${showSun}">
            <ha-icon icon="mdi:weather-sunny"></ha-icon><span>${getTranslation(this._hass, "sun_title")}</span><ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </button>
          <button type="button" class="astronomy-toggle" data-role="toggle-panel" data-panel="moon" aria-controls="astronomy-moon-panel" aria-expanded="${showMoon}">
            <ha-icon icon="${moonPhaseIcon}"></ha-icon><span>${getTranslation(this._hass, "moon_title")}</span><ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </button>
        </div>
        <div class="astronomy-grid ${showSun !== showMoon ? "astronomy-grid--single" : ""}">
          <section id="astronomy-sun-panel" data-panel-section="sun" ${showSun ? "" : "hidden"} class="astronomy-card ${liveDayPalette ? "astronomy-card--day" : "astronomy-card--night"}">
            <div class="astronomy-title">
              <div class="astronomy-title-main">
                <ha-icon icon="mdi:weather-sunny"></ha-icon>
                <span>${getTranslation(this._hass, "sun_title")}</span>
              </div>
              <span class="astronomy-state">${sunStateLabel}</span>
            </div>
            <div class="astronomy-times">
              <div class="astronomy-event">
                <span>${getTranslation(this._hass, "sunrise_label")}</span>
                <strong>${sunParts.time}</strong>
                <small>${sunParts.date}</small>
              </div>
              <div class="astronomy-event astronomy-event--end">
                <span>${getTranslation(this._hass, "sunset_label")}</span>
                <strong>${sunSetParts.time}</strong>
                <small>${sunSetParts.date}</small>
              </div>
            </div>
            ${this._buildAstronomyArc(sunProgress.progress, sunProgress.visible, "sun")}
            <div class="astronomy-stats astronomy-stats--sun">
              ${this._renderAstronomyStat(getTranslation(this._hass, "daylight_duration"), sunDuration, "mdi:white-balance-sunny", "#f2a33c")}
              ${this._renderAstronomyStat(getTranslation(this._hass, "next_sunrise"), this._formatNextSunMoment(nextRise), "mdi:weather-sunset-up", "#5b9bd5")}
              ${this._renderAstronomyStat(getTranslation(this._hass, "next_sunset"), this._formatNextSunMoment(nextSet), "mdi:weather-sunset-down", "#ff8a65")}
              ${this._renderAstronomyStat(getTranslation(this._hass, "solar_noon"), this._formatNextSunMoment(sunNoon), "mdi:sun-clock-outline", "#ffd166")}
              ${this._renderAstronomyStat(getTranslation(this._hass, "elevation"), this._formatElevation(currentElevation), "mdi:arrow-up-down", "#68c2e3")}
              ${this._renderAstronomyStat(getTranslation(this._hass, "azimuth_label"), currentAzimuthLabel, "mdi:compass-outline", "#6fbf9a")}
            </div>
          </section>
          <section id="astronomy-moon-panel" data-panel-section="moon" ${showMoon ? "" : "hidden"} class="astronomy-card ${liveDayPalette ? "astronomy-card--day" : "astronomy-card--night"}">
            <div class="astronomy-title">
              <div class="astronomy-title-main">
                <ha-icon icon="${moonPhaseIcon}" class="astronomy-moon-icon"></ha-icon>
                <span>${getTranslation(this._hass, "moon_title")}</span>
              </div>
            </div>
            <div class="astronomy-times">
              <div class="astronomy-event">
                <span>${getTranslation(this._hass, "moonrise_label")}</span>
                <strong>${moonRiseParts.time}</strong>
                <small>${moonRiseParts.date}</small>
              </div>
              <div class="astronomy-event astronomy-event--end">
                <span>${getTranslation(this._hass, "moonset_label")}</span>
                <strong>${moonSetParts.time}</strong>
                <small>${moonSetParts.date}</small>
              </div>
            </div>
            ${this._buildAstronomyArc(moonProgress.progress, moonProgress.visible, "moon")}
            <div class="astronomy-stats">
              ${this._renderAstronomyStat(
                moonPhaseLabel,
                `${this._formatNumber(moonAttrs.illuminated_percentage ?? "-", 0)}%`,
                moonPhaseIcon,
                "#b7a6f3"
              )}
              ${this._renderAstronomyStat(getTranslation(this._hass, "moon_visibility"), moonDuration, "mdi:clock-outline", "#68c2e3")}
              ${this._renderAstronomyStat(getTranslation(this._hass, "moon_distance_label"), moonDistanceValue, "mdi:map-marker-distance", "#6fbf9a")}
              ${this._renderAstronomyStat(getTranslation(this._hass, "moon_day_label"), moonDayValue, "mdi:calendar-clock", "#f2a33c")}
            </div>
            ${moonEvents.length ? `
              <div class="astronomy-stats astronomy-stats--events">
                ${moonEvents.map((event) => this._renderAstronomyStat(
                  event.label,
                  this._formatAstronomyShortDate(event.value),
                  event.icon,
                  event.color
                )).join("")}
              </div>
            ` : ""}
          </section>
        </div>
      </div>
    `;
  }


  _getForecastPropFromWeather(forecast, date, propKey) {
    if (!forecast || !Array.isArray(forecast)) return undefined;
    const day = date.toDateString();
    const forecastForThisDay = forecast.filter(o => new Date(o.datetime).toDateString() === day);
    if (forecastForThisDay.length === 1) {
      return forecastForThisDay[0][propKey] !== undefined ? String(forecastForThisDay[0][propKey]) : undefined;
    } else if (forecastForThisDay.length === 2) {
      const dayForecast = forecastForThisDay.find(o => o.daytime === true);
      const nightForecast = forecastForThisDay.find(o => o.daytime === false);
      if (propKey === 'templow') {
        return nightForecast?.temperature !== undefined ? String(nightForecast.temperature) : undefined;
      }
      return dayForecast?.[propKey] !== undefined ? String(dayForecast[propKey]) : undefined;
    }
    return undefined;
  }

  async _fetchForecasts(type) {
    if (!this._hass || !this._config?.entity) return [];
    const cache = type === "daily" ? this._dailyForecastsCache : this._hourlyForecastsCache;
    const now = Date.now();

    // Usar caché si todavía está vigente
    if (cache.data.length > 0 && (now - cache.timestamp) < this._cacheTTL) {
      this._log(`Using cached ${type} forecasts, count = ${cache.data.length}`);
      this._log(`${type} forecasts array =\n${JSON.stringify(cache.data, null, 2)}`);
      return cache.data;
    }

    try {
      const response = await this._hass.callWS({
        type: "call_service",
        domain: "weather",
        service: "get_forecasts",
        service_data: {
          entity_id: this._config.entity,
          type: type
        },
        return_response: true
      });

      const forecasts = response?.response?.[this._config.entity]?.forecast || [];
      const processedForecasts = forecasts.map(forecast => ({
        ...forecast,
        datetime: new Date(forecast.datetime),
        condition: forecast.condition ? forecast.condition.replace(/-/g, "_") : forecast.condition
      }));

      cache.data = processedForecasts;
      cache.timestamp = now;

      // 🔎 LOG RESUMEN Y ARRAY COMPLETO
      this._log(`Fetched new ${type} forecasts, count = ${processedForecasts.length}`);
      this._log(`${type} forecasts array =\n${JSON.stringify(processedForecasts, null, 2)}`);

      return processedForecasts;

    } catch (error) {
      console.error(`MeteocatCard: Error fetching ${type} forecasts:`, error);
      const entity = this._hass.states[this._config.entity];

      if (entity?.attributes?.forecast) {
        cache.data = entity.attributes.forecast
          .filter(f => new Date(f.datetime).toISOString().split('T')[0] === new Date().toISOString().split('T')[0] || type === "daily")
          .map(forecast => ({
            ...forecast,
            datetime: new Date(forecast.datetime),
            condition: forecast.condition ? forecast.condition.replace(/-/g, "_") : forecast.condition
          }));

        cache.timestamp = now;

        // 🔎 LOG FALLBACK
        this._log(`Falling back to entity attributes for ${type} forecasts, count = ${cache.data.length}`);
        this._log(`${type} forecasts array (fallback) =\n${JSON.stringify(cache.data, null, 2)}`);

        return cache.data;
      }
      return [];
    }
  }

  _isDaytime(timestamp) {
    if (!this._hass || !this._config.sunrise_entity || !this._config.sunset_entity) {
      this._log("Sunrise or sunset data unavailable, falling back to default day/night logic");
      const hour = new Date(timestamp).getHours();
      return hour >= 6 && hour < 18;
    }

    const sunrise = this._hass.states[this._config.sunrise_entity]?.state;
    const sunset = this._hass.states[this._config.sunset_entity]?.state;

    if (!sunrise || !sunset) {
      this._log("Sunrise or sunset data unavailable, falling back to default day/night logic");
      const hour = new Date(timestamp).getHours();
      return hour >= 6 && hour < 18;
    }

    const now = new Date(timestamp);
    const sunriseTime = new Date(sunrise);
    const sunsetTime = new Date(sunset);

    sunriseTime.setFullYear(now.getFullYear(), now.getMonth(), now.getDate());
    sunsetTime.setFullYear(now.getFullYear(), now.getMonth(), now.getDate());

    return now >= sunriseTime && now < sunsetTime;
  }

  _getMoonIcon(phase) {
    const icon_map = {
      "new_moon": "mdi:moon-new",
      "waxing_crescent": "mdi:moon-waxing-crescent",
      "first_quarter": "mdi:moon-first-quarter",
      "waxing_gibbous": "mdi:moon-waxing-gibbous",
      "full_moon": "mdi:moon-full",
      "waning_gibbous": "mdi:moon-waning-gibbous",
      "last_quarter": "mdi:moon-last-quarter",
      "waning_crescent": "mdi:moon-waning-crescent",
      "unknown": "mdi:moon",
    };
    return icon_map[phase] || "mdi:moon";
  }

  _formatNumber(value, decimals = 1) {
    if (value === "-" || value === null || value === undefined || isNaN(value)) {
      return "-";
    }
    const lang = this._hass?.language || "es";
    const localeMap = {
      en: "en-US",
      "en-GB": "en-GB",
      es: "es-ES",
      ca: "ca-ES"
    };
    const locale = localeMap[lang] || "es-ES";
    return Number(value).toLocaleString(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  async _update() {
    if (this._updateTimeout) {
      clearTimeout(this._updateTimeout);
    }
    this._updateTimeout = setTimeout(async () => {
      if (!this._hass || !this._config) return;

      const entity = this._hass.states[this._config.entity];
      const feelsLike = this._config.feels_like_entity ? this._hass.states[this._config.feels_like_entity] : null;
      const forecastMax = this._config.forecast_max_entity ? this._hass.states[this._config.forecast_max_entity] : null;
      const forecastMin = this._config.forecast_min_entity ? this._hass.states[this._config.forecast_min_entity] : null;
      const precipitation = this._config.precipitation_entity ? this._hass.states[this._config.precipitation_entity] : null;
      const precipitationProbability = this._config.precipitation_probability_entity ? this._hass.states[this._config.precipitation_probability_entity] : null;
      const precipitationIntensity = this._config.precipitation_intensity_entity ? this._hass.states[this._config.precipitation_intensity_entity] : null;
      const sunrise = this._hass.states[this._config.sunrise_entity];
      const sunset = this._hass.states[this._config.sunset_entity];
      const lightningTown = this._config.lightning_town_entity ? this._hass.states[this._config.lightning_town_entity] : null;
      const lightningRegion = this._config.lightning_region_entity ? this._hass.states[this._config.lightning_region_entity] : null;
      const moonPhase = this._config.moon_phase_entity ? this._hass.states[this._config.moon_phase_entity] : null;
      const moonrise = this._hass.states[this._config.moonrise_entity];
      const moonset = this._hass.states[this._config.moonset_entity];
      const alertsEntity = this._config.alerts_entity ? this._hass.states[this._config.alerts_entity] : null;
      const townName = this._config.town_name_entity ? this._hass.states[this._config.town_name_entity]?.state ?? "-" : "-";
      const stationTimestamp = this._config.station_timestamp_entity ? this._hass.states[this._config.station_timestamp_entity] : null;

      // Nuevas entidades para overrides
      const pressure = this._config.pressure_entity ? this._hass.states[this._config.pressure_entity]?.state ?? "-" : entity.attributes?.pressure ?? "-";
      const uvIndex = this._config.uv_index_entity ? this._hass.states[this._config.uv_index_entity]?.state ?? "-" : entity.attributes?.uv_index ?? "-";
      const temperature = this._config.temperature_entity ? this._hass.states[this._config.temperature_entity]?.state ?? "-" : entity.attributes?.temperature ?? "-";
      const windBearing = this._config.wind_bearing_entity ? this._hass.states[this._config.wind_bearing_entity]?.state ?? "-" : entity.attributes?.wind_bearing ?? "-";
      const windGustSpeed = this._config.wind_gust_speed_entity ? this._hass.states[this._config.wind_gust_speed_entity]?.state ?? "-" : entity.attributes?.wind_gust_speed ?? "-";
      const windSpeed = this._config.wind_speed_entity ? this._hass.states[this._config.wind_speed_entity]?.state ?? "-" : entity.attributes?.wind_speed ?? "-";
      const humidity = this._config.humidity_entity ? this._hass.states[this._config.humidity_entity]?.state ?? "-" : entity.attributes?.humidity ?? "-";
      const solarGlobalIrradiance = this._config.solar_global_irradiance_entity ? this._hass.states[this._config.solar_global_irradiance_entity]?.state ?? "-" : entity.attributes?.solar_global_irradiance ?? "-";
      const etoDaily = this._config.eto_daily_entity ? this._hass.states[this._config.eto_daily_entity]?.state ?? "-" : "-";
      const etoHourly = this._config.eto_hourly_entity ? this._hass.states[this._config.eto_hourly_entity]?.state ?? "-" : "-";
      const sun = this._config.sun_entity ? this._hass.states[this._config.sun_entity] : null;
      const sunState = sun?.state ? getTranslation(this._hass, sun.state, {}, sun.state) : "-";
      const sunAzimuth = sun?.attributes?.azimuth ?? "-";
      const sunAttrs = sun?.attributes || {};
      const sunToday = sunAttrs.today || {};
      const moonAttrs = moonPhase?.attributes || {};

      if (!entity) {
        this._applyWeatherEffects("unknown", true);
        this._content.innerHTML = `<div style="padding:16px">${getTranslation(this._hass, 'entity_not_found', { entity: this._config.entity })}</div>`;
        return;
      }

      const rawCondition = (entity.attributes?.condition || entity.state || "unknown").replace(/-/g, "_");
      const condition = getTranslation(this._hass, rawCondition.toLowerCase(), {}, rawCondition);
      const now = new Date();
      const isDay = rawCondition !== "clear_night" && this._isDaytime(now);

      this._applyWeatherEffects(rawCondition, isDay);
      const iconFile = this._getIconFile(rawCondition, isDay);
      const friendlyName = entity.attributes?.friendly_name || this._config.entity;
      this._log("friendly_name =", friendlyName);

      const cardinalDirection = this._convertDegreesToCardinal(windBearing);
      const windSpeedUnit = entity.attributes?.wind_speed_unit ?? "km/h";
      const windDisplay = windSpeed !== "-" && windGustSpeed !== "-"
        ? getTranslation(this._hass, 'wind', { value: `${cardinalDirection} ${this._formatNumber(windSpeed)} ${windSpeedUnit} (${getTranslation(this._hass, 'gust')} ${this._formatNumber(windGustSpeed)} ${windSpeedUnit})` })
        : windSpeed !== "-"
          ? getTranslation(this._hass, 'wind', { value: `${cardinalDirection} ${this._formatNumber(windSpeed)} ${windSpeedUnit}` })
          : getTranslation(this._hass, 'wind', { value: `${cardinalDirection} -` });

      this._dailyForecasts = await this._fetchForecasts("daily");
      this._hourlyForecasts = await this._fetchForecasts("hourly");
      const forecastCount = this._currentForecast === "daily"
        ? this._dailyForecasts.length
        : this._hourlyForecasts.length;
      const forecastMaxSlides = Math.max(0, forecastCount - this.visibleItems);
      if (this._currentForecast === "astronomy" && !this._config.option_show_astronomy) {
        this._currentForecast = "daily";
      }
      const chartHtml = this._currentForecast === "astronomy"
        ? ""
        : this._buildForecastChart(
          this._currentForecast,
          this._currentForecast === "daily" ? this._dailyForecasts : this._hourlyForecasts
        );

      let forecastHtml = `
        <div class="forecast-toggle">
          <button class="toggle-btn ${this._currentForecast === 'daily' ? 'active' : ''}" id="daily-btn">${getTranslation(this._hass, 'daily')}</button>
          <button class="toggle-btn ${this._currentForecast === 'hourly' ? 'active' : ''}" id="hourly-btn">${getTranslation(this._hass, 'hourly')}</button>
          ${this._config.option_show_astronomy ? `<button class="toggle-btn ${this._currentForecast === 'astronomy' ? 'active' : ''}" id="astronomy-btn">${getTranslation(this._hass, 'astronomy')}</button>` : ""}
          ${this._currentForecast !== 'astronomy' ? `<button class="forecast-now-btn" id="forecast-now-btn" ${this._currentSlide > 0 ? "" : "hidden"}><ha-icon icon="mdi:restore"></ha-icon>${getTranslation(this._hass, 'forecast_start')}</button>` : ""}
        </div>
      `;

      if (this._currentForecast === 'astronomy' && this._config.option_show_astronomy) {
        forecastHtml += this._renderAstronomyTab(
          sun,
          sunToday,
          moonPhase,
          moonAttrs,
          moonrise,
          moonset
        );
      } else if (this._currentForecast === 'daily' && this._dailyForecasts.length > 0) {
        forecastHtml += `
          <div class="forecast-section">
            <div class="forecast-title"><strong>${getTranslation(this._hass, 'daily_forecast')}</strong></div>
            <div class="forecast-slider">
              <div class="slider-container">
                <div class="slider-track">
                  ${this._dailyForecasts.map((forecast, i) => {
                    const forecastDate = new Date();
                    forecastDate.setDate(forecastDate.getDate() + i);
                    const condition = forecast.condition || this._getForecastPropFromWeather(this._dailyForecasts, forecastDate, 'condition') || 'unknown';
                    const isDay = forecast.daytime !== false;
                    const forecastIcon = this._getIconFile(condition, isDay, "forecast");
                    const maxTemp = forecast.temperature || this._getForecastPropFromWeather(this._dailyForecasts, forecastDate, 'temperature') || '-';
                    const minTemp = forecast.templow || this._getForecastPropFromWeather(this._dailyForecasts, forecastDate, 'templow') || '-';
                    const pop = forecast.precipitation_probability || this._getForecastPropFromWeather(this._dailyForecasts, forecastDate, 'precipitation_probability') || '-';
                    const forecastDay = this._formatForecastDate(forecast.datetime);
                    return `
                      <div class="forecast-item">
                        <div class="forecast-day">${forecastDay}</div>
                        <img src="${forecastIcon}" alt="${condition}" class="forecast-icon" draggable="false">
                        <div class="forecast-temp">${this._formatNumber(maxTemp)}°C / ${this._formatNumber(minTemp)}°C</div>
                        <div class="forecast-precip"><ha-icon icon="mdi:weather-rainy"></ha-icon>${this._formatNumber(pop, 0)}%</div>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
              ${chartHtml}
              <div class="slider-bar" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="${forecastMaxSlides}" aria-valuenow="${Math.min(this._currentSlide, forecastMaxSlides)}" aria-label="${getTranslation(this._hass, 'forecast_slider')}" title="${getTranslation(this._hass, 'forecast_slider_hint')}">
                <div class="slider-bg"></div>
              </div>
            </div>
          </div>
        `;
      } else if (this._currentForecast === 'hourly' && this._hourlyForecasts.length > 0) {
        forecastHtml += `
          <div class="forecast-section">
            <div class="forecast-title"><strong>${getTranslation(this._hass, 'hourly_forecast')}</strong></div>
            <div class="forecast-slider">
              <div class="slider-container">
                <div class="slider-track">
                  ${this._hourlyForecasts.map((forecast, i) => {
                    const forecastDate = new Date();
                    forecastDate.setHours(forecastDate.getHours() + i + 1);
                    const condition = forecast.condition || this._getForecastPropFromWeather(this._hourlyForecasts, forecastDate, 'condition') || 'unknown';
                    const forecastIcon = this._getIconFile(condition, this._isDaytime(forecastDate), "forecast");
                    const temp = forecast.temperature || this._getForecastPropFromWeather(this._hourlyForecasts, forecastDate, 'temperature') || '-';
                    const pos = forecast.precipitation || this._getForecastPropFromWeather(this._hourlyForecasts, forecastDate, 'precipitation') || '0';
                    const windSpeed = forecast.wind_speed || this._getForecastPropFromWeather(this._hourlyForecasts, forecastDate, 'wind_speed') || '-';
                    const humidity = forecast.humidity || this._getForecastPropFromWeather(this._hourlyForecasts, forecastDate, 'humidity') || '-';
                    const forecastHour = this._formatForecastHour(forecast.datetime);
                    return `
                      <div class="forecast-item">
                        <div class="forecast-hour">${forecastHour}</div>
                        <img src="${forecastIcon}" alt="${condition}" class="forecast-icon" draggable="false">
                        <div class="forecast-temp">${this._formatNumber(temp)}°C</div>
                        <div class="forecast-humidity"><ha-icon icon="mdi:water-percent"></ha-icon>${getTranslation(this._hass, 'humidity', { value: this._formatNumber(humidity, 0) })}</div>
                        <div class="forecast-precip"><ha-icon icon="mdi:weather-rainy"></ha-icon>${this._formatNumber(pos)} mm</div>
                        <div class="forecast-wind"><ha-icon icon="mdi:weather-windy"></ha-icon>${this._formatNumber(windSpeed)} km/h</div>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
              ${chartHtml}
              <div class="slider-bar" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="${forecastMaxSlides}" aria-valuenow="${Math.min(this._currentSlide, forecastMaxSlides)}" aria-label="${getTranslation(this._hass, 'forecast_slider')}" title="${getTranslation(this._hass, 'forecast_slider_hint')}">
                <div class="slider-bg"></div>
              </div>
            </div>
          </div>
        `;
      } else {
        const message = this._currentForecast === 'hourly' ? getTranslation(this._hass, 'no_hourly_forecast') : getTranslation(this._hass, 'no_forecast_data');
        forecastHtml += `<div class="forecast-section" style="padding: 20px; color: var(--secondary-text-color);">${message}</div>`;
      }

      let alertsHtml = '';
      if (alertsEntity) {
        const alertCount = Number.parseInt(alertsEntity.state ?? 0, 10) || 0;
        const alertKeys = [
          "alert_wind",
          "alert_rain_intensity",
          "alert_rain_intensity_30_min",
          "alert_rain_intensity_3_hours",
          "alert_rain",
          "alert_sea",
          "alert_cold",
          "alert_warm",
          "alert_warm_night",
          "alert_snow"
        ];
        const alertMap = {
          "alert_wind": getTranslation(this._hass, 'wind_alert'),
          "alert_rain_intensity": getTranslation(this._hass, 'rain_intensity_alert'),
          "alert_rain_intensity_30_min": getTranslation(this._hass, 'rain_intensity_alert_30_min'),
          "alert_rain_intensity_3_hours": getTranslation(this._hass, 'rain_intensity_alert_3_hours'),
          "alert_rain": getTranslation(this._hass, 'rain_alert'),
          "alert_sea": getTranslation(this._hass, 'sea_alert'),
          "alert_cold": getTranslation(this._hass, 'cold_alert'),
          "alert_warm": getTranslation(this._hass, 'warm_alert'),
          "alert_warm_night": getTranslation(this._hass, 'warm_night_alert'),
          "alert_snow": getTranslation(this._hass, 'snow_alert')
        };
        const alertIconMap = {
          "alert_wind": "mdi:weather-windy",
          "alert_rain_intensity": "mdi:weather-pouring",
          "alert_rain_intensity_30_min": "mdi:weather-pouring",
          "alert_rain_intensity_3_hours": "mdi:weather-pouring",
          "alert_rain": "mdi:weather-rainy",
          "alert_sea": "mdi:waves",
          "alert_cold": "mdi:snowflake",
          "alert_warm": "mdi:thermometer-high",
          "alert_warm_night": "mdi:weather-night",
          "alert_snow": "mdi:weather-snowy"
        };
        const activeAlerts = [];
        for (const key of alertKeys) {
          const entityId = this._config[`${key}_entity`];
          if (!entityId) continue;
          const specific = this._hass.states[entityId];
          if (specific?.state !== "opened") continue;

          const attrs = specific.attributes ?? {};
          const levelMeta = getAlertLevelMeta(this._hass, attrs.peligro);
          const startValue = attrs.inicio_comarca ?? attrs.inicio;
          const endValue = attrs.fin_comarca ?? attrs.fin;
          const expiryTs = endValue && isFinite(new Date(endValue).getTime())
            ? new Date(endValue).getTime()
            : Number.POSITIVE_INFINITY;
          const startTs = startValue && isFinite(new Date(startValue).getTime())
            ? new Date(startValue).getTime()
            : null;
          const expiry = Number.isFinite(expiryTs) ? this._formatTimestamp(endValue) : "";
          const start = startTs !== null ? this._formatTimestamp(startValue) : "";
          const isUpcoming = startTs !== null && startTs > Date.now();
          const danger = Number.parseInt(attrs.peligro, 10);

          let attrDetails = '';
          const attrKeys = ["inicio", "fin", "fecha", "periodo", "source", "comentario", "umbral", "peligro", "nivel"];
          attrKeys.forEach(attrKey => {
            const attrValue = attrKey === "inicio"
              ? (attrs.inicio_comarca ?? attrs.inicio)
              : attrKey === "fin"
                ? (attrs.fin_comarca ?? attrs.fin)
                : attrs[attrKey];
            if (attrValue !== undefined && attrValue !== null) {
              const displayValue = attrKey === "source"
                ? getAlertSourceLabel(this._hass, attrValue)
                : attrKey === "umbral"
                  ? getThresholdTranslation(this._hass, key, attrValue, attrValue)
                  : (attrKey === "inicio" || attrKey === "fin")
                    ? this._formatTimestamp(attrValue)
                    : attrValue;
              attrDetails += `<div class="alert-attr"><span class="alert-attr-name">${getTranslation(this._hass, attrKey)}:</span> <span class="alert-attr-value">${displayValue}</span></div>`;
            }
          });
          const detailStateClass = this._config.option_highlight_alert_details === true
            ? " alert-detail-item--colored"
            : this._alertsExpanded && this._selectedAlertKey === key
              ? " alert-detail-item--highlighted"
              : "";

          activeAlerts.push({
            key,
            name: alertMap[key],
            icon: alertIconMap[key] || "mdi:alert",
            levelMeta,
            start,
            expiry,
            expiryTs,
            isUpcoming,
            danger: Number.isFinite(danger) ? danger : 0,
            sortIndex: alertKeys.indexOf(key),
            detailHtml: `
              <div class="alert-detail-item${detailStateClass}" data-alert-key="${key}" id="alert-detail-${key}" tabindex="-1" style="--alert-detail-bg: ${levelMeta.background}; --alert-detail-fg: ${levelMeta.textColor};">
                <div class="alert-detail-header">
                  <div class="alert-name">${alertMap[key]}</div>
                  <span class="alert-detail-level" style="--alert-detail-level-color: ${levelMeta.color}; --alert-detail-level-bg: ${levelMeta.background}; --alert-detail-level-fg: ${levelMeta.textColor};">${levelMeta.label}</span>
                </div>
                ${attrDetails}
              </div>
            `
          });
        }

        activeAlerts.sort((a, b) => {
          if (a.expiryTs !== b.expiryTs) return a.expiryTs - b.expiryTs;
          if (b.danger !== a.danger) return b.danger - a.danger;
          return a.sortIndex - b.sortIndex;
        });

        const detailsHtml = activeAlerts.map(({ detailHtml }) => detailHtml).join("");

        alertsHtml = `
          <div class="alerts-section">
            <div class="alerts-title">${getTranslation(this._hass, 'alerts')}</div>
        `;
        if (alertCount === 0) {
          const noAlertMeta = getNoAlertMeta(this._hass);
          alertsHtml += `
            <div class="alerts-badges">
              <div class="alert-badge alert-badge--none" style="--alert-badge-color: ${noAlertMeta.color}; --alert-badge-bg: ${noAlertMeta.background}; --alert-badge-fg: ${noAlertMeta.textColor};">
                <ha-icon icon="mdi:check-circle"></ha-icon>
                <span class="alert-badge-name">${noAlertMeta.label}</span>
              </div>
            </div>
          `;
        } else {
          alertsHtml += `
            <div class="alerts-summary">
              <ha-icon icon="mdi:alert-circle" style="color: red;"></ha-icon> ${getTranslation(this._hass, 'active_alerts', { count: alertCount })}
            </div>
          `;
        }

        if (alertCount > 0 && activeAlerts.length > 0 && this._config.option_show_alert_badges !== false) {
          alertsHtml += `
            <div class="alerts-badges">
              ${activeAlerts.map(({ key, name, icon, levelMeta, start, expiry, isUpcoming }) => {
                const upcomingLabel = getTranslation(this._hass, 'upcoming');
                const endsLabel = getTranslation(this._hass, 'ends');
                const statusLabel = isUpcoming ? `${upcomingLabel} - ${levelMeta.label}` : levelMeta.label;
                const rightLines = [];
                if (isUpcoming) {
                  rightLines.push(`<span class="alert-badge-state">${upcomingLabel}</span>`);
                  if (start) {
                    rightLines.push(`<span>${start}</span>`);
                  }
                } else if (expiry) {
                  rightLines.push(`<span class="alert-badge-state">${endsLabel}</span>`);
                  rightLines.push(`<span>${expiry}</span>`);
                }
                const rightInfoHtml = rightLines.length
                  ? `<span class="alert-badge-dates">${rightLines.join("")}</span>`
                  : "";
                return `
                  <button type="button" class="alert-badge alert-badge--${levelMeta.key}" data-alert-key="${key}" aria-controls="alert-detail-${key}" style="--alert-badge-color: ${levelMeta.color}; --alert-badge-bg: ${levelMeta.background}; --alert-badge-fg: ${levelMeta.textColor};" title="${name}: ${statusLabel}" aria-label="${name}: ${statusLabel}">
                    <ha-icon icon="${icon}"></ha-icon>
                    <span class="alert-badge-name">${name}</span>
                    <span class="alert-badge-level">${levelMeta.label}</span>
                    ${rightInfoHtml}
                  </button>
                `;
              }).join("")}
            </div>
          `;
        }

        if (alertCount > 0 && detailsHtml) {
          const detailsOpen = this._alertsExpanded ? " open" : "";
          alertsHtml += `
            <details class="alerts-details"${detailsOpen}>
              <summary class="alerts-details-summary">
                <span>${getTranslation(this._hass, 'alerts_details')}</span>
                <ha-icon class="alerts-details-chevron" icon="mdi:chevron-down"></ha-icon>
              </summary>
              <div class="alerts-details-content">${detailsHtml}</div>
            </details>
          `;
        }
        alertsHtml += `</div>`;
      }

      const formattedTimestamp = this._formatStationTimestamp(stationTimestamp?.state);
      const translatedMoonPhase = getTranslation(this._hass, moonPhase?.state || 'unknown');

      const sunriseTs = sunrise?.state ? new Date(sunrise.state).getTime() : null;
      const sunsetTs = sunset?.state ? new Date(sunset.state).getTime() : null;

      const sunriseInfo = this._getMoreInfoEntity(this._config.sunrise_entity);
      const sunsetInfo = this._getMoreInfoEntity(this._config.sunset_entity);
      const sunriseDetail = this._renderDetail(sunriseInfo, "mdi:weather-sunset-up", getTranslation(this._hass, 'sunrise', { value: this._formatTimestamp(sunrise?.state) }));
      const sunsetDetail = this._renderDetail(sunsetInfo, "mdi:weather-sunset-down", getTranslation(this._hass, 'sunset', { value: this._formatTimestamp(sunset?.state) }));

      let sunFirst = '';
      let sunSecond = '';
      if (sunriseTs !== null && sunsetTs !== null) {
        if (sunriseTs < sunsetTs) {
          sunFirst = sunriseDetail;
          sunSecond = sunsetDetail;
        } else {
          sunFirst = sunsetDetail;
          sunSecond = sunriseDetail;
        }
      } else {
        sunFirst = sunriseDetail;
        sunSecond = sunsetDetail;
      }

      const moonriseTs = moonrise?.state ? new Date(moonrise.state).getTime() : null;
      const moonsetTs = moonset?.state ? new Date(moonset.state).getTime() : null;
      const moonriseInfo = this._getMoreInfoEntity(this._config.moonrise_entity);
      const moonsetInfo = this._getMoreInfoEntity(this._config.moonset_entity);
      const moonriseDetail = this._renderDetail(moonriseInfo, "mdi:weather-moonset-up", getTranslation(this._hass, 'moonrise', { value: this._formatTimestamp(moonrise?.state) }));
      const moonsetDetail = this._renderDetail(moonsetInfo, "mdi:weather-moonset-down", getTranslation(this._hass, 'moonset', { value: this._formatTimestamp(moonset?.state) }));

      let moonFirst = '';
      let moonSecond = '';
      if (moonriseTs !== null && moonsetTs !== null) {
        if (moonriseTs < moonsetTs) {
          moonFirst = moonriseDetail;
          moonSecond = moonsetDetail;
        } else {
          moonFirst = moonsetDetail;
          moonSecond = moonriseDetail;
        }
      } else {
        moonFirst = moonsetDetail;
        moonSecond = moonriseDetail;
      }

      const precipitationValue = precipitation?.state ?? entity.attributes?.precipitation ?? "-";
      const precipitationIntensityValue =
        precipitationIntensity && precipitationIntensity.state
          ? ` (${this._formatNumber(precipitationIntensity.state)} mm/h)`
          : "";
      const precipitationDisplay =
        precipitationValue !== "-"
          ? `${this._formatNumber(precipitationValue)} mm${precipitationIntensityValue}`
          : "-";

      const maxTempInfo = this._getMoreInfoEntity(this._config.forecast_max_entity);
      const minTempInfo = this._getMoreInfoEntity(this._config.forecast_min_entity);
      const humidityInfo = this._getMoreInfoEntity(this._config.humidity_entity);
      const windInfo = this._getMoreInfoEntity(this._config.wind_speed_entity, this._config.wind_gust_speed_entity);
      const precipitationProbabilityInfo = this._getMoreInfoEntity(this._config.precipitation_probability_entity);
      const precipitationInfo = this._getMoreInfoEntity(this._config.precipitation_entity);
      const pressureInfo = this._getMoreInfoEntity(this._config.pressure_entity);
      const lightningInfo = this._getMoreInfoEntity(this._config.lightning_town_entity, this._config.lightning_region_entity);
      const uvIndexInfo = this._getMoreInfoEntity(this._config.uv_index_entity);
      const solarInfo = this._getMoreInfoEntity(this._config.solar_global_irradiance_entity);
      const etoHourlyInfo = this._getMoreInfoEntity(this._config.eto_hourly_entity);
      const etoDailyInfo = this._getMoreInfoEntity(this._config.eto_daily_entity);
      const sunInfo = this._getMoreInfoEntity(this._config.sun_entity);
      const moonInfo = this._getMoreInfoEntity(this._config.moon_phase_entity);

      let detailsHtml = `
        <div class="details">
          ${this._renderDetail(maxTempInfo, "mdi:thermometer-high", getTranslation(this._hass, 'max_temp', { value: this._formatNumber(forecastMax?.state ?? "-") }))}
          ${this._renderDetail(minTempInfo, "mdi:thermometer-low", getTranslation(this._hass, 'min_temp', { value: this._formatNumber(forecastMin?.state ?? "-") }))}
          ${this._renderDetail(humidityInfo, "mdi:water-percent", getTranslation(this._hass, 'humidity', { value: this._formatNumber(humidity, 0) }))}
          ${this._renderDetail(windInfo, "mdi:weather-windy", windDisplay)}
          ${this._renderDetail(precipitationProbabilityInfo, "mdi:weather-pouring", getTranslation(this._hass, 'precipitation_probability', { value: this._formatNumber(precipitationProbability?.state ?? entity.attributes?.precipitation_probability ?? "-", 0) }))}
          ${this._renderDetail(precipitationInfo, "mdi:weather-rainy", getTranslation(this._hass, 'precipitation', { value: precipitationDisplay }))}
          ${this._renderDetail(pressureInfo, "mdi:gauge", getTranslation(this._hass, 'pressure', { value: this._formatNumber(pressure, 0) }))}
          ${this._renderDetail(lightningInfo, "mdi:flash", `${lightningTown?.state ?? "-"} / ${lightningRegion?.state ?? "-"}`)}
          ${this._renderDetail(uvIndexInfo, "mdi:weather-sunny-alert", getTranslation(this._hass, 'uv_index', { value: `UV ${this._formatNumber(uvIndex)}` }))}
          ${this._renderDetail(solarInfo, "mdi:sun-wireless-outline", getTranslation(this._hass, 'solar_global_irradiance', { value: this._formatNumber(solarGlobalIrradiance, 0) }))}
      `;

      if (this._config.option_show_eto) {
        detailsHtml += `
          ${this._renderDetail(etoHourlyInfo, "mdi:water-outline", getTranslation(this._hass, 'eto_hourly', { value: this._formatNumber(etoHourly) }))}
          ${this._renderDetail(etoDailyInfo, "mdi:water-outline", getTranslation(this._hass, 'eto_daily', { value: this._formatNumber(etoDaily) }))}
        `;
      }

      if (this._config.option_show_sun_info) {
        detailsHtml += `
          ${this._renderDetail(sunInfo, "mdi:weather-sunny", sunState)}
          ${this._renderDetail(sunInfo, "mdi:sun-angle-outline", getTranslation(this._hass, 'azimuth', { value: this._formatNumber(sunAzimuth, 0) }))}
        `;
      }

      if (this._config.option_show_moon_info) {
        detailsHtml += `
          ${this._renderDetail(moonInfo, this._getMoonIcon(moonPhase?.state), getTranslation(this._hass, 'moon_phase', { value: translatedMoonPhase }))}
          ${this._renderDetail(moonInfo, "mdi:weather-night", getTranslation(this._hass, 'illuminated_percentage', { value: this._formatNumber(moonPhase?.attributes?.illuminated_percentage ?? "-", 0) }))}
        `;
      }

      if (this._config.option_show_sun_times) {
        detailsHtml += sunFirst + sunSecond;
      }

      if (this._config.option_show_moon_times) {
        detailsHtml += moonFirst + moonSecond;
      }

      detailsHtml += `</div>`;

      const temperatureInfo = this._getMoreInfoEntity(this._config.temperature_entity);
      const feelsLikeInfo = this._getMoreInfoEntity(this._config.feels_like_entity);
      const sliderFocus = this._captureSliderFocus();

      this._content.innerHTML = `
          <style>
            .header { font-size: 1.8em; font-weight: normal; margin: 8px 20px 0; font-family: sans-serif; }
            .town-name { font-size: 1.2em; color: var(--secondary-text-color); margin: 0 20px 0; font-family: sans-serif; }
            .station-timestamp { font-size: 0.8em; color: var(--secondary-text-color); margin: 0 20px 8px; font-family: sans-serif; }
            .current { display: flex; justify-content: space-between; align-items: center; padding: 0 16px 2px; }
            .current-left { display: flex; align-items: center; gap: 8px; }
            .current-left img { width: 100px; height: 100px; }
            .current-condition { font-size: 1.6em; font-weight: normal; font-family: sans-serif; }
            .current-right { text-align: right; }
            .current-temp { font-size: 2.5em; font-weight: normal; font-family: sans-serif; }
            .current-feels { font-size: 0.9em; color: var(--secondary-text-color); margin-top: -10px; font-family: sans-serif; }
            .details { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 2px 12px; padding: 6px 20px 10px; font-size: 1.0em; font-family: sans-serif; }
            .detail { display: flex; align-items: center; gap: 4px; }
            .detail ha-icon { color: var(--secondary-text-color); }
            .more-info-action { cursor: pointer; border-radius: 6px; user-select: none; transition: background 0.15s ease; }
            .detail.more-info-action { padding: 2px 4px; margin: -2px -4px; }
            .current-temp.more-info-action, .current-feels.more-info-action { padding: 0 6px; margin-left: -6px; margin-right: -6px; }
            .more-info-action:hover, .more-info-action:focus-visible { background: var(--secondary-background-color, rgba(127, 127, 127, 0.15)); }
            .more-info-action:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
            .forecast-toggle { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 20px; }
            .forecast-now-btn { margin-left: auto; display: inline-flex; align-items: center; gap: 5px; padding: 3px 10px; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--primary-color, #03a9f4) 45%, transparent); background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent); color: var(--primary-text-color); font: 600 0.72em/1.1 sans-serif; cursor: pointer; }
            .forecast-now-btn:hover { border-color: var(--primary-color, #03a9f4); background: color-mix(in srgb, var(--primary-color, #03a9f4) 18%, transparent); }
            .forecast-now-btn ha-icon { --mdc-icon-size: 15px; width: 15px; height: 15px; color: var(--primary-color, #03a9f4); }
            .forecast-now-btn[hidden] { display: none; }
            .astronomy-section { padding: 8px 20px; container-type: inline-size; }
            .astronomy-toggles { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; }
            .astronomy-toggle { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3)); background: var(--secondary-background-color, rgba(127, 127, 127, 0.08)); color: var(--primary-text-color); font: 600 0.8em/1.1 sans-serif; cursor: pointer; transition: border-color 0.2s ease, background-color 0.2s ease; }
            .astronomy-toggle ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; }
            .astronomy-toggles--night .astronomy-toggle { background: linear-gradient(140deg, #0b4a63 0%, #073a52 55%, #04212f 100%); color: #e8f4ff; border-color: rgba(140, 200, 230, 0.3); }
            .astronomy-toggles--day .astronomy-toggle { background: linear-gradient(140deg, #c3e9f9 0%, #e6f5fd 60%, #f4e4ca 100%); color: #12303f; border-color: rgba(90, 130, 150, 0.4); }
            .astronomy-toggle .chevron { color: inherit; opacity: 0.65; transition: transform 0.2s ease; }
            .astronomy-toggle[aria-expanded="true"] { border-color: currentColor; }
            .astronomy-toggle[aria-expanded="true"] .chevron { transform: rotate(180deg); }
            .astronomy-toggle:hover { border-color: currentColor; }
            .astronomy-toggle:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
            .astronomy-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: 12px; }
            .astronomy-grid--single { grid-template-columns: minmax(0, 620px); justify-content: center; }
            .astronomy-card[hidden] { display: none; }
            @container (max-width: 560px) {
              .astronomy-grid, .astronomy-grid--single { grid-template-columns: minmax(0, 1fr); }
            }
            .astronomy-card { --astronomy-horizon: 65%; container-type: inline-size; position: relative; overflow: hidden; border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25)); border-radius: 10px; padding: 10px 12px; background: var(--secondary-background-color, rgba(127, 127, 127, 0.08)); }
            .astronomy-card--day { color: #12303f; border-color: rgba(120, 170, 200, 0.45); background: linear-gradient(to bottom, #c3e9f9 0%, #e6f5fd calc(var(--astronomy-horizon) - 12%), #ffe0a8 var(--astronomy-horizon), #f4e4ca 100%); }
            .astronomy-card--day .astronomy-title { color: #12303f; }
            .astronomy-card--day .astronomy-state { color: rgba(18, 48, 63, 0.65); }
            .astronomy-card--day .astronomy-event span,
            .astronomy-card--day .astronomy-event small { color: rgba(18, 48, 63, 0.65); }
            .astronomy-card--day .astronomy-event strong { color: #12303f; }
            .astronomy-card--day .astronomy-title .astronomy-moon-icon { color: #4f6b7d; filter: drop-shadow(0 0 6px rgba(79, 107, 125, 0.35)); }
            .astronomy-card--day .astronomy-arc { --secondary-text-color: #5b7a8c; }
            .astronomy-card--day .astronomy-stat { background: rgba(255, 255, 255, 0.55); border-color: rgba(90, 130, 150, 0.25); }
            .astronomy-card--day .astronomy-stat-head { color: rgba(18, 48, 63, 0.65); }
            .astronomy-card--day .astronomy-stat-value { color: #12303f; }
            .astronomy-card--night { color: #e8f4ff; border-color: rgba(140, 200, 230, 0.28); background: linear-gradient(to bottom, #0b4a63 0%, #073a52 calc(var(--astronomy-horizon) - 10%), #05283b var(--astronomy-horizon), #04202e calc(var(--astronomy-horizon) + 10%), #021722 100%); }
            .astronomy-card--night::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: var(--astronomy-horizon); z-index: 0; pointer-events: none; opacity: 0.9; background-image: radial-gradient(1.5px 1.5px at 18px 22px, rgba(255,255,255,0.95) 50%, transparent 51%), radial-gradient(1px 1px at 62px 10px, rgba(255,255,255,0.75) 50%, transparent 51%), radial-gradient(1.5px 1.5px at 112px 40px, rgba(255,255,255,0.85) 50%, transparent 51%), radial-gradient(1px 1px at 148px 18px, rgba(255,255,255,0.65) 50%, transparent 51%), radial-gradient(1px 1px at 34px 62px, rgba(255,255,255,0.7) 50%, transparent 51%), radial-gradient(1.5px 1.5px at 86px 78px, rgba(255,255,255,0.8) 50%, transparent 51%), radial-gradient(1px 1px at 132px 66px, rgba(255,255,255,0.6) 50%, transparent 51%), radial-gradient(1px 1px at 6px 44px, rgba(255,255,255,0.55) 50%, transparent 51%); background-size: 170px 100px; }
            .astronomy-card > * { position: relative; z-index: 1; }
            .astronomy-title { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-weight: 600; font-family: sans-serif; margin-bottom: 6px; }
            .astronomy-title-main { display: flex; align-items: center; gap: 6px; }
            .astronomy-title ha-icon, .astronomy-moon-icon { --mdc-icon-size: 26px; width: 26px; height: 26px; color: var(--secondary-text-color); filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.25)); }
            .astronomy-card--day .astronomy-title ha-icon:not(.astronomy-moon-icon) { color: var(--warning-color, #ef6c00); filter: drop-shadow(0 0 8px rgba(255, 152, 0, 0.45)); }
            .astronomy-card--night .astronomy-title ha-icon { color: #d7efff; filter: drop-shadow(0 0 8px rgba(190, 230, 255, 0.45)); }
            .astronomy-card--night .astronomy-title .astronomy-moon-icon { color: #d7e6f2; filter: drop-shadow(0 0 8px rgba(190, 230, 255, 0.4)); }
            .astronomy-state { font-size: 0.78em; font-weight: 500; color: var(--secondary-text-color); text-align: right; }
            .astronomy-card--night .astronomy-state { color: rgba(232, 244, 255, 0.75); }
            .astronomy-times { display: flex; justify-content: space-between; gap: 8px; font-size: 0.85em; font-family: sans-serif; }
            .astronomy-event { display: flex; flex-direction: column; gap: 1px; }
            .astronomy-event--end { text-align: right; }
            .astronomy-event span { color: var(--secondary-text-color); }
            .astronomy-card--night .astronomy-event span, .astronomy-card--night .astronomy-event small { color: rgba(232, 244, 255, 0.72); }
            .astronomy-event strong { font-size: 1.05em; font-weight: 600; font-variant-numeric: tabular-nums; }
            .astronomy-event small { color: var(--secondary-text-color); font-size: 0.9em; }
            .astronomy-arc { display: block; width: 100%; height: auto; aspect-ratio: 320 / 92; margin: 2px 0; overflow: visible; }
            .astronomy-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; font-family: sans-serif; }
            .astronomy-stats + .astronomy-stats { margin-top: 6px; }
            @container (min-width: 400px) {
              .astronomy-stats { grid-template-columns: repeat(4, minmax(0, 1fr)); }
              .astronomy-stats--sun { grid-template-columns: repeat(3, minmax(0, 1fr)); }
            }
            .astronomy-stat { position: relative; min-width: 0; padding: 6px 8px 9px; border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25)); border-radius: 8px; background: var(--secondary-background-color, rgba(127, 127, 127, 0.08)); }
            .astronomy-card--night .astronomy-stat { background: rgba(2, 13, 20, 0.22); border-color: rgba(140, 200, 230, 0.18); }
            .astronomy-stat-head { display: flex; align-items: flex-start; gap: 4px; min-width: 0; min-height: 2.2em; font-size: 0.66em; line-height: 1.15; color: var(--secondary-text-color); }
            .astronomy-stat-head ha-icon { --mdc-icon-size: 14px; width: 14px; height: 14px; flex: 0 0 auto; margin-top: 1px; }
            .astronomy-stat-head span { white-space: normal; }
            .astronomy-card--night .astronomy-stat-head { color: rgba(232, 244, 255, 0.64); }
            .astronomy-stat-value { margin-top: 2px; font-size: 0.9em; font-weight: 500; line-height: 1.15; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }
            .astronomy-card--night .astronomy-stat-value { color: #f5fbff; }
            .astronomy-stat-bar { position: absolute; left: 8px; right: 8px; bottom: 0; height: 3px; border-radius: 3px 3px 0 0; background: var(--stat-accent, var(--primary-color)); opacity: 0.9; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08); }
            .astronomy-unavailable { color: var(--secondary-text-color); padding: 8px; font-family: sans-serif; }
            .astronomy-hero-shell { container-type: inline-size; margin-bottom: 12px; }
            .astronomy-hero { --globe-size: clamp(140px, 42cqw, 210px); display: grid; grid-template-columns: var(--globe-size) minmax(0, 1fr); grid-template-areas: "globe head" "body body"; gap: 10px 14px; align-items: center; margin-bottom: 0; padding: 12px 14px; border: 1px solid rgba(140, 200, 230, 0.28); border-radius: 12px; color: #e8f4ff; background: linear-gradient(140deg, #0b4a63 0%, #073a52 55%, #04212f 100%); font-family: sans-serif; overflow: hidden; }
            @container (min-width: 560px) {
              .astronomy-hero { grid-template-areas: "globe head" "globe body"; align-items: start; }
            }
            @container (max-width: 440px) {
              .astronomy-hero-head { padding-left: 12%; }
              .astronomy-hero-bands { font-size: 0.68em; }
            }
            @container (max-width: 320px) {
              .astronomy-hero-clock { font-size: 1.85rem; }
              .astronomy-hero-head { padding-left: 4%; }
            }
            .astronomy-hero--day { color: #12303f; border-color: rgba(120, 180, 210, 0.5); background: radial-gradient(90% 120% at 12% 8%, rgba(255, 214, 140, 0.55), transparent 55%), linear-gradient(150deg, #bfe8f8 0%, #dff4fc 55%, #f6e7cc 100%); }
            .astronomy-hero--day .astronomy-hero-clock { color: #0f2b3a; }
            .astronomy-hero--day .astronomy-phase { color: rgba(18, 48, 63, 0.7); }
            .astronomy-hero--day .astronomy-hero-k { color: rgba(18, 48, 63, 0.6); }
            .astronomy-hero--day .astronomy-hero-v { color: #12303f; }
            .astronomy-hero--day .astronomy-hero-bands { color: rgba(18, 48, 63, 0.7); }
            .astronomy-hero--day .astronomy-band strong { color: #12303f; }
            .astronomy-hero--day .astronomy-band-range { color: #12303f; text-decoration-color: rgba(18, 48, 63, 0.3); }
            .astronomy-hero--day .astronomy-band-range:hover { text-decoration-color: rgba(18, 48, 63, 0.8); }
            .astronomy-hero--day .astronomy-globe-hint { color: rgba(18, 48, 63, 0.6); }
            .astronomy-hero--day .astronomy-slider-marks { color: rgba(18, 48, 63, 0.65); }
            .astronomy-hero--day .astronomy-slider-mark { background: rgba(18, 48, 63, 0.45); }
            .astronomy-hero--day .astronomy-now-btn { color: #12303f; border-color: rgba(18, 48, 63, 0.35); background: rgba(255, 255, 255, 0.4); }
            .astronomy-hero--day .astronomy-now-btn:hover { background: rgba(255, 255, 255, 0.65); }
            .astronomy-globe-stack { grid-area: globe; align-self: center; position: relative; width: var(--globe-size); max-width: 210px; margin: 0 auto; }
            .astronomy-globe-wrap { position: relative; width: 100%; cursor: grab; touch-action: none; }
            .astronomy-globe-wrap::before { content: ""; position: absolute; inset: 6%; border-radius: 50%; background: radial-gradient(circle, rgba(92, 186, 235, 0.28), transparent 66%); filter: blur(10px); pointer-events: none; }
            .astronomy-globe-wrap.is-dragging { cursor: grabbing; }
            .astronomy-globe-center { position: absolute; top: 6px; right: 6px; z-index: 2; display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; padding: 0; border-radius: 50%; border: 1px solid rgba(232, 244, 255, 0.35); background: rgba(4, 20, 30, 0.55); color: #e8f4ff; cursor: pointer; backdrop-filter: blur(2px); }
            .astronomy-globe-center ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; }
            .astronomy-globe-center:hover { background: rgba(4, 20, 30, 0.8); }
            .astronomy-globe-center:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
            .astronomy-globe-center[hidden] { display: none; }
            .astronomy-globe { position: relative; display: block; width: 100%; height: auto; filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.32)); }
            .astronomy-globe-hint { margin-top: 4px; text-align: center; font-size: 0.68em; line-height: 1.35; color: rgba(232, 244, 255, 0.6); }
            .astronomy-hero-body { grid-area: body; align-self: stretch; display: flex; flex-direction: column; gap: 9px; }
            .astronomy-hero-head { grid-area: head; align-self: start; display: flex; flex-direction: column; align-items: center; min-width: 0; gap: 6px; padding-top: calc(var(--globe-size) * 0.07); padding-left: 20%; box-sizing: border-box; text-align: center; }
            .astronomy-hero-phase-row { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 10px; }
            .astronomy-hero-clock { font-size: clamp(2.2rem, 6.2vw, 3.4rem); font-weight: 300; line-height: 1; letter-spacing: -0.02em; color: #f5fbff; font-variant-numeric: tabular-nums; }
            .astronomy-now-btn { margin-left: 0; padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(232, 244, 255, 0.35); background: rgba(255, 255, 255, 0.08); color: #e8f4ff; font: 600 0.72em/1.1 sans-serif; cursor: pointer; }
            .astronomy-now-btn:hover { background: rgba(255, 255, 255, 0.16); }
            .astronomy-now-btn[hidden] { display: none; }
            .astronomy-phase { display: inline-flex; align-items: center; gap: 6px; font-size: 0.9em; font-weight: 500; color: rgba(232, 244, 255, 0.75); }
            .astronomy-phase i { width: 8px; height: 8px; border-radius: 50%; background: #ffd166; flex: 0 0 auto; }
            .astronomy-phase.is-golden i { background: #f8b03f; }
            .astronomy-phase.is-blue i { background: #5b82dd; }
            .astronomy-phase.is-twilight i { background: #8a78d8; }
            .astronomy-phase.is-night i { background: #68c2e3; }
            .astronomy-hero-vals { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; align-items: start; }
            .astronomy-hero-k { font-size: 0.62em; letter-spacing: 0.06em; text-transform: uppercase; color: rgba(232, 244, 255, 0.62); line-height: 1.15; overflow-wrap: anywhere; }
            .astronomy-hero-v { font-size: 0.98em; font-weight: 500; color: #f5fbff; font-variant-numeric: tabular-nums; }
            .astronomy-slider { position: relative; height: 22px; margin-top: 2px; }
            .astronomy-slider-track { position: absolute; left: 0; right: 0; top: 8px; height: 6px; border-radius: 3px; box-shadow: inset 0 0 0 1px rgba(127, 127, 127, 0.16); }
            .astronomy-slider:focus-within .astronomy-slider-track { outline: 2px solid rgba(255, 224, 138, 0.7); outline-offset: 3px; }
            .astronomy-slider-mark { position: absolute; top: 16px; width: 1px; height: 4px; background: #cfe9f8; opacity: 0.55; }
            .astronomy-slider-now { position: absolute; top: 5px; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: #fff; border: 3px solid rgba(255, 224, 138, 0.95); box-sizing: border-box; box-shadow: 0 0 10px rgba(255, 209, 102, 0.75); pointer-events: none; }
            .astronomy-slider-input { position: absolute; left: 0; right: 0; top: -4px; width: 100%; height: 24px; margin: 0; padding: 0; opacity: 0; cursor: pointer; -webkit-appearance: none; appearance: none; background: transparent; z-index: 2; }
            .astronomy-slider-input:disabled { cursor: default; }
            .astronomy-slider-input::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; }
            .astronomy-slider-input::-moz-range-thumb { width: 24px; height: 24px; border: 0; background: transparent; }
            .astronomy-slider-marks { position: relative; height: 13px; font-size: 0.64em; color: rgba(232, 244, 255, 0.62); font-variant-numeric: tabular-nums; }
            .astronomy-slider-marks span { position: absolute; transform: translateX(-50%); white-space: nowrap; }
            .astronomy-hero-bands { display: flex; flex-direction: column; align-items: center; gap: 2px; margin-top: 2px; font-size: 0.72em; color: rgba(232, 244, 255, 0.68); }
            .astronomy-band { position: relative; display: flex; align-items: flex-start; flex-wrap: wrap; gap: 2px 8px; padding-left: 13px; white-space: normal; }
            .astronomy-band-ranges { display: inline-flex; flex-wrap: wrap; gap: 2px 10px; }
            .astronomy-band-range { border: 0; padding: 0; background: none; color: #e8f4ff; font: inherit; font-weight: 500; font-variant-numeric: tabular-nums; white-space: nowrap; text-decoration: underline; text-decoration-color: rgba(232, 244, 255, 0.28); text-underline-offset: 2px; cursor: pointer; }
            .astronomy-band-range:hover { text-decoration-color: rgba(255, 224, 138, 0.9); }
            .astronomy-band-range:focus-visible { outline: 2px solid rgba(255, 224, 138, 0.75); outline-offset: 2px; border-radius: 4px; }
            .astronomy-band::before { content: ""; position: absolute; left: 0; top: 0.42em; width: 7px; height: 7px; border-radius: 50%; }
            .astronomy-band--golden::before { background: #f2a33c; }
            .astronomy-band--blue::before { background: #2f6f9f; }
            .toggle-btn { padding: 4px 8px; border: 1px solid var(--divider-color); background: none; cursor: pointer; border-radius: 4px; font-family: sans-serif; }
            .toggle-btn.active { background-color: var(--primary-color); color: white; }
            .forecast-section { padding: 8px 20px; opacity: 1; transition: opacity ${this._fadeDuration}s ease-in-out; }
            .forecast-title { font-size: 1.1em; font-weight: 500; margin-bottom: 4px; font-family: sans-serif; }
            .chart-block { --mc-chart-max: var(--warning-color, #ef6c00); --mc-chart-min: var(--info-color, #1e88e5); --mc-chart-temp: var(--warning-color, #ef6c00); --mc-chart-rain: var(--primary-color, #2196f3); margin: 4px 0 6px; }
            .chart-header { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin-bottom: 4px; font-family: sans-serif; }
            .chart-title { font-size: 0.95em; font-weight: 500; }
            .chart-legend { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 8px; color: var(--secondary-text-color); font-size: 0.74em; }
            .chart-legend-item { display: flex; align-items: center; gap: 4px; white-space: nowrap; }
            .chart-legend-group { gap: 3px; }
            .chart-legend-subactions { display: inline-flex; align-items: center; gap: 2px; }
            .chart-legend-subactions::before { content: "("; }
            .chart-legend-subactions::after { content: ")"; }
            .chart-legend-subactions .chart-legend-action { padding: 0 2px; }
            .chart-legend-separator { color: var(--secondary-text-color); opacity: 0.65; }
            .chart-legend-action { padding: 1px 4px; border: 0; border-radius: 4px; background: none; color: inherit; font: inherit; cursor: pointer; }
            .chart-legend-action:hover { color: var(--primary-text-color); background: var(--secondary-background-color, rgba(127, 127, 127, 0.12)); }
            .chart-legend-action:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
            .chart-legend-line { display: inline-block; width: 14px; height: 3px; border-radius: 2px; }
            .chart-legend-max, .chart-legend-temp { background: var(--mc-chart-max); }
            .chart-legend-min { background: var(--mc-chart-min); }
            .chart-legend-bar { display: inline-block; width: 8px; height: 10px; border-radius: 1px; background: var(--mc-chart-rain); opacity: 0.5; }
            .chart-body { position: relative; }
            .chart-viewport { overflow: hidden; max-width: 100%; cursor: grab; touch-action: pan-y; user-select: none; }
            .chart-viewport.dragging { cursor: grabbing; }
            .chart-track { transition: transform 0.3s cubic-bezier(0.25, 0.1, 0.25, 1); will-change: transform; }
            .forecast-chart { display: block; overflow: visible; }
            .chart-grid-line { stroke: var(--divider-color, rgba(127, 127, 127, 0.2)); stroke-width: 1; }
            .chart-x-label { fill: var(--secondary-text-color, #727272); font-size: 10px; font-family: sans-serif; }
            .chart-x-label-day { font-size: 8px; }
            .chart-temp-line { fill: none; stroke: var(--mc-chart-max); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
            .chart-temp-low-line { fill: none; stroke: var(--mc-chart-min); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
            .chart-temp-band { fill: var(--mc-chart-max); opacity: 0.12; }
            .chart-value, .chart-rain-value { transform-box: fill-box; transform-origin: center; transition: transform 0.2s ease; }
            .chart-value--peak { transform: scale(1.25); }
            .chart-rain-value--peak { transform: scale(1.15); }
            .chart-value-circle { fill: var(--ha-card-background, var(--card-background-color, #fff)); stroke: var(--mc-chart-max); stroke-width: 1.5; }
            .chart-value-label { fill: var(--mc-chart-max); font-size: 9px; font-weight: 600; font-family: sans-serif; }
            .chart-value-min .chart-value-circle { stroke: var(--mc-chart-min); }
            .chart-value-min .chart-value-label { fill: var(--mc-chart-min); }
            .chart-rain-bar { fill: var(--mc-chart-rain); opacity: 0.28; }
            .chart-rain-value-bg { fill: var(--ha-card-background, var(--card-background-color, #fff)); stroke: var(--mc-chart-rain); stroke-width: 1; }
            .chart-rain-value-label { fill: var(--mc-chart-rain); font-size: 8.5px; font-weight: 600; font-family: sans-serif; }
            .chart-y-axis { position: absolute; left: 0; top: 0; width: 36px; pointer-events: none; font-family: sans-serif; }
            .chart-y-axis span { position: absolute; left: 0; transform: translateY(-50%); padding: 0 2px; border-radius: 2px; background: var(--ha-card-background, var(--card-background-color, transparent)); color: var(--secondary-text-color, #727272); font-size: 10px; line-height: 1; }
            .forecast-slider { position: relative; }
            .slider-container { overflow: hidden; cursor: grab; user-select: none; max-width: 100%; touch-action: pan-y; }
            .slider-container.dragging { cursor: grabbing; }
            .slider-track { display: flex; transition: transform 0.3s cubic-bezier(0.25, 0.1, 0.25, 1); will-change: transform; }
            .forecast-item { display: flex; flex-direction: column; align-items: center; padding: 2px; width: 100px; min-width: 100px; flex: 0 0 100px; margin-right: 8px; box-sizing: border-box; }
            .forecast-icon { width: 48px; height: 48px; -webkit-user-drag: none; user-select: none; }
            .forecast-day, .forecast-hour { font-weight: 500; font-family: sans-serif; }
            .forecast-temp { font-size: 0.9em; font-family: sans-serif; }
            .forecast-humidity { font-size: 0.9em; display: flex; align-items: center; gap: 2px; font-family: sans-serif; }
            .forecast-precip, .forecast-wind { font-size: 0.9em; display: flex; align-items: center; gap: 2px; font-family: sans-serif; }
            .forecast-precip ha-icon, .forecast-wind ha-icon, .forecast-humidity ha-icon { font-size: 0.8em; }
            .slider-bar { position: relative; height: 8px; background: var(--slider-track-color, #e0e0e0); border-radius: 4px; margin: 8px 0; cursor: pointer; }
            .slider-bar:focus { outline: 2px solid var(--primary-color); outline-offset: 4px; }
            .slider-bg { position: absolute; top: 0; left: 0; height: 100%; width: var(--slider-value, 0%); background: var(--slider-color, var(--primary-color, #03a9f4)); border-radius: 4px; transition: width 0.3s cubic-bezier(0.25, 0.1, 0.25, 1); }
            .slider-bar.dragging .slider-bg { transition: none; }
            .alerts-section { padding: 8px 20px; }
            .alerts-title { font-size: 1.3em; font-weight: 700; margin-bottom: 4px; font-family: sans-serif; }
            .alerts-summary { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; font-size: 1.0em; font-family: sans-serif; }
            .alerts-badges { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
            .alert-badge { display: flex; align-items: center; gap: 8px; width: 100%; box-sizing: border-box; padding: 7px 10px; appearance: none; -webkit-appearance: none; border: 0; border-left: 4px solid var(--alert-badge-color, #546e7a); border-radius: 6px; background-color: var(--alert-badge-bg, #dfe6e9); color: var(--alert-badge-fg, #1f2a30); font-size: 0.9em; font-family: sans-serif; line-height: 1.35; text-align: left; white-space: normal; cursor: pointer; user-select: none; }
            .alert-badge:hover { filter: brightness(0.97); }
            .alert-badge--none { cursor: default; }
            .alert-badge--none:hover { filter: none; }
            .alert-badge:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
            .alert-badge ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; flex: 0 0 auto; color: var(--alert-badge-color, #ffffff); }
            .alert-badge-name { flex: 1 1 auto; min-width: 0; font-weight: 600; overflow-wrap: break-word; }
            .alert-badge-level { flex: 0 0 auto; font-weight: 600; }
            .alert-badge-state { align-self: flex-start; padding: 2px 8px; border: 2px solid var(--alert-badge-color); border-radius: 999px; color: var(--alert-badge-fg); font-size: 0.95em; font-weight: 600; letter-spacing: 0.03em; opacity: 1; text-transform: uppercase; }
            .alert-badge-dates { flex: 0 0 auto; display: flex; flex-direction: column; align-items: flex-start; gap: 1px; margin-left: 6px; font-size: 0.82em; font-weight: 400; line-height: 1.2; opacity: 1; white-space: nowrap; }
            .alert-badge-dates > span:not(.alert-badge-state) { padding-left: 8px; opacity: 0.72; }
            .alerts-details { margin-top: 8px; border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12)); padding-top: 4px; }
            .alerts-details-summary { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 5px 0; cursor: pointer; list-style: none; font-size: 1.15em; font-weight: 700; font-family: sans-serif; color: var(--primary-text-color); }
            .alerts-details-summary::-webkit-details-marker { display: none; }
            .alerts-details-chevron { transition: transform 0.2s ease; }
            .alerts-details[open] .alerts-details-chevron { transform: rotate(180deg); }
            .alerts-details-content { padding-top: 4px; }
            .alert-detail-item { margin-bottom: 10px; padding: 6px 8px; border-radius: 6px; outline: none; transition: background-color 0.2s ease, color 0.2s ease; }
            .alert-detail-item--highlighted, .alert-detail-item--colored { background-color: var(--alert-detail-bg, var(--secondary-background-color, rgba(127, 127, 127, 0.12))); color: var(--alert-detail-fg, var(--primary-text-color)); }
            .alert-detail-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 2px; }
            .alert-name { font-weight: bold; font-size: 1.0em; text-decoration: underline; font-family: sans-serif; }
            .alert-detail-level { flex: 0 0 auto; padding: 1px 8px; border: 2px solid var(--alert-detail-level-color); border-radius: 999px; background: var(--alert-detail-level-bg); color: var(--alert-detail-level-fg); font-size: 0.78em; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; white-space: nowrap; }
            .alert-attr { font-size: 0.9em; color: var(--secondary-text-color); font-family: sans-serif; }
            .alert-detail-item--highlighted .alert-attr, .alert-detail-item--colored .alert-attr { color: var(--alert-detail-fg, var(--secondary-text-color)); opacity: 0.82; }
            .alert-attr-name { font-weight: bold; }
            .alert-attr-value { }
            .attribution { text-align: center; font-size: 0.8em; color: var(--secondary-text-color); padding: 8px 20px; font-family: sans-serif; }
            :host(.narrow) .header { font-size: 1.45em; margin: 8px 12px 0; }
            :host(.narrow) .town-name, :host(.narrow) .station-timestamp { margin-left: 12px; margin-right: 12px; }
            :host(.narrow) .current { padding: 0 8px 2px; gap: 4px; }
            :host(.narrow) .current-left { gap: 4px; min-width: 0; }
            :host(.narrow) .current-left img { width: 64px; height: 64px; }
            :host(.narrow) .current-condition { font-size: 1.2em; }
            :host(.narrow) .current-temp { font-size: 1.9em; }
            :host(.narrow) .current-feels { font-size: 0.8em; margin-top: 0; }
            :host(.narrow) .details { padding: 6px 12px 8px; font-size: 0.9em; }
            :host(.narrow) .forecast-toggle, :host(.narrow) .alerts-section, :host(.narrow) .attribution { padding-left: 12px; padding-right: 12px; }
            :host(.narrow) .astronomy-section { padding: 8px 12px; }
            :host(.narrow) .forecast-section { padding: 8px 12px; }
          </style>

          <div class="header">Meteocat</div>
          <div class="town-name">${townName}</div>
          <div class="station-timestamp">${formattedTimestamp}</div>

          <div class="current">
            <div class="current-left">
              <img src="${iconFile}" alt="${condition}">
              <div class="current-condition">${condition}</div>
            </div>
            <div class="current-right">
              <div class="current-temp${temperatureInfo ? " more-info-action" : ""}"${this._getMoreInfoAttributes(temperatureInfo)}>${this._formatNumber(temperature)}°C</div>
              <div class="current-feels${feelsLikeInfo ? " more-info-action" : ""}"${this._getMoreInfoAttributes(feelsLikeInfo)}>${getTranslation(this._hass, 'feels_like', { value: this._formatNumber(feelsLike?.state ?? "-") })}</div>
            </div>
          </div>

          ${detailsHtml}

          ${forecastHtml}

          ${alertsHtml}

          <div class="attribution">Powered by Meteocatpy & Solarmoonpy</div>
      `;

      const dailyBtn = this.shadowRoot.querySelector('#daily-btn');
      const hourlyBtn = this.shadowRoot.querySelector('#hourly-btn');
      const astronomyBtn = this.shadowRoot.querySelector('#astronomy-btn');
      const sliderTrack = this.shadowRoot.querySelector('.slider-track');
      const sliderBar = this.shadowRoot.querySelector('.slider-bar');
      const sliderContainer = this.shadowRoot.querySelector('.slider-container');
      const chartViewport = this.shadowRoot.querySelector('.chart-viewport');
      const card = this.shadowRoot.querySelector('ha-card');
      this._updateEffectsGeometry();

      if (dailyBtn) dailyBtn.addEventListener('click', () => this._toggleForecast('daily'));
      if (hourlyBtn) hourlyBtn.addEventListener('click', () => this._toggleForecast('hourly'));
      if (astronomyBtn) astronomyBtn.addEventListener('click', () => this._toggleForecast('astronomy'));

      const alertsDetails = this.shadowRoot.querySelector('.alerts-details');
      const alertsDetailsSummary = this.shadowRoot.querySelector('.alerts-details-summary');
      if (alertsDetails && alertsDetailsSummary) {
        alertsDetailsSummary.addEventListener('click', () => {
          if (alertsDetails.open) {
            this._selectedAlertKey = null;
            this.shadowRoot.querySelectorAll('.alert-detail-item--highlighted').forEach((item) => {
              item.classList.remove('alert-detail-item--highlighted');
            });
          }
        });
      }

      if (alertsDetails) {
        alertsDetails.addEventListener('toggle', () => {
          this._alertsExpanded = alertsDetails.open;
          const selected = this._selectedAlertKey
            ? this.shadowRoot.querySelector(`.alert-detail-item[data-alert-key="${this._selectedAlertKey}"]`)
            : null;

          if (alertsDetails.open) {
            if (selected) selected.classList.add('alert-detail-item--highlighted');
          } else {
            this._selectedAlertKey = null;
            this.shadowRoot.querySelectorAll('.alert-detail-item--highlighted').forEach((item) => {
              item.classList.remove('alert-detail-item--highlighted');
            });
          }
        });
      }

      this.shadowRoot.querySelectorAll('.alert-badge[data-alert-key]').forEach((badge) => {
        badge.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          this._openAlertDetails(badge.dataset.alertKey);
        });
      });

      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
      }
      this.resizeObserver = new ResizeObserver((entries) => {
        const cardWidth = entries[0].contentRect.width;
        this.classList.toggle("narrow", cardWidth < 464);
        this._updateEffectsGeometry();
        this.visibleItems = cardWidth >= 448 ? 4 : cardWidth >= 340 ? 3 : cardWidth >= 232 ? 2 : 1;
        const visibleWidth = `calc(100px * ${this.visibleItems} + ${8 * (this.visibleItems - 1)}px)`;
        if (sliderContainer) {
          sliderContainer.style.width = visibleWidth;
        }
        if (chartViewport) {
          chartViewport.style.width = visibleWidth;
        }
        this._setupSlider();
        this._updateAstronomyHorizon();
      });
      if (card) {
        this.resizeObserver.observe(card);
      }

      if (sliderTrack && sliderBar && sliderContainer) {
        this._setupSlider();
      }
      requestAnimationFrame(() => this._updateAstronomyHorizon());
      this._bindSunGlobe();
      this._setupAstronomyClock();
      this._restoreSliderFocus(sliderFocus);
      this._log("Update completed");
    }, this._updateDebounceDelay);
  }

  _setupSlider() {
    const sliderTrack = this.shadowRoot.querySelector('.slider-track');
    const sliderBar = this.shadowRoot.querySelector('.slider-bar');
    const sliderContainer = this.shadowRoot.querySelector('.slider-container');
    const chartTrack = this.shadowRoot.querySelector('.chart-track');
    const chartViewport = this.shadowRoot.querySelector('.chart-viewport');
    const nowButton = this.shadowRoot.querySelector('#forecast-now-btn');

    if (!sliderTrack || !sliderBar || !sliderContainer) return;

    const itemWidth = FORECAST_ITEM_WIDTH;
    const totalItems = this._currentForecast === 'daily' ? this._dailyForecasts.length : this._hourlyForecasts.length;
    const maxSlides = Math.max(0, totalItems - this.visibleItems);
    const maxTranslate = maxSlides * itemWidth;
    let activeDragSurface = null;

    const setTrackTranslate = (translateX, animate) => {
      const transition = animate ? 'transform 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none';
      sliderTrack.style.transition = transition;
      sliderTrack.style.transform = `translateX(${translateX}px)`;
      if (chartTrack) {
        chartTrack.style.transition = transition;
        chartTrack.style.transform = `translateX(${translateX}px)`;
      }
    };

    const updateSliderPosition = (percentage, animate = true) => {
      if (totalItems <= this.visibleItems) {
        this._sliderValue = 0;
        this._currentSlide = 0;
        setTrackTranslate(0, false);
        sliderBar.style.setProperty('--slider-value', `0%`);
        if (nowButton) nowButton.hidden = true;
        return;
      }
      this._sliderValue = Math.max(0, Math.min(100, percentage));
      const translateX = (this._sliderValue / 100) * maxTranslate;
      this._currentSlide = Math.round(translateX / itemWidth);
      setTrackTranslate(-translateX, animate);
      sliderBar.style.setProperty('--slider-value', `${this._sliderValue}%`);
      sliderBar.setAttribute('aria-valuemax', String(maxSlides));
      sliderBar.setAttribute('aria-valuenow', String(this._currentSlide));
      if (nowButton) nowButton.hidden = this._currentSlide <= 0;
      if (animate) {
        const onTransitionEnd = () => {
          sliderTrack.removeEventListener('transitionend', onTransitionEnd);
        };
        sliderTrack.addEventListener('transitionend', onTransitionEnd);
      }
    };

    if (nowButton) {
      nowButton.onclick = () => updateSliderPosition(0);
    }

    this.shadowRoot.querySelectorAll('.chart-legend-action').forEach((legendAction) => {
      legendAction.onclick = () => {
        const targetIndex = Number(legendAction.dataset.chartIndex);
        if (!Number.isInteger(targetIndex) || targetIndex < 0 || maxSlides <= 0) return;
        this._markSliderInteraction();
        const centerOffset = Math.floor((this.visibleItems - 1) / 2);
        const targetSlide = Math.max(0, Math.min(maxSlides, targetIndex - centerOffset));
        updateSliderPosition((targetSlide / maxSlides) * 100);
      };
    });

    // Eventos para el slider-bar
    const onBarPointerDown = (event) => {
      if (totalItems <= this.visibleItems) return;
      event.preventDefault();
      sliderBar.focus({ preventScroll: true });
      this._markSliderInteraction();
      this._isDragging = true;
      sliderBar.classList.add('dragging');
      sliderBar.setPointerCapture(event.pointerId);
    };

    const onBarPointerMove = (event) => {
      if (!this._isDragging) return;
      this._markSliderInteraction();
      const { left, width } = sliderBar.getBoundingClientRect();
      const x = Math.max(0, Math.min(width, event.clientX - left));
      const percentage = (x / width) * 100;
      updateSliderPosition(percentage, false);
    };

    const onBarPointerUp = (event) => {
      if (!this._isDragging) return;
      this._isDragging = false;
      sliderBar.classList.remove('dragging');
      this._markSliderInteraction();
      sliderBar.releasePointerCapture(event.pointerId);
      const newSlide = Math.round((this._sliderValue / 100) * maxSlides);
      const percentage = (newSlide / maxSlides) * 100;
      updateSliderPosition(percentage);
    };

    const onBarClick = (event) => {
      if (totalItems <= this.visibleItems) return;
      event.preventDefault();
      sliderBar.focus({ preventScroll: true });
      this._markSliderInteraction();
      const { left, width } = sliderBar.getBoundingClientRect();
      const x = Math.max(0, Math.min(width, event.clientX - left));
      const percentage = (x / width) * 100;
      const newSlide = Math.round((percentage / 100) * maxSlides);
      const adjustedPercentage = (newSlide / maxSlides) * 100;
      updateSliderPosition(adjustedPercentage);
    };

    const onBarKeyDown = (event) => {
      if (totalItems <= this.visibleItems) return;
      this._markSliderInteraction();
      let target = this._currentSlide;
      switch (event.key) {
        case 'ArrowLeft':
          target -= 1;
          break;
        case 'ArrowRight':
          target += 1;
          break;
        case 'Home':
          target = 0;
          break;
        case 'End':
          target = maxSlides;
          break;
        case 'PageUp':
          target -= Math.max(1, this.visibleItems);
          break;
        case 'PageDown':
          target += Math.max(1, this.visibleItems);
          break;
        default:
          return;
      }
      event.preventDefault();
      target = Math.max(0, Math.min(maxSlides, target));
      updateSliderPosition((target / maxSlides) * 100);
    };

    // Eventos para drag en container (carrusel)
    let containerStartX = 0;
    let containerStartTranslate = 0;
    const onContainerPointerDown = (event) => {
      if (totalItems <= this.visibleItems) return;
      event.preventDefault();
      sliderBar.focus({ preventScroll: true });
      this._markSliderInteraction();
      this._isDragging = true;
      activeDragSurface = event.currentTarget;
      activeDragSurface.classList.add('dragging');
      activeDragSurface.setPointerCapture(event.pointerId);
      containerStartX = event.clientX;
      const transform = window.getComputedStyle(sliderTrack).transform;
      containerStartTranslate = transform === 'none' ? 0 : parseFloat(transform.split(',')[4].trim());
    };

    const onContainerPointerMove = (event) => {
      if (!this._isDragging) return;
      this._markSliderInteraction();
      const delta = event.clientX - containerStartX;
      let newTranslate = containerStartTranslate + delta;
      newTranslate = Math.min(0, Math.max(-maxTranslate, newTranslate));
      setTrackTranslate(newTranslate, false);
      const percentage = (-newTranslate / maxTranslate) * 100;
      sliderBar.style.setProperty('--slider-value', `${percentage}%`);
      this._sliderValue = percentage;
    };

    const onContainerPointerUp = (event) => {
      if (!this._isDragging) return;
      this._isDragging = false;
      this._markSliderInteraction();
      if (activeDragSurface) {
        activeDragSurface.classList.remove('dragging');
        if (activeDragSurface.hasPointerCapture(event.pointerId)) {
          activeDragSurface.releasePointerCapture(event.pointerId);
        }
        activeDragSurface = null;
      }
      const currentTranslate = parseFloat(window.getComputedStyle(sliderTrack).transform.split(',')[4].trim());
      const newSlide = Math.round(-currentTranslate / itemWidth);
      const percentage = (newSlide / maxSlides) * 100;
      updateSliderPosition(percentage);
    };

    const onContainerPointerCancel = (event) => {
      if (!this._isDragging) return;
      this._isDragging = false;
      this._markSliderInteraction();
      if (activeDragSurface) {
        activeDragSurface.classList.remove('dragging');
        if (activeDragSurface.hasPointerCapture(event.pointerId)) {
          activeDragSurface.releasePointerCapture(event.pointerId);
        }
        activeDragSurface = null;
      }
      updateSliderPosition(this._sliderValue, false);
    };

    // Soporte legacy para touch en slider-bar
    const onBarTouchStart = (event) => {
      if ('PointerEvent' in window) return;
      if (totalItems <= this.visibleItems) return;
      event.preventDefault();
      this._isDragging = true;
      sliderBar.classList.add('dragging');
      this._legacySliderTouchCapture = event.touches[0].identifier;
    };

    const onBarTouchMove = (event) => {
      if ('PointerEvent' in window) return;
      if (!this._isDragging || this._legacySliderTouchCapture !== event.touches[0].identifier) return;
      event.preventDefault();
      const { left, width } = sliderBar.getBoundingClientRect();
      const x = Math.max(0, Math.min(width, event.touches[0].clientX - left));
      const percentage = (x / width) * 100;
      updateSliderPosition(percentage, false);
    };

    const onBarTouchEnd = () => {
      if ('PointerEvent' in window) return;
      if (!this._isDragging) return;
      this._isDragging = false;
      sliderBar.classList.remove('dragging');
      this._legacySliderTouchCapture = undefined;
      const newSlide = Math.round((this._sliderValue / 100) * maxSlides);
      const percentage = (newSlide / maxSlides) * 100;
      updateSliderPosition(percentage);
    };

    // Limpiar eventos anteriores si existen
    sliderBar.removeEventListener('pointerdown', this._onBarPointerDown);
    sliderBar.removeEventListener('pointermove', this._onBarPointerMove);
    sliderBar.removeEventListener('pointerup', this._onBarPointerUp);
    sliderBar.removeEventListener('click', this._onBarClick);
    sliderBar.removeEventListener('keydown', this._onBarKeyDown);
    sliderBar.removeEventListener('touchstart', this._onBarTouchStart);
    sliderBar.removeEventListener('touchmove', this._onBarTouchMove);
    sliderBar.removeEventListener('touchend', this._onBarTouchEnd);

    sliderContainer.removeEventListener('pointerdown', this._onContainerPointerDown);
    sliderContainer.removeEventListener('pointermove', this._onContainerPointerMove);
    sliderContainer.removeEventListener('pointerup', this._onContainerPointerUp);
    sliderContainer.removeEventListener('pointercancel', this._onContainerPointerCancel);
    if (chartViewport) {
      chartViewport.removeEventListener('pointerdown', this._onContainerPointerDown);
      chartViewport.removeEventListener('pointermove', this._onContainerPointerMove);
      chartViewport.removeEventListener('pointerup', this._onContainerPointerUp);
      chartViewport.removeEventListener('pointercancel', this._onContainerPointerCancel);
    }

    // Asignar nuevos eventos
    this._onBarPointerDown = onBarPointerDown;
    this._onBarPointerMove = onBarPointerMove;
    this._onBarPointerUp = onBarPointerUp;
    this._onBarClick = onBarClick;
    this._onBarKeyDown = onBarKeyDown;
    this._onBarTouchStart = onBarTouchStart;
    this._onBarTouchMove = onBarTouchMove;
    this._onBarTouchEnd = onBarTouchEnd;

    this._onContainerPointerDown = onContainerPointerDown;
    this._onContainerPointerMove = onContainerPointerMove;
    this._onContainerPointerUp = onContainerPointerUp;
    this._onContainerPointerCancel = onContainerPointerCancel;

    sliderBar.addEventListener('pointerdown', onBarPointerDown);
    sliderBar.addEventListener('pointermove', onBarPointerMove);
    sliderBar.addEventListener('pointerup', onBarPointerUp);
    sliderBar.addEventListener('click', onBarClick);
    sliderBar.addEventListener('keydown', onBarKeyDown);
    sliderBar.addEventListener('blur', () => this._flushPendingUpdate());
    sliderBar.addEventListener('touchstart', onBarTouchStart, { passive: false });
    sliderBar.addEventListener('touchmove', onBarTouchMove, { passive: false });
    sliderBar.addEventListener('touchend', onBarTouchEnd);

    sliderContainer.addEventListener('pointerdown', onContainerPointerDown);
    sliderContainer.addEventListener('pointermove', onContainerPointerMove);
    sliderContainer.addEventListener('pointerup', onContainerPointerUp);
    sliderContainer.addEventListener('pointercancel', onContainerPointerCancel);
    if (chartViewport) {
      chartViewport.addEventListener('pointerdown', onContainerPointerDown);
      chartViewport.addEventListener('pointermove', onContainerPointerMove);
      chartViewport.addEventListener('pointerup', onContainerPointerUp);
      chartViewport.addEventListener('pointercancel', onContainerPointerCancel);
    }

    // Inicializar posición
    updateSliderPosition(this._sliderValue, false);
  }

  _alternateIconBase(path) {
    if (typeof path !== "string" || !path) return null;
    if (path.endsWith("/icons/")) return path.slice(0, -"icons/".length);
    if (/\/meteocat-card\/$/.test(path)) return `${path}icons/`;
    return null;
  }

  _iconExists(url) {
    return new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve(true);
      image.onerror = () => resolve(false);
      image.src = url;
    });
  }

  _effectAssetsAvailable(effectBase) {
    if (!effectBase) return Promise.resolve(false);
    if (EFFECT_ASSET_CACHE.has(effectBase)) {
      return EFFECT_ASSET_CACHE.get(effectBase);
    }
    const promise = Promise.all(
      EFFECT_ASSET_FILES.map((file) => this._iconExists(`${effectBase}${file}`))
    ).then((results) => results.every(Boolean));
    EFFECT_ASSET_CACHE.set(effectBase, promise);
    return promise;
  }

  async _verifyIconPath(probeId) {
    const current = this.iconPath;
    let base = current;
    let changed = false;

    if (typeof current === "string" && current.includes("/meteocat-card/")) {
      const alternate = this._alternateIconBase(current);
      if (alternate) {
        const currentExists = await this._iconExists(`${current}s-unknown.svg`);
        if (!currentExists) {
          const alternateExists = await this._iconExists(
            `${alternate}s-unknown.svg`
          );
          if (alternateExists) {
            base = alternate;
            changed = true;
          }
        }
      }
    }

    if (this._iconPack !== "classic") {
      const photorealPath =
        typeof base === "string" ? `${base}photoreal/unknown.webp` : "";
      const photorealExists =
        Boolean(photorealPath) && (await this._iconExists(photorealPath));
      if (!photorealExists) {
        this._log(
          "Photoreal icon pack not found; falling back to classic icons"
        );
        this._config.icon_pack = "classic";
        this._iconPack = "classic";
        changed = true;
      }
    }

    if (this._iconProbeId !== probeId) return;
    if (base !== current) {
      this._log("Icon path fallback:", base);
      this.iconPath = base;
      this._config.iconPath = base;
      changed = true;
    }

    let effectAssetsReady = false;
    if (this._iconPack !== "classic") {
      const effectBase =
        typeof base === "string" ? `${base}photoreal/effects/` : "";
      effectAssetsReady = await this._effectAssetsAvailable(effectBase);
      if (this._iconProbeId !== probeId) return;
    }
    if (effectAssetsReady !== this._effectAssetsReady) {
      this._effectAssetsReady = effectAssetsReady;
      this._log("Photoreal effect assets available:", effectAssetsReady);
      changed = true;
    }

    if (changed && this._hass) {
      this._update();
    }
  }

  _getPhotorealIconName(raw, isDay) {
    const map = {
      clear_night: "clear-night",
      clear_day: "clear-day",
      clear: isDay ? "clear-day" : "clear-night",
      sunny: "clear-day",
      partlycloudy: isDay ? "partlycloudy-day" : "partlycloudy-night",
      partly_cloudy: isDay ? "partlycloudy-day" : "partlycloudy-night",
      cloudy: "cloudy",
      rainy: "rain",
      pouring: "pouring",
      lightning_rainy: "lightning-rain",
      lightning: "lightning",
      fog: "fog",
      hail: "hail",
      snowy: "snow",
      snowy_rainy: "sleet",
      windy: "wind",
      windy_variant: "wind",
      exceptional: "exceptional",
      dust: "dust",
      tropical_storm: "tropical-storm",
    };
    return map[raw] || "unknown";
  }

  _getWeatherEffectKind(rawCondition, isDay) {
    const raw = String(rawCondition || "unknown")
      .toLowerCase()
      .replace(/-/g, "_")
      .replace(/\s+/g, "_");
    switch (raw) {
      case "clear_night":
        return "night";
      case "sunny":
      case "clear":
      case "clear_day":
        return "sun";
      case "partlycloudy":
      case "partly_cloudy":
        return isDay ? "partly-day" : "partly-night";
      case "cloudy":
        return "cloudy";
      case "rainy":
      case "rain":
        return "rain";
      case "pouring":
        return "pouring";
      case "lightning":
        return "storm";
      case "lightning_rainy":
        return "storm-rain";
      case "hail":
        return "hail";
      case "snowy":
        return "snow";
      case "snowy_rainy":
        return "sleet";
      case "fog":
        return "fog";
      case "windy":
      case "windy_variant":
        return "wind";
      case "exceptional":
        return "exceptional";
      case "dust":
        return "dust";
      case "tropical_storm":
        return "tropical";
      default:
        return "none";
    }
  }

  _updateEffectsGeometry() {
    const layer = this._effectsLayer;
    const details = this.shadowRoot.querySelector(".details");
    if (!layer || !details) return;
    const layerRect = layer.getBoundingClientRect();
    const detailsRect = details.getBoundingClientRect();
    if (!layerRect.height) return;
    const zone = detailsRect.top - layerRect.top;
    if (zone > 0) {
      layer.style.setProperty("--mc-fx-cloud-zone", `${Math.round(zone)}px`);
    }
    this._positionClouds();
    this._positionStars();
  }

  _positionStars() {
    const layer = this._effectsLayer;
    if (!layer || layer.style.display === "none") return;
    const stars = Array.from(layer.querySelectorAll(".mc-fx-star"));
    if (!stars.length) return;
    const layerRect = layer.getBoundingClientRect();
    const W = layerRect.width;
    if (!W) return;
    const details = this.shadowRoot.querySelector(".details");
    const detailsRect = details?.getBoundingClientRect();
    const Z = detailsRect && detailsRect.top > layerRect.top
      ? detailsRect.top - layerRect.top
      : layerRect.height;
    if (Z <= 0) return;

    const starCount = stars.length;
    const usableW = Math.max(1, W - 8);
    const usableH = Math.max(1, Z - 8);
    const targetRatio = usableW / usableH;
    let cols = 1;
    let rows = starCount;
    let bestScore = Infinity;
    for (let candidateCols = 1; candidateCols <= starCount; candidateCols++) {
      const candidateRows = Math.ceil(starCount / candidateCols);
      const cellRatio =
        (usableW / candidateCols) / (usableH / candidateRows);
      const emptyCells = candidateCols * candidateRows - starCount;
      const score =
        Math.abs(Math.log(cellRatio / targetRatio)) +
        (emptyCells / starCount) * 0.25;
      if (score < bestScore) {
        bestScore = score;
        cols = candidateCols;
        rows = candidateRows;
      }
    }

    const cellW = usableW / cols;
    const cellH = usableH / rows;
    const rand = fxRandom(
      fxSeed(`stars|${starCount}|${Math.round(W)}|${Math.round(Z)}|grid`)
    );
    let index = 0;
    for (let row = 0; row < rows && index < starCount; row++) {
      const remaining = starCount - index;
      const rowCount = Math.min(cols, remaining);
      for (let slot = 0; slot < rowCount; slot++) {
        const el = stars[index++];
        const size = parseFloat(el.style.getPropertyValue("--s")) || 2;
        const radius = size / 2 + 2;
        const colCenter =
          rowCount === cols
            ? slot + 0.5
            : ((slot + 0.5) * cols) / rowCount;
        const jitterX = (rand() * 2 - 1) * 0.22;
        const jitterY = (rand() * 2 - 1) * 0.25;
        const x = 4 + (colCenter + jitterX) * cellW;
        const y = 4 + (row + 0.5 + jitterY) * cellH;
        const minX = 4 + radius;
        const maxX = Math.max(minX, W - 4 - radius);
        const minY = 4 + radius;
        const maxY = Math.max(minY, Z - 4 - radius);
        el.style.display = "";
        el.style.left = `${Math.round(Math.min(maxX, Math.max(minX, x)))}px`;
        el.style.top = `${Math.round(Math.min(maxY, Math.max(minY, y)))}px`;
      }
    }
  }

  _positionClouds() {
    const layer = this._effectsLayer;
    if (!layer || layer.style.display === "none") return;
    const clouds = Array.from(layer.querySelectorAll(".mc-fx-cloud"));
    if (!clouds.length) return;

    const layerRect = layer.getBoundingClientRect();
    const W = layerRect.width;
    if (!W) return;
    const details = this.shadowRoot.querySelector(".details");
    const detailsRect = details?.getBoundingClientRect();
    const Z = detailsRect && detailsRect.top > layerRect.top
      ? detailsRect.top - layerRect.top
      : layerRect.height;
    if (Z <= 0) return;

    const toLayerRect = (el, margin) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) return null;
      return {
        left: r.left - layerRect.left - margin,
        right: r.right - layerRect.left + margin,
        top: r.top - layerRect.top - margin,
        bottom: r.bottom - layerRect.top + margin,
      };
    };

    const iconEl =
      this.shadowRoot.querySelector(".current-left img") ||
      this.shadowRoot.querySelector(".current-left");
    const iconRawRect = iconEl ? iconEl.getBoundingClientRect() : null;
    const iconTop = iconRawRect ? iconRawRect.top - layerRect.top : Z;
    const conditionEl = this.shadowRoot.querySelector(".current-condition");
    const avoidRects = [];
    const iconRect = toLayerRect(iconEl, 4);
    if (iconRect) avoidRects.push(iconRect);
    const conditionRect = toLayerRect(conditionEl, 5);
    if (conditionRect) avoidRects.push(conditionRect);

    const placed = [];
    const place = (el, x, y, w, h, travel) => {
      el.style.left = `${Math.round(x)}px`;
      el.style.top = `${Math.round(y)}px`;
      el.style.setProperty("--travel", `${Math.round(travel)}px`);
      placed.push({
        cx: x + w / 2,
        cy: y + h / 2,
        left: x,
        right: x + w,
        top: y,
        bottom: y + h,
      });
    };

    const headerBackdropEl = clouds.find((el) => el.dataset.role === "header-backdrop") || null;
    const backdropEl = clouds.find((el) => el.dataset.role === "temp-backdrop") || null;
    const specialPlaced = new Set();

    let headerBox = null;
    for (const selector of [".header", ".town-name", ".station-timestamp"]) {
      const el = this.shadowRoot.querySelector(selector);
      if (!el) continue;
      let r;
      try {
        const range = document.createRange();
        range.selectNodeContents(el);
        r = range.getBoundingClientRect();
      } catch {
        r = null;
      }
      if (!r || (!r.width && !r.height)) {
        r = el.getBoundingClientRect();
      }
      if (!r.width && !r.height) continue;
      const left = r.left - layerRect.left;
      const top = r.top - layerRect.top;
      const right = r.right - layerRect.left;
      const bottom = r.bottom - layerRect.top;
      if (!headerBox) {
        headerBox = { left, top, right, bottom };
      } else {
        headerBox.left = Math.min(headerBox.left, left);
        headerBox.top = Math.min(headerBox.top, top);
        headerBox.right = Math.max(headerBox.right, right);
        headerBox.bottom = Math.max(headerBox.bottom, bottom);
      }
    }

    if (headerBackdropEl && headerBox) {
      const hx = headerBox.left;
      const hy = headerBox.top;
      const hw = headerBox.right - headerBox.left;
      const hh = headerBox.bottom - headerBox.top;
      const baseTravel = parseFloat(headerBackdropEl.dataset.travel) || 40;
      const coverPad = 2;
      const leftVisual = Math.min(2, Math.max(0, hx - coverPad));
      const neededW = Math.ceil((hx + hw + coverPad - leftVisual) / 0.88);
      const w = Math.min(W + 24, Math.max(hw + 100, 150, neededW));
      const insetX = Math.round(w * 0.06);
      const travel = Math.min(
        baseTravel,
        22,
        Math.max(0, hx - coverPad - leftVisual)
      );
      const x = leftVisual - insetX;
      const topLimit = Math.min(
        iconTop,
        conditionRect ? conditionRect.top : Z,
        Z
      );
      const maxBottom = Math.max(28, topLimit - 1);
      const maxH = Math.max(24, maxBottom);
      let h = Math.max(
        Math.round(w * 0.44),
        Math.ceil((hh + 20) / 0.86)
      );
      h = Math.min(h, maxH);
      h = Math.max(h, Math.min(Math.ceil(hh + 6), maxH));
      const maxY = Math.max(0, maxBottom - h);
      const y = Math.min(maxY, Math.max(0, hy + hh / 2 - h / 2));
      headerBackdropEl.style.setProperty("--w", `${Math.round(w)}px`);
      headerBackdropEl.style.setProperty("--h", `${Math.round(h)}px`);
      place(headerBackdropEl, x, y, w, h, travel);
      specialPlaced.add(headerBackdropEl);
    }

    const currentRightEl = this.shadowRoot.querySelector(".current-right");
    const rightRect = currentRightEl ? currentRightEl.getBoundingClientRect() : null;

    if (backdropEl && rightRect && rightRect.width > 0 && rightRect.height > 0) {
      const tx = rightRect.left - layerRect.left;
      const ty = rightRect.top - layerRect.top;
      const tw = rightRect.width;
      const th = rightRect.height;
      const baseTravel = parseFloat(backdropEl.dataset.travel) || 40;
      const pad = 2;
      const travel = Math.min(baseTravel, 24);
      const w = Math.ceil((tw + 2 * pad + 2 * travel) / 0.88) + 4;
      const h = Math.max(
        Math.round(w * 0.44),
        Math.ceil((th + 16) / 0.92)
      );
      const finalH = Math.max(40, Math.min(h, Z + Math.round(h * 0.06) - 2));
      const maxY = Math.max(0, Z - 2 - Math.round(finalH * 0.94));
      const y = Math.min(
        maxY,
        Math.max(0, ty + th / 2 - finalH / 2)
      );
      const x = tx + tw / 2 - w / 2;
      backdropEl.style.setProperty("--w", `${Math.round(w)}px`);
      backdropEl.style.setProperty("--h", `${Math.round(finalH)}px`);
      place(backdropEl, x, y, w, finalH, travel);
      specialPlaced.add(backdropEl);
    }

    const regularClouds = clouds.filter((el) => !specialPlaced.has(el));

    const rand = fxRandom(
      fxSeed(
        `clouds|${clouds.length}|${Math.round(W)}|${Math.round(Z)}|${avoidRects.length}`
      )
    );

    for (const el of regularClouds) {
      const w = parseFloat(el.style.getPropertyValue("--w")) || 150;
      const h = parseFloat(el.style.getPropertyValue("--h")) || Math.round(w * 0.44);
      const baseTravel =
        parseFloat(el.dataset.travel) ||
        parseFloat(el.style.getPropertyValue("--travel")) ||
        60;
      const minX = 4;
      const maxX = Math.max(minX, W - w - 4);
      const spanX = maxX - minX;
      const topMin = 4;
      const topMax = Math.max(topMin, Z - h - 8);
      const nx = W >= 460 ? 5 : 4;
      const ny = topMax - topMin > 24 ? 3 : 1;
      const raw = [];

      for (let xi = 0; xi < nx; xi++) {
        const baseX = nx === 1 ? minX + spanX / 2 : minX + (xi / (nx - 1)) * spanX;
        const jx = nx === 1 ? 0 : (spanX / nx) * 0.28;
        for (let yi = 0; yi < ny; yi++) {
          const baseY = ny === 1 ? (topMin + topMax) / 2 : topMin + (yi / (ny - 1)) * (topMax - topMin);
          const jy = ny === 1 ? 0 : ((topMax - topMin) / ny) * 0.28;
          raw.push({
            x: Math.min(maxX, Math.max(minX, baseX + (rand() * 2 - 1) * jx)),
            y: Math.min(topMax, Math.max(topMin, baseY + (rand() * 2 - 1) * jy)),
          });
        }
        raw.push({ x: baseX, y: topMin });
        if (topMax > topMin + 8) raw.push({ x: baseX, y: topMax });
      }
      if (avoidRects.length) {
        const topLimit = Math.min(...avoidRects.map((r) => r.top));
        const yAbove = topLimit - h - 4;
        if (yAbove >= topMin) {
          const y = Math.min(topMax, yAbove);
          for (const t of [0, 0.5, 1]) {
            raw.push({ x: minX + t * spanX, y });
          }
        }
        const maxRight = Math.max(...avoidRects.map((r) => r.right));
        const xRight = maxRight + baseTravel;
        if (xRight >= minX && xRight <= maxX) {
          for (const y of [topMin, (topMin + topMax) / 2, topMax]) {
            raw.push({ x: xRight, y });
          }
        }
      }

      const candidates = raw.map(({ x, y }) => {
        let overlapAvoid = false;
        let overlapArea = 0;
        let travel = baseTravel;
        for (const r of avoidRects) {
          const oy = y < r.bottom && y + h > r.top;
          const ox = x < r.right && x + w > r.left;
          if (ox && oy) {
            overlapAvoid = true;
            overlapArea +=
              (Math.min(x + w, r.right) - Math.max(x, r.left)) *
              (Math.min(y + h, r.bottom) - Math.max(y, r.top));
          } else if (oy) {
            if (x >= r.right) {
              travel = Math.min(travel, x - r.right);
            } else if (x + w <= r.left) {
              travel = Math.min(travel, r.left - (x + w));
            }
          }
        }
        travel = Math.max(0, Math.round(travel));
        const cloudPad = 4;
        let overlapCloudsArea = 0;
        for (const p of placed) {
          const ox =
            Math.min(x + w + cloudPad, p.right + cloudPad) -
            Math.max(x - cloudPad, p.left - cloudPad);
          const oy =
            Math.min(y + h + cloudPad, p.bottom + cloudPad) -
            Math.max(y - cloudPad, p.top - cloudPad);
          if (ox > 0 && oy > 0) overlapCloudsArea += ox * oy;
        }
        const overlapsClouds = overlapCloudsArea > 0;
        const cx = x + w / 2;
        const cy = y + h / 2;
        const spread = placed.length
          ? Math.min(
              ...placed.map((p) =>
                Math.hypot((cx - p.cx) / W, (cy - p.cy) / Math.max(Z, 1))
              )
            )
          : -(x / W + y / Math.max(Z, 1));
        return {
          x, y, w, h, cx, cy, travel,
          overlapAvoid, overlapArea, overlapsClouds, overlapCloudsArea, spread,
        };
      });

      const valid = candidates.filter((c) => !c.overlapAvoid && !c.overlapsClouds);
      const noAvoid = candidates.filter((c) => !c.overlapAvoid);
      let best;
      if (valid.length) {
        best = valid.reduce((a, b) => (b.spread > a.spread ? b : a));
      } else if (noAvoid.length) {
        best = noAvoid.reduce((a, b) =>
          b.overlapCloudsArea < a.overlapCloudsArea ? b : a
        );
      } else {
        best = candidates.reduce((a, b) =>
          b.overlapArea + b.overlapCloudsArea < a.overlapArea + a.overlapCloudsArea
            ? b
            : a
        );
      }
      place(el, best.x, best.y, best.w, best.h, best.travel);
    }
  }

  _applyWeatherEffects(rawCondition, isDay) {
    const layer = this._effectsLayer;
    if (!layer) return;
    const mode = normalizeWeatherEffects(this._config?.option_weather_effects);
    const isStatic = !!this._config?.option_static_icons;
    const effectStyle =
      this._iconPack === "photoreal" || this._iconPack === "photoreal_header"
        ? this._effectAssetsReady
          ? "realistic"
          : "soft"
        : "classic";
    this._weatherEffects = mode;
    const kind = mode === "off" ? "none" : this._getWeatherEffectKind(rawCondition, isDay);
    const key = kind === "none"
      ? "off"
      : `${mode}|${kind}|${isDay ? "day" : "night"}|${isStatic ? "static" : "anim"}|${effectStyle}`;

    if (key === this._effectsKey) {
      layer.style.display = key === "off" ? "none" : "block";
      return;
    }
    this._effectsKey = key;

    if (key === "off") {
      layer.style.display = "none";
      layer.className = "mc-effects mc-fx-off";
      layer.innerHTML = "";
      this._card?.classList.remove("mc-fx-active", "mc-has-clouds");
      return;
    }

    layer.style.display = "block";
    this._card?.classList.add("mc-fx-active");
    this._card?.classList.toggle("mc-has-clouds", HEADER_CLOUD_KINDS.has(kind));
    layer.className = `mc-effects mc-fx-on mc-fx-level-${mode} mc-fx-kind-${kind} mc-fx-style-${effectStyle}${isDay ? "" : " mc-fx-night"}${isStatic ? " mc-fx-static" : ""}`;
    layer.innerHTML = this._buildWeatherEffectsHtml(kind, isDay, mode === "full", isStatic, effectStyle);
    this._log("Weather effects applied:", key);
  }

  _buildWeatherEffectsHtml(kind, isDay, full, isStatic = false, effectStyle = "classic") {
    const rand = fxRandom(fxSeed(`${kind}|${isDay ? "day" : "night"}`));
    const jitter = (min, max) => min + rand() * (max - min);
    const count = (base) => Math.max(1, Math.round(base * (full ? 2 : 1)));
    const parts = [];
    const fxBase = `${this.iconPath}photoreal/effects/`;

    const addRain = (base, opts = {}) => {
      const speed = opts.speed || [0.75, 1.25];
      const len = opts.len || [12, 20];
      const opacity = opts.opacity || [0.4, 0.75];
      const width = opts.width || 1.6;
      const slant = opts.slant || [0, 42];
      if (effectStyle === "realistic") {
        const layerCount = count(base) >= 22 ? 2 : 1;
        const baseOpacity = (opacity[0] + opacity[1]) / 2;
        for (let layer = 0; layer < layerCount; layer++) {
          const tile = layer === 0 ? Math.round(jitter(300, 380)) : Math.round(jitter(210, 270));
          const dur = jitter(speed[0] * 0.55, speed[1] * 0.55) * (layer === 0 ? 1 : 1.18);
          const layerOpacity = Math.min(1, baseOpacity * (layer === 0 ? 0.95 : 0.65));
          parts.push(
            `<div class="mc-fx-p mc-fx-rain-layer" style="--tile:${tile}px;--t:${dur.toFixed(2)}s;--d:${(-jitter(0, dur)).toFixed(2)}s;--o:${layerOpacity.toFixed(2)};background-image:url('${fxBase}rain-texture.webp');background-size:100% ${tile}px"></div>`
          );
        }
        return;
      }
      for (let i = 0; i < count(base); i++) {
        const t = jitter(speed[0], speed[1]);
        parts.push(
          `<i class="mc-fx-p mc-fx-rain" style="--x:${jitter(-2, 102).toFixed(1)}%;--t:${t.toFixed(2)}s;--d:${(-jitter(0, t)).toFixed(2)}s;--l:${jitter(len[0], len[1]).toFixed(1)}px;--o:${jitter(opacity[0], opacity[1]).toFixed(2)};--w:${width}px;--dx:${(-jitter(slant[0], slant[1])).toFixed(0)}px"></i>`
        );
      }
    };

    const addSnow = (base) => {
      for (let i = 0; i < count(base); i++) {
        const t = jitter(7, 14);
        parts.push(
          `<i class="mc-fx-p mc-fx-snow" style="--x:${jitter(0, 100).toFixed(1)}%;--t:${t.toFixed(2)}s;--d:${(-jitter(0, t)).toFixed(2)}s;--s:${jitter(5, 10).toFixed(1)}px;--o:${jitter(0.55, 0.95).toFixed(2)};--sway:${jitter(10, 26).toFixed(0)}px"></i>`
        );
      }
    };

    const addHail = (base) => {
      for (let i = 0; i < count(base); i++) {
        const t = jitter(0.85, 1.45);
        parts.push(
          `<i class="mc-fx-p mc-fx-hail" style="--x:${jitter(0, 100).toFixed(1)}%;--t:${t.toFixed(2)}s;--d:${(-jitter(0, t)).toFixed(2)}s;--s:${jitter(4, 7).toFixed(1)}px;--o:${jitter(0.75, 0.98).toFixed(2)};--dx:${jitter(-28, 6).toFixed(0)}px"></i>`
        );
      }
    };

    const addStars = (base) => {
      for (let i = 0; i < count(base); i++) {
        const t = jitter(7, 14);
        parts.push(
          `<i class="mc-fx-p mc-fx-star" style="--s:${jitter(1.5, 3.4).toFixed(1)}px;--t:${t.toFixed(2)}s;--d:${(-jitter(0, t)).toFixed(2)}s;--o:${jitter(0.55, 0.98).toFixed(2)}"></i>`
        );
      }
    };

    const addMotes = (base) => {
      for (let i = 0; i < count(base); i++) {
        const t = jitter(9, 17);
        parts.push(
          `<i class="mc-fx-p mc-fx-mote" style="--x:${jitter(3, 97).toFixed(1)}%;--y:${jitter(20, 92).toFixed(1)}%;--s:${jitter(2.5, 5).toFixed(1)}px;--t:${t.toFixed(2)}s;--d:${(-jitter(0, t)).toFixed(2)}s;--dx:${jitter(-22, 28).toFixed(0)}px;--dy:${jitter(-70, -28).toFixed(0)}px;--o:${jitter(0.45, 0.85).toFixed(2)}"></i>`
        );
      }
    };

    const addDust = (base) => {
      for (let i = 0; i < count(base); i++) {
        const t = jitter(4.5, 9);
        parts.push(
          `<i class="mc-fx-p mc-fx-dust" style="--x:${jitter(-5, 100).toFixed(1)}%;--y:${jitter(15, 95).toFixed(1)}%;--s:${jitter(2.5, 6).toFixed(1)}px;--t:${t.toFixed(2)}s;--d:${(-jitter(0, t)).toFixed(2)}s;--dx:${jitter(40, 110).toFixed(0)}px;--dy:${jitter(-26, 10).toFixed(0)}px;--o:${jitter(0.3, 0.65).toFixed(2)}"></i>`
        );
      }
    };

    const addClouds = (base, opacity = [0.45, 0.72]) => {
      const total = count(base);
      for (let i = 0; i < total; i++) {
        const isBackdrop = i >= total - 2;
        const t = jitter(isBackdrop ? 16 : 24, isBackdrop ? 28 : 40);
        let o = jitter(opacity[0], opacity[1]) * (isDay ? 1 : 0.72);
        if (effectStyle === "realistic") {
          o = Math.max(o, 0.88);
        }
        const travel = Math.round(jitter(40, 90));
        const role =
          i === total - 1
            ? ' data-role="temp-backdrop"'
            : i === total - 2
              ? ' data-role="header-backdrop"'
              : "";
        if (effectStyle === "realistic") {
          const spriteName = DARK_CLOUD_KINDS.has(kind)
            ? "cloud-3"
            : i % 2 === 0
              ? "cloud-1"
              : "cloud-2";
          const aspect = CLOUD_SPRITE_ASPECTS[spriteName] || 2.2;
          const w = spriteName === "cloud-3"
            ? Math.round(jitter(90, 130))
            : spriteName === "cloud-2"
              ? Math.round(jitter(120, 170))
              : Math.round(jitter(105, 150));
          const h = Math.max(24, Math.round(w / aspect));
          parts.push(
            `<i class="mc-fx-p mc-fx-cloud mc-fx-cloud--sprite"${role} data-travel="${travel}" data-aspect="${aspect}" style="--w:${w}px;--h:${h}px;--o:${o.toFixed(2)};--travel:${travel}px;--t:${t.toFixed(1)}s;--d:${(-jitter(0, t)).toFixed(1)}s;background-image:url('${fxBase}${spriteName}.webp')"></i>`
          );
          continue;
        }
        const w = Math.round(jitter(115, 160));
        const h = Math.round(w * 0.44);
        parts.push(
          `<i class="mc-fx-p mc-fx-cloud"${role} data-travel="${travel}" style="--w:${w}px;--h:${h}px;--o:${o.toFixed(2)};--travel:${travel}px;--t:${t.toFixed(1)}s;--d:${(-jitter(0, t)).toFixed(1)}s"><b></b><c></c><d></d></i>`
        );
      }
    };

    const addFog = (base) => {
      const total = count(base);
      for (let i = 0; i < total; i++) {
        const t = jitter(18, 34);
        if (effectStyle === "realistic") {
          const sprite = i % 2 === 0 ? "fog-1" : "fog-2";
          parts.push(
            `<i class="mc-fx-p mc-fx-fog mc-fx-fog--sprite" style="--x:${jitter(-24, -10).toFixed(1)}%;--y:${jitter(18, 70).toFixed(1)}%;--h:${jitter(18, 30).toFixed(0)}%;--o:${jitter(0.35, 0.62).toFixed(2)};--travel:${jitter(40, 90).toFixed(0)}px;--t:${t.toFixed(1)}s;--d:${(-jitter(0, t)).toFixed(1)}s;background-image:url('${fxBase}${sprite}.webp')"></i>`
          );
        } else {
          parts.push(
            `<i class="mc-fx-p mc-fx-fog" style="--x:${jitter(-24, -10).toFixed(1)}%;--y:${jitter(18, 70).toFixed(1)}%;--h:${jitter(18, 30).toFixed(0)}%;--o:${jitter(0.35, 0.62).toFixed(2)};--travel:${jitter(40, 90).toFixed(0)}px;--t:${t.toFixed(1)}s;--d:${(-jitter(0, t)).toFixed(1)}s"></i>`
          );
        }
      }
    };

    const addWind = (base) => {
      for (let i = 0; i < count(base); i++) {
        const t = jitter(2.6, 5.2);
        parts.push(
          `<i class="mc-fx-p mc-fx-gust" style="--y:${jitter(8, 88).toFixed(1)}%;--w:${jitter(70, 150).toFixed(0)}px;--o:${jitter(0.35, 0.7).toFixed(2)};--travel:${jitter(760, 980).toFixed(0)}px;--t:${t.toFixed(2)}s;--d:${(-jitter(0, t)).toFixed(2)}s"></i>`
        );
      }
    };

    const addStorm = (allowBolt) => {
      const t = full ? jitter(5, 8) : jitter(8, 12);
      const style = `--t:${t.toFixed(2)}s;--d:${(-jitter(0.5, t - 0.5)).toFixed(2)}s`;
      parts.push(`<i class="mc-fx-p mc-fx-flash" style="${style}"></i>`);
      if (allowBolt && (full || isStatic)) {
        const boltPos = `--x:${jitter(56, 78).toFixed(0)}%;--y:${jitter(6, 18).toFixed(0)}%`;
        if (effectStyle === "realistic") {
          parts.push(
            `<i class="mc-fx-p mc-fx-bolt mc-fx-bolt--sprite" style="${style};${boltPos};background-image:url('${fxBase}bolt.webp')"></i>`
          );
        } else if (effectStyle === "soft") {
          parts.push(
            `<svg class="mc-fx-p mc-fx-bolt mc-fx-bolt--realistic" style="${style};${boltPos}" viewBox="0 0 100 220" aria-hidden="true" focusable="false">` +
              `<defs><filter id="mc-fx-bolt-glow" x="-80%" y="-20%" width="260%" height="140%">` +
              `<feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>` +
              `</filter></defs>` +
              `<g filter="url(#mc-fx-bolt-glow)" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
              `<path d="M62 6 L34 104 L56 104 L40 214 L82 88 L58 88 L78 6" fill="rgba(205,232,255,0.38)" stroke="rgba(150,205,255,0.55)" stroke-width="7"/>` +
              `<path d="M62 6 L34 104 L56 104 L40 214 L82 88 L58 88 L78 6" fill="#f7fcff" stroke="#ffffff" stroke-width="2.2"/>` +
              `<path d="M58 88 L92 118 L72 126 M34 104 L10 128 L24 136" fill="none" stroke="rgba(210,238,255,0.8)" stroke-width="1.6"/>` +
              `</g></svg>`
          );
        } else {
          parts.push(
            `<i class="mc-fx-p mc-fx-bolt" style="${style};${boltPos}"></i>`
          );
        }
      }
    };

    switch (kind) {
      case "sun":
        if (full) parts.push(`<i class="mc-fx-rays"></i>`);
        addMotes(full ? 12 : 6);
        break;
      case "night":
        addStars(full ? 34 : 18);
        break;
      case "partly-day":
        addClouds(3);
        if (full) parts.push(`<i class="mc-fx-rays"></i>`);
        addMotes(6);
        break;
      case "partly-night":
        addStars(full ? 26 : 14);
        addClouds(3, [0.4, 0.65]);
        break;
      case "cloudy":
        addClouds(3, [0.55, 0.82]);
        break;
      case "rain":
        addClouds(3);
        addRain(15, { speed: [0.75, 1.15] });
        break;
      case "pouring":
        addClouds(3, [0.5, 0.78]);
        addRain(26, { speed: [0.55, 0.9], len: [16, 26], opacity: [0.5, 0.85], width: 1.9, slant: [30, 70] });
        break;
      case "storm":
        addClouds(3, [0.55, 0.82]);
        addStorm(true);
        break;
      case "storm-rain":
        addClouds(3, [0.55, 0.82]);
        addRain(17, { speed: [0.65, 1.0], len: [14, 22], opacity: [0.45, 0.8], slant: [26, 60] });
        addStorm(true);
        break;
      case "hail":
        addClouds(3, [0.55, 0.85]);
        addHail(14);
        break;
      case "snow":
        addClouds(3, [0.45, 0.72]);
        addSnow(18);
        break;
      case "sleet":
        addClouds(3, [0.5, 0.78]);
        addSnow(11);
        addRain(11, { speed: [0.8, 1.2], len: [10, 16], opacity: [0.4, 0.7] });
        break;
      case "fog":
        addFog(2);
        break;
      case "wind":
        addWind(7);
        break;
      case "exceptional":
        addClouds(3, [0.58, 0.85]);
        addRain(24, { speed: [0.55, 0.9], len: [16, 26], opacity: [0.5, 0.85], width: 1.9, slant: [30, 70] });
        addWind(4);
        addStorm(true);
        break;
      case "dust":
        addDust(14);
        break;
      case "tropical":
        addClouds(3, [0.5, 0.78]);
        addRain(20, { speed: [0.6, 0.95], len: [16, 24], opacity: [0.5, 0.85], width: 1.8, slant: [40, 80] });
        addWind(5);
        addStorm(full || isStatic);
        break;
      default:
        break;
    }
    return parts.join("");
  }

  _getIconFile(condition, isDay, scope = "current") {
    const raw = String(condition || "unknown")
      .toLowerCase()
      .replace(/-/g, "_")
      .replace(/\s+/g, "_");

    const usePhotoreal =
      this._iconPack === "photoreal" ||
      (this._iconPack === "photoreal_header" && scope === "current");

    if (usePhotoreal) {
      const name = this._getPhotorealIconName(raw, isDay);
      const icon = `${this.iconPath}photoreal/${name}.webp`;
      this._log(
        "_getIconFile (photoreal) called with condition =",
        condition,
        "isDay =",
        isDay,
        "resulting icon =",
        icon
      );
      return icon;
    }

    const prefix = this.useStaticIcons ? "s-" : "a-";
    const map = {
      clear_night: "clear",
      clear: "clear",
      sunny: "clear-day",
      partlycloudy: "cloudy-1",
      cloudy: "cloudy-3",
      rainy: "rainy-2",
      pouring: "rainy-3",
      lightning_rainy: "scattered-thunderstorms",
      fog: "fog",
      hail: "hail",
      snowy: "snowy-3",
      snowy_rainy: "snowy-1",
      unknown: "unknown"
    };
    let base =
      map[raw] || map[raw.replace(/_/g, "")] || "unknown";
    if (base !== "unknown" && base !== "clear-day") {
      base += isDay ? "-day" : "-night";
    }
    const icon = `${this.iconPath}${prefix}${base}.svg`;
    this._log("_getIconFile called with condition =", condition, "isDay =", isDay, "resulting icon =", icon);
    return icon;
  }

  getCardSize() {
    return 6;
  }

  disconnectedCallback() {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    if (this._astronomyTimer) {
      clearInterval(this._astronomyTimer);
      this._astronomyTimer = null;
    }
  }
}

if (!customElements.get("meteocat-card")) {
  customElements.define("meteocat-card", MeteocatCard);
  console.log("MeteocatCard: Registering custom element meteocat-card");
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "meteocat-card",
  name: getTranslation(null, 'card_name', {}, "Meteocat Card"),
  description: getTranslation(null, 'card_description', {}, "Tarjeta personalizada para mostrar datos de Meteocat."),
  preview: true,
  getEntitySuggestion: (hass, entityId) => {
    if (typeof entityId !== "string" || !entityId.startsWith("weather.")) return null;
    if (hass?.entities?.[entityId]?.platform !== "meteocat") return null;
    return { config: { type: "custom:meteocat-card", entity: entityId } };
  },
});