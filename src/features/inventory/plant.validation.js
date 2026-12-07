
function toText(value) {
  return String(value ?? "");
}

export function isRequired(value) {
  return toText(value).trim().length > 0;
}

export function isValidQuantity(value) {
  const input = toText(value).trim();

  if (input === "") return false;

  const quantity = Number(input);

  return Number.isSafeInteger(quantity) && quantity >= 0;
}

export function isValidPrice(value) {
  const input = toText(value).trim();

  if (input === "") return false;

  const price = Number(input);

  return Number.isFinite(price) && price > 0;
}

export function isValidImageUrl(value) {
  const input = toText(value).trim();

  if (input === "") return true;

  try {
    const url = new URL(input);

    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

export function validatePlantForm(data = {}) {
  return {
    nom: isRequired(data.nom)
      ? ""
      : "Veuillez saisir le nom de la plante.",

    nom_scientifique: isRequired(data.nom_scientifique)
      ? ""
      : "Veuillez saisir le nom scientifique.",

    categorie: isRequired(data.categorie)
      ? ""
      : "Veuillez choisir une catégorie.",

    exposition: isRequired(data.exposition)
      ? ""
      : "Veuillez choisir une exposition.",

    quantite: isValidQuantity(data.quantite)
      ? ""
      : "Veuillez saisir une quantité valide.",

    prix_unitaire: isValidPrice(data.prix_unitaire)
      ? ""
      : "Veuillez saisir un prix valide.",

    image_url: isValidImageUrl(data.image_url)
      ? ""
      : "Veuillez saisir une URL d'image valide.",
  };
}

export function hasNoErrors(errors) {
  return Object.values(errors).every(
    (error) => error === ""
  );
}
