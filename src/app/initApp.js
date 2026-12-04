
import { h } from "vanilla-dom-kit";

import { getPlants } from "../features/inventory/plants.repository.js";
import { renderPlants } from "../features/inventory/inventory.render.js";

import {
  getStats,
  getCriticalPlants,
  getVisiblePlants,
} from "../features/inventory/inventory.selectors.js";

import {
  renderStats,
  renderCriticalPlants,
} from "../dashboard/dashboard.render.js";

import {
  validatePlantForm,
  hasNoErrors,
} from "../features/inventory/plant.validation.js";

import {
  loadPlantsFromStorage,
  savePlantsToStorage,
} from "../features/inventory/plants.storage.js";

import { debounce } from "../shared/utils/debounce.js";


export async function initApp() {

  // ----------------------------------
  // 1. Application state
  // ----------------------------------

  let plants = [];
  let editingPlantId = null;


  // ----------------------------------
  // 2. DOM elements
  // ----------------------------------

  const announcer = h("p", {
    id: "app-announcer",
    className: "sr-only",
    "aria-live": "polite",
    "aria-atomic": "true",
  });

  document.body.append(announcer);

  const inventoryContainer = document.querySelector(".plant-grid");

  const plantForm = document.querySelector("#plant-entry-form");

  const submitButton = plantForm?.querySelector('[type="submit"]');

  const defaultSubmitLabel = submitButton?.textContent.trim();

  const addPlantLinks = document.querySelectorAll(
    'a[href="#plant-form"]'
  );

  // Inventory controls
  const plantSearch = document.querySelector("#plant-search");
  const plantCategory = document.querySelector("#plant-category");
  const plantSort = document.querySelector("#plant-sort");

  // Dashboard elements
  const kpiElements = {
    referenceCount: document.querySelector("#kpi-reference-count"),
    totalQuantity: document.querySelector("#kpi-total-quantity"),
    totalValue: document.querySelector("#kpi-total-value"),
  };

  const criticalElements = {
    list: document.querySelector("#critical-list"),
    count: document.querySelector("#critical-count"),
  };

  // Form errors
  const errorElements = {
    nom: document.querySelector("#err-nom"),
    nom_scientifique: document.querySelector("#err-nom-scientifique"),
    categorie: document.querySelector("#err-categorie"),
    exposition: document.querySelector("#err-exposition"),
    quantite: document.querySelector("#err-quantite"),
    prix_unitaire: document.querySelector("#err-prix"),
    image_url: document.querySelector("#err-image"),
  };

  const fieldElements = {
    nom: document.querySelector("#field-nom"),
    nom_scientifique: document.querySelector("#field-nom-scientifique"),
    categorie: document.querySelector("#field-categorie"),
    exposition: document.querySelector("#field-exposition"),
    quantite: document.querySelector("#field-quantite"),
    prix_unitaire: document.querySelector("#field-prix"),
    image_url: document.querySelector("#field-image"),
  };
  const cancelButton = document.querySelector("#cancel-plant-form");

  addPlantLinks.forEach((link) => {
    link.addEventListener("click", resetPlantForm);
  });

  cancelButton?.addEventListener("click", resetPlantForm);


  // ----------------------------------
  // 3. Inventory selectors
  // ----------------------------------

  function getInventoryFilters() {
    return {
      searchTerm: plantSearch?.value ?? "",
      category: plantCategory?.value ?? "toutes",
      sortBy: plantSort?.value ?? "none",
    };
  }


  // ----------------------------------
  // 4. Rendering
  // ----------------------------------

  function renderInventory() {
    if (!inventoryContainer) return;

    const visiblePlants = getVisiblePlants(
      plants,
      getInventoryFilters()
    );

    renderPlants(inventoryContainer, visiblePlants, {
      isInventoryEmpty: plants.length === 0,
    });
  }

  function renderDashboard() {
    const stats = getStats(plants);
    const criticalPlants = getCriticalPlants(plants);

    renderStats(kpiElements, stats);
    renderCriticalPlants(criticalElements, criticalPlants);
  }

  function renderApp() {
    renderDashboard();
    renderInventory();
  }

  function handleInventoryControls() {
    renderInventory();
  }

  const handleDebouncedSearch = debounce(handleInventoryControls, 400);


  // ----------------------------------
  // 5. Form management
  // ----------------------------------

  function renderFormErrors(errors) {
    Object.entries(errors).forEach(([fieldName, message]) => {
      const errorElement = errorElements[fieldName];
      const fieldElement = fieldElements[fieldName];

      if (!errorElement || !fieldElement) return;

      const hasError = message !== "";

      errorElement.textContent = message;
      errorElement.hidden = !hasError;

      fieldElement.setAttribute(
        "aria-invalid",
        String(hasError)
      );
    });
  }

  function clearFormErrors() {
    Object.values(errorElements).forEach((element) => {
      if (!element) return;

      element.textContent = "";
      element.hidden = true;
    });

    Object.values(fieldElements).forEach((element) => {
      element?.setAttribute("aria-invalid", "false");
    });
  }

  function populatePlantForm(plant) {
    fieldElements.nom.value = plant.nom;
    fieldElements.nom_scientifique.value = plant.nomScientifique;
    fieldElements.categorie.value = plant.categorie;
    fieldElements.exposition.value = plant.exposition;
    fieldElements.quantite.value = plant.quantite;
    fieldElements.prix_unitaire.value = plant.prix;
    fieldElements.image_url.value = plant.image ?? "";
  }

  function resetPlantForm() {
    plantForm?.reset();

    editingPlantId = null;

    clearFormErrors();

    if (submitButton) {
      submitButton.textContent = defaultSubmitLabel;
    }
  }


  // ----------------------------------
  // 6. Inventory event listeners
  // ----------------------------------

  plantSearch?.addEventListener(
    "input",
    handleDebouncedSearch
  );

  plantCategory?.addEventListener(
    "change",
    handleInventoryControls
  );

  plantSort?.addEventListener(
    "change",
    handleInventoryControls
  );


  // ----------------------------------
  // 7. Create and update plants
  // ----------------------------------

  plantForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(plantForm);

    const plantData = Object.fromEntries(formData.entries());

    const errors = validatePlantForm(plantData);

    renderFormErrors(errors);

    if (!hasNoErrors(errors)) return;

    const plantValues = {
      nom: plantData.nom.trim(),
      nomScientifique: plantData.nom_scientifique.trim(),
      categorie: plantData.categorie,
      exposition: plantData.exposition,
      quantite: Number(plantData.quantite),
      prix: Number(plantData.prix_unitaire),
      image: plantData.image_url.trim(),
    };

    let successMessage;

    if (editingPlantId !== null) {
      const plantIndex = plants.findIndex(
        (plant) => plant.id === editingPlantId
      );

      if (plantIndex === -1) {
        announcer.textContent =
          "The selected plant could not be found.";

        resetPlantForm();
        return;
      }

      plants[plantIndex] = {
        ...plants[plantIndex],
        ...plantValues,
      };

      successMessage = `${plantValues.nom} has been updated.`;

    } else {
      const newPlant = {
        id: crypto.randomUUID(),
        ...plantValues,
      };

      plants.push(newPlant);

      successMessage =
        `${newPlant.nom} has been added to the inventory.`;
    }

    savePlantsToStorage(plants);
    renderApp();

    resetPlantForm();

    announcer.textContent = successMessage;
  });


  // ----------------------------------
  // 8. Edit and delete plants
  // ----------------------------------

  inventoryContainer?.addEventListener("click", (event) => {
    const actionButton = event.target.closest(
      '[data-action="edit"], [data-action="delete"]'
    );

    if (!actionButton) return;

    const plantCard = actionButton.closest(".plant-card");

    if (!plantCard) return;

    const plantId = plantCard.dataset.plantId;

    const plantIndex = plants.findIndex(
      (plant) => plant.id === plantId
    );

    if (plantIndex === -1) return;
    const plant = plants[plantIndex];

    if (actionButton.dataset.action === "delete") {
      const confirmed = confirm(
        `Are you sure you want to delete "${plant.nom}"?`
      );

      if (!confirmed) return;

      plants.splice(plantIndex, 1);
      savePlantsToStorage(plants);
      if (editingPlantId === plantId) {
        resetPlantForm();
      }

      renderApp();

      announcer.textContent =
        `${plant.nom} has been deleted from the inventory.`;

      return;
    }

    if (actionButton.dataset.action === "edit") {
      editingPlantId = plant.id;

      clearFormErrors();

      populatePlantForm(plant);

      if (submitButton) {
        submitButton.textContent = "Update Plant";
      }

      fieldElements.nom.focus();
    }
  });


  // ----------------------------------
  // 9. Add plant navigation
  // ----------------------------------

  addPlantLinks.forEach((link) => {
    link.addEventListener("click", resetPlantForm);
  });


  // ----------------------------------
  // 10. Initial data loading
  // ----------------------------------

  try {
    if (!inventoryContainer) {
      throw new Error("Inventory container was not found.");
    }

    // plants = await getPlants();

    // renderApp();
    const storedPlants = loadPlantsFromStorage();
    plants = storedPlants ?? await getPlants();
    renderApp();

    console.info("FloraDesk initialized successfully.");
    console.info(`Loaded ${plants.length} plants.`);

  } catch (error) {
    console.error("FloraDesk initialization failed:", error);

    announcer.textContent =
      "Unable to load the plant inventory.";
  }

}
