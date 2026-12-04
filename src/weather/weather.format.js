
export function formatPlaceName(place) {
  return [
    place.name,
    place.admin1,
    place.country,
  ]
    .filter(Boolean)
    .join(", ");
}

export function formatTime(dateTime) {
  if (typeof dateTime !== "string") return "—";

  return dateTime.split("T")[1]?.slice(0, 5) ?? "—";
}

export function formatTemperature(value) {
  const temperature = Number(value);

  if (!Number.isFinite(temperature)) return "—";

  return `${Math.round(temperature)} °C`;
}

export function formatPercentage(value) {
  const percentage = Number(value);

  if (!Number.isFinite(percentage)) return "—";

  return `${Math.round(percentage)}%`;
}

export function formatWindSpeed(value) {
  const speed = Number(value);

  if (!Number.isFinite(speed)) return "—";

  return `${Math.round(speed)} km/h`;
}

export function formatPrecipitation(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) return "—";

  return `${new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 1,
  }).format(amount)} mm`;
}

export function formatForecastDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}
