// Serveur de test (sans dépendance) : node serveur.js donnees.json
import http from "node:http";
import fs from "node:fs";
import crypto from "node:crypto";
const PORT = 3001;
const ORIGINE = "http://localhost:5173";
const MOT_DE_PASSE = "react2026";
const fichier = process.argv[2] || "donnees.json";
const ressource = JSON.parse(fs.readFileSync(fichier, "utf8"));
const nom = Object.keys(ressource)[0];
const lignes = ressource[nom];
const tokens = new Set();
function repondre(res, statut, corps) {
  res.writeHead(statut, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": ORIGINE,
    "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  });
  res.end(corps === undefined ? "" : JSON.stringify(corps));
}
// Réponse GET avec ETag : 304 si le client possède déjà la bonne version
function repondreAvecCache(req, res, corps) {
  const texte = JSON.stringify(corps);
  const empreinte = crypto.createHash("sha1").update(texte).digest("hex");
  const etag = '"' + empreinte.slice(0, 16) + '"';
  const entetes = {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": ORIGINE,
    ETag: etag,
    "Cache-Control": "no-cache",
  };
  if (req.headers["if-none-match"] === etag) {
    console.log(" -> 304 (inchangé)");
    res.writeHead(304, entetes);
    return res.end();
  }
  res.writeHead(200, entetes);
  res.end(texte);
}
function lireCorps(req) {
  return new Promise((resolve) => {
    let texte = "";
    req.on("data", (morceau) => (texte += morceau));
    req.on("end", () => {
      try {
        resolve(JSON.parse(texte || "{}"));
      } catch {
        resolve(null);
      }
    });
  });
}
const serveur = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const morceaux = url.pathname.split("/").filter(Boolean);
  console.log(req.method, url.pathname + url.search);
  if (req.method === "OPTIONS") return repondre(res, 204);
  await new Promise((r) => setTimeout(r, 300));
  if (morceaux[0] !== "api")
    return repondre(res, 404, { message: "Introuvable" });
  if (morceaux[1] === "login" && req.method === "POST") {
    const corps = await lireCorps(req);
    if (!corps || !corps.nom || corps.motDePasse !== MOT_DE_PASSE) {
      return repondre(res, 401, { message: "Identifiants incorrects" });
    }
    const token = crypto.randomUUID();
    tokens.add(token);
    return repondre(res, 200, { token, nom: corps.nom });
  }
  const entete = req.headers.authorization || "";
  if (!tokens.has(entete.replace("Bearer ", ""))) {
    return repondre(res, 401, { message: "Non authentifié" });
  }
  if (morceaux[1] !== nom) {
    return repondre(res, 404, { message: "Ressource inconnue" });
  }
  if (url.searchParams.get("erreur") === "500") {
    return repondre(res, 500, { message: "Erreur interne du serveur" });
  }
  const id = morceaux[2];
  const ligne = lignes.find((l) => l.id === id);
  if (req.method === "GET" && !id) return repondreAvecCache(req, res, lignes);
  if (req.method === "GET") {
    if (!ligne) return repondre(res, 404, { message: "Introuvable" });
    return repondreAvecCache(req, res, ligne);
  }
  if (req.method === "POST") {
    const corps = await lireCorps(req);
    if (!corps || !corps.titre || String(corps.titre).trim() === "") {
      return repondre(res, 400, { message: "Le titre est obligatoire" });
    }
    const prefixe = lignes[0].id.split("-")[0];
    const max = Math.max(...lignes.map((l) => Number(l.id.split("-")[1])));
    const id = `${prefixe}-${max + 1}`;
    const nouvelle = { ...corps, id, cree_le: new Date().toISOString() };
    lignes.unshift(nouvelle);
    return repondre(res, 201, nouvelle);
  }
  if (!ligne) return repondre(res, 404, { message: "Introuvable" });
  if (req.method === "PATCH") {
    Object.assign(ligne, await lireCorps(req));
    return repondre(res, 200, ligne);
  }
  if (req.method === "DELETE") {
    lignes.splice(lignes.indexOf(ligne), 1);
    return repondre(res, 204);
  }
  return repondre(res, 405, { message: "Méthode non autorisée" });
});
serveur.listen(PORT, () =>
  console.log(`API de test sur http://localhost:${PORT}`),
);
