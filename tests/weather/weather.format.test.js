
import { describe, it, expect } from "vitest";

import {
  formatPlaceName,
  formatTime,
  formatTemperature,
  formatPercentage,
  formatWindSpeed,
  formatPrecipitation,
  formatForecastDate,
} from "../../src/weather/weather.format.js";

describe("Weather formatters", () => {
  describe("formatPlaceName", () => {
    it("formats a complete place name", () => {
      expect(
        formatPlaceName({
          name: "Nador",
          admin1: "Oriental",
          country: "Morocco",
        })
      ).toBe("Nador, Oriental, Morocco");
    });

    it("skips missing location details", () => {
      expect(
        formatPlaceName({
          name: "Nador",
          country: "Morocco",
        })
      ).toBe("Nador, Morocco");
    });
  });

  describe("formatTime", () => {
    it("formats a valid time", () => {
      expect(formatTime("2026-12-03T14:05")).toBe("14:05");
    });

    it("handles invalid values", () => {
      expect(formatTime(null)).toBe("—");
    });
  });

  describe("formatTemperature", () => {
    it("rounds temperature values", () => {
      expect(formatTemperature(23.6)).toBe("24 °C");
    });

    it("handles invalid values", () => {
      expect(formatTemperature("invalid")).toBe("—");
    });
  });

  describe("formatPercentage", () => {
    it("formats percentages", () => {
      expect(formatPercentage(52.7)).toBe("53%");
    });

    it("handles invalid values", () => {
      expect(formatPercentage(undefined)).toBe("—");
    });
  });

  describe("formatWindSpeed", () => {
    it("formats wind speed", () => {
      expect(formatWindSpeed(18.4)).toBe("18 km/h");
    });

    it("handles invalid values", () => {
      expect(formatWindSpeed("invalid")).toBe("—");
    });
  });

  describe("formatPrecipitation", () => {
    it("formats precipitation values", () => {
      expect(formatPrecipitation(2)).toBe("2 mm");
    });

    it("handles invalid values", () => {
      expect(formatPrecipitation(undefined)).toBe("—");
    });
  });

  describe("formatForecastDate", () => {
    it("formats a valid date", () => {
      expect(formatForecastDate("2026-12-03")).not.toBe("—");
    });

    it("handles invalid dates", () => {
      expect(formatForecastDate("invalid-date")).toBe("—");
    });
  });
});
