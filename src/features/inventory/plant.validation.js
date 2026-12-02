
export function isRequired(value) {
    if (!value) return false;
    console.log(value);

    return value.trim().length > 0;
}

export function isValidQuantity(value) {
    if (value.trim() === "") return false;

    const quantity = Number(value);

    return Number.isInteger(quantity) && quantity >= 0;
}

export function isValidPrice(value) {
    if (value.trim() === "") return false;

    const price = Number(value);

    return Number.isFinite(price) && price > 0;
}

export function isValidImageUrl(value) {
    if (value.trim() === "") return true;

    try {
        const url = new URL(value);

        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
}

export function validatePlantForm(data) {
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

const data = {
    nom: "Menthe verte",
    nom_scientifique: "Mentha spicata",
    categorie: "aromatique",
    exposition: "mi-ombre",
    quantite: "8",
    prix_unitaire: "ccc",
    image_url: "",
};


// just testinn ...
const errors = validatePlantForm(data);
console.log(errors);
console.log(hasNoErrors(errors)); 