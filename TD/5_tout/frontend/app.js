// Adresse du backend Flask (port publié avec docker run -p 5001:5000)
const API = window.API_URL;

const valeur = document.getElementById("valeur");
const zoneStatus = document.getElementById("status");
const boutons = document.querySelectorAll("button");

function afficherStatus(texte, classe) {
  zoneStatus.textContent = texte;
  zoneStatus.className = classe || "";
}

// Appelle une route du backend et renvoie le texte de la réponse
async function appeler(route) {
  const reponse = await fetch(API + route);
  if (!reponse.ok) {
    throw new Error(`${route} a répondu ${reponse.status}`);
  }
  return reponse.text();
}

// /cpt renvoie un texte du type "Compteur :, 3!" : on garde seulement le nombre
async function lireCompteur() {
  const texte = await appeler("/cpt");
  const nombre = texte.match(/-?\d+/);
  valeur.textContent = nombre ? nombre[0] : "?";
}

// route = "/incr", "/decr", ou null pour juste relire la valeur
async function action(route) {
  afficherStatus("Chargement…");
  boutons.forEach((b) => (b.disabled = true));
  try {
    if (route) await appeler(route);
    await lireCompteur();
    afficherStatus("OK", "ok");
  } catch (e) {
    // fetch lève une TypeError quand il n'obtient aucune réponse exploitable
    const message = e instanceof TypeError ? "impossible de joindre le backend" : e.message;
    afficherStatus("Erreur : " + message, "erreur");
  } finally {
    boutons.forEach((b) => (b.disabled = false));
  }
}

document.getElementById("btn-incr").addEventListener("click", () => action("/incr"));
document.getElementById("btn-decr").addEventListener("click", () => action("/decr"));
document.getElementById("btn-rafraichir").addEventListener("click", () => action(null));

// Lecture de la valeur au chargement de la page
action(null);
