import { requete } from "./api.js";

export function connexion(nom, motDePasse) {
  return requete("/auth/login", {
    method: "POST",
    body: JSON.stringify({ nom, motDePasse }),
  });
}