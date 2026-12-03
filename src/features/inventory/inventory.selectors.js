export const CRITICAL_STOCK_THRESHOLD = 5;
export function getStats(plants) {  
  return plants.reduce(
    (stats, plant) => {
      stats.referenceCount++;
      stats.totalQuantity += plant.quantite;
      stats.totalValue += plant.quantite * plant.prix;

      return stats;
    },

    {
      referenceCount: 0,
      totalQuantity: 0,
      totalValue: 0,
    }
  );
}

export function isCritical(plant) {
  return plant.quantite <= CRITICAL_STOCK_THRESHOLD;
}

export function getCriticalPlants(plants) {
  return plants.filter(isCritical);
}


function normalize(value) {
  return String(value ?? "").trim().toLocaleLowerCase("fr");
}

export function getVisiblePlants(plants, filters = {}) {
  const {
    searchTerm = "",
    category = "toutes",
    sortBy = "none",
  } = filters;

  const query = normalize(searchTerm);
  const selectedCategory = normalize(category);

  const visiblePlants = plants.filter((plant) => {
    const name = normalize(plant.nom);
    const scientificName = normalize(plant.nomScientifique);
    const plantCategory = normalize(plant.categorie);

    const matchesSearch =
      name.includes(query) ||
      scientificName.includes(query);

    const matchesCategory =
      selectedCategory === "toutes" ||
      plantCategory === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const sortFunctions = {
    "name-asc": (a, b) =>
      a.nom.localeCompare(b.nom, "fr"),

    "name-desc": (a, b) =>
      b.nom.localeCompare(a.nom, "fr"),

    "quantity-asc": (a, b) =>
      Number(a.quantite) - Number(b.quantite),

    "quantity-desc": (a, b) =>
      Number(b.quantite) - Number(a.quantite),

    "price-asc": (a, b) =>
      Number(a.prix) - Number(b.prix),

    "price-desc": (a, b) =>
      Number(b.prix) - Number(a.prix),
  };

  const compare = sortFunctions[sortBy];

  if (compare) {
    visiblePlants.sort(compare);
  }

  return visiblePlants;
}

