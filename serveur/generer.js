// Génère un fichier de données volumineux, par exemple :
// node generer.js taches 2000 > donnees-taches-2000.json
import fs from "node:fs";
const [type, nombre] = [process.argv[2], Number(process.argv[3])];
let graine = 5;
function hasard() {
  graine = (graine * 16807) % 2147483647;
  return graine / 2147483647;
}
const choisir = (liste) => liste[Math.floor(hasard() * liste.length)];
const jour = () => String(1 + Math.floor(hasard() * 12)).padStart(2, "0");
const fichier = `donnees-${type === "taches" ? "taches" : "signalements"}.json`;
const modeles = JSON.parse(fs.readFileSync(fichier, "utf8"));
const nom = Object.keys(modeles)[0];
const lignes = modeles[nom];
for (let i = lignes.length + 1; i <= nombre; i++) {
  if (type === "taches") {
    lignes.push({
      id: "T-" + i,
      titre:
        choisir(["Réviser", "Préparer", "Ranger", "Appeler", "Corriger"]) +
        " " +
        choisir(["le rapport", "le projet", "la cuisine"]) +
        " (" +
        i +
        ")",
      categorie: choisir(["Études", "Maison", "Travail", "Sport", "Loisirs"]),
      statut: choisir(["À faire", "En cours", "Terminée"]),
      duree_heures: 1 + Math.floor(hasard() * 6),
      important: hasard() < 0.2,
      cree_le: "2026-11-" + jour() + "T08:30:00Z",
    });
  } else {
    lignes.push({
      id: "SIG-" + (1000 + i),
      titre:
        choisir(["Nid-de-poule", "Lampadaire éteint", "Dépôt sauvage"]) +
        " secteur " +
        i,
      categorie: choisir(["Voirie", "Éclairage", "Propreté", "Espaces verts"]),
      quartier: choisir(["Centre-ville", "Quartier Gare", "Les Hauts", "Port"]),
      statut: choisir(["Nouveau", "En cours", "Résolu"]),
      urgent: hasard() < 0.15,
      a_photo: hasard() < 0.5,
      signale_le: "2026-11-" + jour() + "T09:00:00Z",
      description: "Signalement généré pour les tests de performance.",
    });
  }
}
console.log(JSON.stringify({ [nom]: lignes }));
