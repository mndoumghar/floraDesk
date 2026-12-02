
import { h } from "vanilla-dom-kit";

import { getPlants } from "./features/inventory/plants.repository.js";
import { renderPlants } from "./features/inventory/inventory.render.js";

const announcer = h("p", {
  id: "app-announcer",
  className: "sr-only",
  "aria-live": "polite",
  "aria-atomic": "true",
});

document.body.append(announcer);

const inventoryContainer = document.querySelector(".plant-grid");

async function init() {
  try {
    if (!inventoryContainer) {
      throw new Error("Inventory container was not found.");
    }

    const plants = await getPlants();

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
