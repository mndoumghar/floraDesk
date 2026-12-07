
import {
  searchCities,
  getWeather,
} from "./weather.api.js";

import {
  AppError,
  ERROR_CODES,
  getErrorMessage,
} from "./error.js";

import {
  renderCityResults,
  renderCurrentWeather,
  renderDailyForecast,
  renderIrrigationRecommendation,
} from "./weather.render.js";

export function initWeather() {
  const weatherSection = document.querySelector("#meteo");
  const searchForm = document.querySelector("#weather-search-form");
  const cityInput = document.querySelector("#weather-city");

  const loadingElement = document.querySelector("#weather-loading");
  const errorElement = document.querySelector("#weather-error");

  const resultsSection = document.querySelector(
    "#weather-results-section"
  );
  const resultsContainer = document.querySelector("#weather-results");

  const weatherDataContainer = document.querySelector("#weather-data");
  const currentContainer = document.querySelector("#weather-current");
  const forecastContainer = document.querySelector("#weather-forecast");
  const recommendationContainer = document.querySelector(
    "#weather-recommendation"
  );

  const elements = [
    weatherSection,
    searchForm,
    cityInput,
    loadingElement,
    errorElement,
    resultsSection,
    resultsContainer,
    weatherDataContainer,
    currentContainer,
    forecastContainer,
    recommendationContainer,
  ];

  if (elements.some((element) => !element)) {
    console.error("Weather widget markup is incomplete.");
    return;
  }

  let requestId = 0;

  function setLoading(isLoading) {
    loadingElement.hidden = !isLoading;

    weatherSection.setAttribute(
      "aria-busy",
      String(isLoading)
    );
  }

  function showError(message) {
    errorElement.textContent = message;
    errorElement.hidden = false;
  }

  function clearError() {
    errorElement.textContent = "";
    errorElement.hidden = true;
  }

  async function runTask(task) {
    const currentRequestId = ++requestId;

    clearError();
    setLoading(true);

    try {
      await task(() => currentRequestId === requestId);
    } catch (error) {
      if (currentRequestId !== requestId) return;

      console.error("Weather request failed:", error);
      showError(getErrorMessage(error));
    } finally {
      if (currentRequestId === requestId) {
        setLoading(false);
      }
    }
  }

  async function handleSearch(event) {
    event.preventDefault();

    const cityName = cityInput.value.trim();

    clearError();
    resultsSection.hidden = true;

    if (!cityName) {
        requestId+=1;

        setLoading(false);
      showError("Please enter a city name.");
      cityInput.focus();
      return;
    }

    await runTask(async (isCurrentRequest) => {
      const places = await searchCities(cityName);

      if (!isCurrentRequest()) return;

      if (places.length === 0) {
        throw new AppError(ERROR_CODES.CITY_NOT_FOUND);
      }

      renderCityResults(
        resultsContainer,
        places,
        handleCitySelection
      );

      resultsSection.hidden = false;
    });
  }

  async function handleCitySelection(place) {
    resultsSection.hidden = true;
    weatherDataContainer.hidden = true;

    await runTask(async (isCurrentRequest) => {
      const weather = await getWeather(
        place.latitude,
        place.longitude
      );

      if (!isCurrentRequest()) return;

      renderCurrentWeather(
        currentContainer,
        place,
        weather
      );

      renderDailyForecast(
        forecastContainer,
        weather
      );

      renderIrrigationRecommendation(
        recommendationContainer,
        weather
      );

      weatherDataContainer.hidden = false;
    });
  }

  searchForm.addEventListener("submit", handleSearch);

  console.info("Weather widget initialized.");
}
