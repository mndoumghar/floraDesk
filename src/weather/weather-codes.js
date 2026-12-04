
const WEATHER_CODES = {
  0: ["Ciel dégagé", "☀️", "🌙"],
  1: ["Principalement dégagé", "🌤️", "🌙"],
  2: ["Partiellement nuageux", "⛅", "☁️"],
  3: ["Couvert", "☁️", "☁️"],

  45: ["Brouillard", "🌫️", "🌫️"],
  48: ["Brouillard givrant", "🌫️", "🌫️"],

  51: ["Bruine légère", "🌦️", "🌧️"],
  53: ["Bruine", "🌦️", "🌧️"],
  55: ["Bruine dense", "🌧️", "🌧️"],
  56: ["Bruine verglaçante", "🌧️", "🌧️"],
  57: ["Bruine verglaçante dense", "🌧️", "🌧️"],

  61: ["Pluie faible", "🌦️", "🌧️"],
  63: ["Pluie", "🌧️", "🌧️"],
  65: ["Forte pluie", "🌧️", "🌧️"],
  66: ["Pluie verglaçante", "🌧️", "🌧️"],
  67: ["Forte pluie verglaçante", "🌧️", "🌧️"],

  71: ["Neige faible", "🌨️", "🌨️"],
  73: ["Neige", "🌨️", "🌨️"],
  75: ["Forte neige", "❄️", "❄️"],
  77: ["Grains de neige", "🌨️", "🌨️"],

  80: ["Faibles averses", "🌦️", "🌧️"],
  81: ["Averses", "🌧️", "🌧️"],
  82: ["Fortes averses", "⛈️", "⛈️"],

  85: ["Averses de neige", "🌨️", "🌨️"],
  86: ["Fortes averses de neige", "❄️", "❄️"],

  95: ["Orage", "⛈️", "⛈️"],
  96: ["Orage avec grêle", "⛈️", "⛈️"],
  99: ["Fort orage avec grêle", "⛈️", "⛈️"],
};

export function describeWeatherCode(code, isDay = true) {
  const [label, dayIcon, nightIcon] =
    WEATHER_CODES[code] ?? ["Conditions inconnues", "❔", "❔"];

  return {
    label,
    icon: isDay ? dayIcon : nightIcon,
  };
}
