const PLANTS_URL = `${import.meta.env.BASE_URL}data/plants.json`;

export async function getPlants() {
    let response;

    try {
        response = await fetch(PLANTS_URL);
    } catch (error) {
        throw new Error(
            "unable to connect while loading plants.",
            { cause: error }
        );
    }

    if (!response.ok) {
        throw new Error(
            `failed to laod plants: HTTP ${response.status}`
        )
    }

    let plants;

    try {
        plants = await response.json();

    } catch (error) {
        throw new Error(
            "invalid json receeved from plants repository",
            { cause: error }
        );
    }

    return plants;
}