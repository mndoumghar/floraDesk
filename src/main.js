
import { h } from "vanilla-dom-kit";

import { getPlants } from "./features/inventory/plants.repository.js";
import { renderPlants } from "./features/inventory/inventory.render.js";
import { getStats , getCriticalPlants} from "./features/inventory/inventory.selectors.js";
import {
  renderStats,
  renderCriticalPlants
} from "./features/dashboard/dashboard.render.js";

const announcer = h("p", {
  id: "app-announcer",
  className: "sr-only",
  "aria-live": "polite",
  "aria-atomic": "true",
});

const kpiElements = {
  referenceCount: document.querySelector("#kpi-reference-count"),
  totalQuantity: document.querySelector("#kpi-total-quantity"),
  totalValue: document.querySelector("#kpi-total-value"),
};

const criticalElements = {
  list: document.querySelector("#critical-list"),
  count: document.querySelector("#critical-count"),
};



document.body.append(announcer);

const inventoryContainer = document.querySelector(".plant-grid");

async function init() {
  try {
    if (!inventoryContainer) {
      throw new Error("Inventory container was not found.");
    }

    const plants = await getPlants();

    const stats = getStats(plants);
    const criticalPlants = getCriticalPlants(plants);
    renderStats(kpiElements, stats);
    renderCriticalPlants(criticalElements, []);

    renderPlants(inventoryContainer, plants);

    console.info("FloraDesk initialized successfully.");
    console.info(`Loaded ${plants.length} plants.`);

  } catch (error) {
    console.error("FloraDesk initialization failed:", error);

    announcer.textContent =
      "Unable to load the plant inventory.";
  }
}

init();
