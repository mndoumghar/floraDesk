
const STORAGE_KEY = "floradesk.plants";

function normalizeStoredPlant(plant) {
  if (!plant || typeof plant !== "object" || Array.isArray(plant)) {
    return null;
  }

  const id = String(plant.id ?? "").trim();
  const nom = String(plant.nom ?? "").trim();
  const nomScientifique = String(plant.nomScientifique ?? "").trim();
  const categorie = String(plant.categorie ?? "").trim();
  const exposition = String(plant.exposition ?? "").trim();

  if (!id || !nom || !nomScientifique || !categorie || !exposition) {
    return null;
  }

  if (
    plant.quantite === null ||
    plant.quantite === undefined ||
    String(plant.quantite).trim() === "" ||
    plant.prix === null ||
    plant.prix === undefined ||
    String(plant.prix).trim() === ""
  ) {
    return null;
  }

  const quantite = Number(plant.quantite);
  const prix = Number(plant.prix);
  const image = plant.image ?? "";

  if (
    !Number.isSafeInteger(quantite) ||
    quantite < 0 ||
    !Number.isFinite(prix) ||
    prix <= 0 ||
    typeof image !== "string"
  ) {
    return null;
  }

  return {
    ...plant,
    id,
    nom,
    nomScientifique,
    categorie,
    exposition,
    quantite,
    prix,
    image,
    arrosage: String(plant.arrosage ?? ""),
  };
}

function normalizeStoredPlants(plants) {
  if (!Array.isArray(plants)) return null;

  const normalized = plants.map(normalizeStoredPlant);

  if (normalized.some((plant) => plant === null)) {
    return null;
  }

  const ids = new Set(normalized.map((plant) => plant.id));

  if (ids.size !== normalized.length) {
    return null;
  }

  return normalized;
}

export function loadPlantsFromStorage() {
  try {
    const storedPlants = localStorage.getItem(STORAGE_KEY);

    if (storedPlants === null) return null;

    const plants = JSON.parse(storedPlants);
    const normalized = normalizeStoredPlants(plants);

    if (normalized === null) {
      console.warn("Stored plant data is invalid.");
    }

    return normalized;
  } catch (error) {
    console.error("Unable to load plants from storage:", error);
    return null;
  }
}

export function savePlantsToStorage(plants) {
  const normalized = normalizeStoredPlants(plants);

  if (normalized === null) {
    console.error("Refusing to save invalid plant data.");
    return false;
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalized)
    );

    return true;
  } catch (error) {
    console.error("Unable to save plants to storage:", error);
    return false;
  }
}
