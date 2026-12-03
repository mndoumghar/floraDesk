
import { h, setChildren } from "vanilla-dom-kit";
export function renderStats(elements, stats) {
  elements.referenceCount.textContent = stats.referenceCount;

  elements.totalQuantity.textContent = stats.totalQuantity;

  elements.totalValue.textContent =
    new Intl.NumberFormat("fr-FR").format(stats.totalValue);
}

export function renderCriticalPlants(elements, plants) {
  const rows = plants.map((plant) => {
    const  li = h("li", {
      className: "critical-row",
    }, [
      h("span", {
        text: plant.nom,
        className: "critical-row-name"
      }),
      h("span", {
        text: `${plant.quantite} unités`,
        className: "critical-row-qty",
      }),
      h("span", {
        className: "tag tag--critical",
        text: "Stock critique"
      })
    ]);
    return li;
  });

    if (rows.length === 0) {
    rows.push(
      h("li", {
        className: "critical-row",
        text: "Aucun stock critique.",
      })
    );
  }
  
  setChildren(elements.list, rows);
  const label = plants.length === 1 ? "plante" : "plantes";
  elements.count.textContent = `${plants.length} ${label}`;

}