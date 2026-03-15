/*
  api.js — Toutes les fonctions qui parlent au serveur

  Centraliser les appels API ici c'est une bonne pratique :
  - Si l'URL change → on modifie un seul endroit
  - Le code des composants reste propre
*/

const BASE_URL = "https://gcn-api.onrender.com/api";

/*
  Récupère le token stocké dans localStorage.
  On le sauvegarde après le login pour le
  renvoyer à chaque requête protégée.
*/
function getToken() {
  return localStorage.getItem("jwt_token");
}

/*
  Login — envoie le mot de passe au serveur.
  Retourne true si ok, false si erreur.
*/
export async function login(password) {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    const data = await res.json();

    if (res.ok && data.token) {
      // On sauvegarde le token pour les prochaines requêtes
      localStorage.setItem("jwt_token", data.token);
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

/*
  Logout — supprime le token.
*/
export function logout() {
  localStorage.removeItem("jwt_token");
}

/*
  Récupère les stats de visites.
  Requête protégée → on envoie le token dans le header.
*/
export async function getVisits() {
  try {
    const res = await fetch(`${BASE_URL}/visits`, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });

    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/*
  Enregistre une visite sur le site public.
  Appelé depuis index.html quand quelqu'un visite le site.
*/
export async function trackVisit() {
  try {
    await fetch(`${BASE_URL}/visits/track`, {
      method: "POST",
    });
  } catch {
    // Silencieux — on ne veut pas bloquer le site
  }
}
