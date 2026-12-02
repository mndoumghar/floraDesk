
export function renderStats(elements, stats) {
  elements.referenceCount.textContent = stats.referenceCount;

  elements.totalQuantity.textContent = stats.totalQuantity;

  elements.totalValue.textContent =
    new Intl.NumberFormat("fr-FR").format(stats.totalValue);
}

