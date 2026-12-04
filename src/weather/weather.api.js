
import {
  AppError,
  ERROR_CODES,
  createHttpError,
} from "./error.js";

const GEOCODING_URL =
  "https://geocoding-api.open-meteo.com/v1/search";

const FORECAST_URL =
  "https://api.open-meteo.com/v1/forecast";

const FORECAST_DAYS = 7;

const CURRENT_FIELDS = [
  "temperature_2m",
  "apparent_temperature",
  "relative_humidity_2m",
  "weather_code",
  "wind_speed_10m",
  "is_day",
];

const DAILY_FIELDS = [
  "weather_code",
  "temperature_2m_max",
  "temperature_2m_min",
  "precipitation_probability_max",
  "precipitation_sum",
  "sunrise",
  "sunset",
];

async function requestJson(url) {
  let response;

  try {
    response = await fetch(url);
  } catch (error) {
    throw new AppError(ERROR_CODES.NETWORK, {
      cause: error,
    });
  }

  if (!response.ok) {
    throw createHttpError(response.status);
  }

  try {
    return await response.json();
  } catch (error) {
    throw new AppError(ERROR_CODES.INVALID_RESPONSE, {
      cause: error,
    });
  }
}

export async function searchCities(name) {
  const cityName = String(name ?? "").trim();

  if (!cityName) {
    throw new AppError(ERROR_CODES.BAD_REQUEST);
  }

  const params = new URLSearchParams({
    name: cityName,
    count: "5",
    language: "en",
    format: "json",
  });

  const data = await requestJson(
    `${GEOCODING_URL}?${params}`
  );

  if (data.results === undefined) {
    return [];
  }

  if (!Array.isArray(data.results)) {
    throw new AppError(ERROR_CODES.INVALID_RESPONSE);
  }

  return data.results;
}

export async function getWeather(latitude, longitude) {
  const lat = Number(latitude);
  const lon = Number(longitude);

  const validCoordinates =
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    lat >= -90 &&
    lat <= 90 &&
    lon >= -180 &&
    lon <= 180;

  if (!validCoordinates) {
    throw new AppError(ERROR_CODES.BAD_REQUEST);
  }

  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current: CURRENT_FIELDS.join(","),
    daily: DAILY_FIELDS.join(","),
    forecast_days: String(FORECAST_DAYS),
    timezone: "auto",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh",
  });

  const data = await requestJson(
    `${FORECAST_URL}?${params}`
  );

  if (!data.current || !Array.isArray(data.daily?.time)) {
    throw new AppError(ERROR_CODES.INVALID_RESPONSE);
  }

  return data;
}
