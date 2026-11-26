// Apre e chiude il menu laterale
const bottone = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");

function impostaMenu(aperto) {
  menu.classList.toggle("aperto", aperto);
  overlay.classList.toggle("aperto", aperto);
  bottone.classList.toggle("aperto", aperto);
  bottone.setAttribute("aria-expanded", aperto);
  bottone.setAttribute("aria-label", aperto ? "Chiudi il menu" : "Apri il menu");
}

bottone.addEventListener("click", () => impostaMenu(!menu.classList.contains("aperto")));
overlay.addEventListener("click", () => impostaMenu(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") impostaMenu(false); });
