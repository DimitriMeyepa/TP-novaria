export function depuisApi(signalement) {
  return {
    id: signalement.id,
    titre: signalement.titre,
    categorie: signalement.categorie,
    quartier: signalement.quartier,
    statut: signalement.statut,
    urgent: signalement.urgent,
    photo: signalement.a_photo,
    description: signalement.description,
    signaleLe: new Date(signalement.signale_le).toLocaleDateString('fr-FR'),
  }
}

export function versApi(signalement) {
  return {
    titre: signalement.titre,
    categorie: signalement.categorie,
    quartier: signalement.quartier,
    statut: signalement.statut,
    urgent: signalement.urgent,
    a_photo: signalement.photo,
    description: signalement.description,
    signale_le: new Date().toISOString(),
  }
}