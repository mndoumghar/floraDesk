
import { h, setChildren } from "vanilla-dom-kit";

import { describeWeatherCode } from "./weather-codes.js";

import {
  formatPlaceName,
  formatTime,
  formatTemperature,
  formatPercentage,
  formatWindSpeed,
  formatPrecipitation,
  formatForecastDate,
} from "./weather.format.js";

// ----------------------------------
// 1. City search results
// ----------------------------------

export function renderCityResults(container, places, onSelect) {
  if (!container) return;

  if (places.length === 0) {
    setChildren(container, [
      h("p", {
        className: "weather-empty",
        text: "Aucune ville trouvée.",
      }),
    ]);

    return;
  }

  const buttons = places.map((place) => {
    const button = h("button", {
      type: "button",
      className: "weather-result",
      text: formatPlaceName(place),
    });

    button.addEventListener("click", () => {
      onSelect(place);
    });

    return button;
  });

  setChildren(container, buttons);
}

// ----------------------------------
// 2. Current weather
// ----------------------------------

export function renderCurrentWeather(container, place, weatherData) {
  if (!container) return;

  const current = weatherData.current;
  const daily = weatherData.daily;

  const condition = describeWeatherCode(
    current.weather_code,
    Boolean(current.is_day)
  );

  const details = [
    ["Vent", formatWindSpeed(current.wind_speed_10m)],
    ["Humidité", formatPercentage(current.relative_humidity_2m)],
    ["Ressenti", formatTemperature(current.apparent_temperature)],
    ["Précipitations", formatPrecipitation(daily.precipitation_sum?.[0])],
    ["Lever du soleil", formatTime(daily.sunrise?.[0])],
    ["Coucher du soleil", formatTime(daily.sunset?.[0])],
  ];

  const detailElements = details.map(([label, value]) =>
    h("div", {}, [
      h("dt", {
        className: "wx-stat-label",
        text: label,
      }),
      h("dd", {
        className: "wx-stat-value",
        text: value,
      }),
    ])
  );

  const content = [
    h("div", { className: "wx-hero" }, [
      h("div", { className: "wx-temp-block" }, [
        h("span", {
          className: "wx-icon",
          "aria-hidden": "true",
          text: condition.icon,
        }),

        h("div", {}, [
          h("div", {
            className: "wx-temp",
            text: formatTemperature(current.temperature_2m),
          }),

          h("p", {
            className: "wx-condition",
            text: condition.label,
          }),
        ]),
      ]),

      h("p", { className: "wx-city-label" }, [
        "Ville sélectionnée : ",
        h("strong", {
          text: formatPlaceName(place),
        }),
      ]),
    ]),

    h("dl", {
      className: "wx-stats",
      "aria-label": "Conditions météorologiques actuelles",
    }, detailElements),
  ];

  setChildren(container, content);
}

// ----------------------------------
// 3. Seven-day forecast
// ----------------------------------

export function renderDailyForecast(container, weatherData) {
  if (!container) return;

  const daily = weatherData.daily;

  const forecastCards = daily.time.map((date, index) => {
    const code = daily.weather_code[index];
    const condition = describeWeatherCode(code);

    return h("article", {
      className: "wx-forecast-card",
    }, [
      h("h4", {
        className: "wx-forecast-date",
        text: formatForecastDate(date),
      }),

      h("span", {
        className: "wx-forecast-icon",
        "aria-hidden": "true",
        text: condition.icon,
      }),

      h("p", {
        className: "wx-forecast-condition",
        text: condition.label,
      }),

      h("div", { className: "wx-forecast-temperatures" }, [
        h("span", {
          className: "wx-forecast-max",
          text: formatTemperature(
            daily.temperature_2m_max[index]
          ),
        }),

        h("span", {
          className: "wx-forecast-min",
          text: formatTemperature(
            daily.temperature_2m_min[index]
          ),
        }),
      ]),

      h("p", {
        className: "wx-forecast-rain",
        text: `Pluie : ${formatPercentage(
          daily.precipitation_probability_max?.[index]
        )}`,
      }),
    ]);
  });

  setChildren(container, forecastCards);
}

// ----------------------------------
// 4. Irrigation recommendation
// ----------------------------------

export function renderIrrigationRecommendation(container, weatherData) {
  if (!container) return;

  const daily = weatherData.daily;

  const precipitation =
    Number(daily.precipitation_sum?.[0]);

  const rainProbability =
    Number(daily.precipitation_probability_max?.[0]);

  const hasRainData =
    Number.isFinite(precipitation) &&
    Number.isFinite(rainProbability);

  let message =
    "Vérifiez l'humidité du sol et les besoins de vos plantes avant l'arrosage.";

  if (hasRainData && (precipitation >= 1 || rainProbability >= 50)) {
    message =
      "De la pluie est prévue. Vérifiez l'humidité du sol avant d'arroser.";
  } else if (hasRainData) {
    message =
      "Peu de pluie est prévue. Vérifiez le sol et les besoins de vos plantes avant d'arroser.";
  }

  setChildren(container, [
    h("p", {}, [
      h("strong", {
        text: "Conseil d'arrosage : ",
      }),
      message,
    ]),
  ]);
}
