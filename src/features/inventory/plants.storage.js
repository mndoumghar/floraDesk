const STORAGE_KEY = "floradesk.plants";

export function loadPlantsFromStorage() {
  try {
    const storedPlants = localStorage.getItem(STORAGE_KEY);

    if (storedPlants === null) return null;

    const plants = JSON.parse(storedPlants);

    return Array.isArray(plants) ? plants : null;
  } catch (error) {
    console.error("Unable to load plants from storage:", error);
    return null;
  }
}

export function savePlantsToStorage(plants) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
  } catch (error) {
    console.error("Unable to save plants to storage:", error);
  }
}
