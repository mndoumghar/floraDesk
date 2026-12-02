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
