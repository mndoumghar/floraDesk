
import { h, setChildren } from "vanilla-dom-kit";

const CATEGORIES = {
  ornementale: {
  label: "Plante ornementale",
  className: "cat-ornementale",
},

  aromatique: {
    label: "Aromatique",
    className: "cat-aromatique",
  },
  succulente: {
    label: "Succulente",
    className: "cat-succulente",
  },
  interieur: {
    label: "Intérieur",
    className: "cat-interieur",
  },
  "arbre-fruitier": {
    label: "Arbre fruitier",
    className: "cat-arbre",
  },
};

const EXPOSITIONS = {
  soleil: "Soleil",
  "soleil-indirect": "Soleil indirect",
  "mi-ombre": "Mi-ombre",
  "lumiere-indirecte": "Lumière indirecte",
  ombre: "Ombre",
};

function createPlantIcon() {
  const namespace = "http://www.w3.org/2000/svg";

  const svg = document.createElementNS(namespace, "svg");

  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const paths = [
    "M12 21s-7-4.5-7-11a7 7 0 0 1 14 0c0 6.5-7 11-7 11z",
    "M12 21V9",
  ];

  paths.forEach((d) => {
    const path = document.createElementNS(namespace, "path");
    path.setAttribute("d", d);
    svg.append(path);
  });

  return svg;
}

function createPlantMeta(label, value) {
  return h("div", {}, [
    h("dt", { text: label }),
    h("dd", { text: value }),
  ]);
}

function createPlantVisual(plant, category) {
  const visual = h("div", {
    className: `plant-visual ${category.className}`,
  }, createPlantIcon());

  if (!plant.image) {
    visual.setAttribute("aria-hidden", "true");
    return visual;
  }

  let imageUrl;

  try {
    imageUrl = new URL(plant.image);

    if (!["http:", "https:"].includes(imageUrl.protocol)) {
      return visual;
    }
  } catch {
    return visual;
  }

  const image = h("img", {
    className: "plant-image",
    src: imageUrl.href,
    alt: plant.nom,
    loading: "lazy",
  });

  image.addEventListener("error", () => {
    image.remove();
    visual.replaceChildren(createPlantIcon());
  }, { once: true });

     visual.replaceChildren(image);



  return visual;
}


function createPlantCard(plant) {
  const category = CATEGORIES[plant.categorie] ?? {
    label: plant.categorie,
    className: "",
  };

  const exposure =
    EXPOSITIONS[plant.exposition] ?? plant.exposition;

  const meta = [
    ["Exposition", exposure],
    ["Quantité", `${plant.quantite} unités`],
    ["Prix unitaire", `${plant.prix} DH`],
  ].map(([label, value]) => createPlantMeta(label, value));

  
  const overlayTopChildren = [];

  if (plant.quantite <= 5) {
    overlayTopChildren.push(
      h("span", {
        className: "tag tag--critical plant-critical-badge",
        text: "Stock critique",
      })
    );
  }

  const overlayContent = h("div", {
    className: "plant-card__overlay-content",
  }, [
    h("span", {
      className: "plant-category-pill",
      text: category.label,
    }),
    h("h3", {
      className: "plant-name",
      text: plant.nom,
    }),
    h("p", {
      className: "plant-scientific",
      text: plant.nomScientifique,
    }),
  ]);

  const overlay = h("div", {
    className: "plant-card__overlay",
  }, [
    h("div", {
      className: "plant-card__overlay-top",
    }, overlayTopChildren),
    overlayContent,
  ]);

  const media = h("div", {
    className: "plant-card__media",
  }, [
    createPlantVisual(plant, category),
    overlay,
  ]);

  const body = h("div", {
    className: "plant-body",
  }, [
    h("dl", {
      className: "plant-meta",
    }, meta),
  ]);

  const actions = h("div", {
    className: "plant-actions",
  }, [
    h("button", {
      type: "button",
      className: "btn btn--sm btn--soft-primary",
      dataset: { action: "edit" },
      "aria-label": `Modifier ${plant.nom}`,
    }, "Modifier"),

    h("button", {
      type: "button",
      className: "btn btn--sm btn--soft-danger",
      dataset: { action: "delete" },
      "aria-label": `Supprimer ${plant.nom}`,
    }, "Supprimer"),
  ]);

  return h("article", {
    className: "plant-card",
    role: "listitem",
    dataset: {
      plantId: plant.id,
    },
  }, [
    media,
    body,
    actions,
  ]);
}



export function renderPlants(
  container,
  plants,
  { isInventoryEmpty = false } = {}
) {
  if (!container) return;

  if (plants.length === 0) {
    const message = isInventoryEmpty
      ? "Your inventory is empty. Add your first plant."
      : "No plants match your search or filters.";

    const emptyState = h("div", {
      className: "inventory-empty-state",
      role: "listitem",
    }, [
      h("p", {
        role: "status",
        text: message,
      }),
    ]);

    setChildren(container, [emptyState]);
    return;
  }

  const cards = plants.map(createPlantCard);

  setChildren(container, cards);
}
