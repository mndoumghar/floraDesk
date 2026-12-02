
import { h } from "vanilla-dom-kit";
import { getPlants } from "./features/inventory/plants.repository.js";

const announcer = h("p", {
  id: "app-announcer",
  className: "sr-only",
  "aria-live": "polite",
  "aria-atomic": "true",
});

document.body.append(announcer);
async function init() {
  try {
    const plants = await getPlants();
    console.info("FloraDesk initialized successfully.");
    console.table(plants);

  } catch (error) {
    console.error("FloraDesk initialization failed:", error);
    announcer.textContent =
      "Unable to load the plant inventory.";
  }
}

init();
