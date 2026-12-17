import { requete } from "./api.js";
import { depuisApi, versApi } from "./adaptateurs.js";

export async function recupererSignalements() {
    const signalements = await requete("/api/signalements")
    return signalements.map(depuisApi)
}

export async function creerSignalement(signalement) {
    const signalementCree = await requete("/api/signalements", {
        method: "POST",
        body: JSON.stringify(versApi(signalement)),
    });
    return depuisApi(signalementCree);
}

export async function modifierStatus(id, statut) {
    const statusModifie = await requete(`/api/signalements/` + id, {
        method: "PATCH",
        body: JSON.stringify({ statut }),
    })
    return depuisApi(statusModifie)
}