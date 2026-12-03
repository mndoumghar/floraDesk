
const PLANTS_URL = `${import.meta.env.BASE_URL}data/plants.json`;

export const CATEGORY_MAP = {
  "Aromatique": "aromatique",
  "Plante d'intérieur": "interieur",
  "Arbre fruitier": "arbre-fruitier",
  "Succulente": "succulente",
  "Plante ornementale": "ornementale",
};

const EXPOSURE_MAP = {
  "Plein soleil": "soleil",
  "Mi-ombre": "mi-ombre",
  "Lumière indirecte": "lumiere-indirecte",
  "Ombre": "ombre",
};

function normalizeImageUrl(image) {
  if (typeof image !== "string" || !image.trim()) {
    return "";
  }

  const linkStart = image.indexOf("](");

  if (linkStart !== -1 && image.endsWith(")")) {
    image = image.slice(linkStart + 2, -1);
  }

  return image.replaceAll("\\&", "&").trim();
}

function normalizePlant(plant) {
  return {
    id: String(plant.id),
    nom: plant.name ?? plant.nom,
    nomScientifique: plant.scientificName ?? plant.nomScientifique,
    categorie: CATEGORY_MAP[plant.category] ?? plant.categorie ?? plant.category,
    exposition: EXPOSURE_MAP[plant.exposition] ?? plant.exposition,
    quantite: Number(plant.quantity ?? plant.quantite),
    prix: Number(plant.price ?? plant.prix),
    image: normalizeImageUrl(plant.image),
    arrosage: plant.watering ?? plant.arrosage ?? "",
  };
}

export async function getPlants() {
  let response;

  try {
    response = await fetch(PLANTS_URL);
  } catch (error) {
    throw new Error(
      "Unable to connect while loading plants.",
      { cause: error }
    );
  }

  if (!response.ok) {
    throw new Error(
      `Failed to load plants: HTTP ${response.status}`
    );
  }

  let data;

  try {
    data = await response.json();
  } catch (error) {
    throw new Error(
      "Invalid JSON received from plants repository.",
      { cause: error }
    );
  }

  const sourcePlants = Array.isArray(data)
    ? data
    : data?.plants;

  if (!Array.isArray(sourcePlants)) {
    throw new Error("Invalid plants data: expected a plants array.");
  }
  return sourcePlants.map(normalizePlant);
}
