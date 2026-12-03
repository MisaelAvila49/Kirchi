// Botón de tema (claro por omisión, oscuro si se elige) y capturas en cuatro variantes: cada <img data-img="nombre">
// toma img/c/nombre-es.webp, img/c/nombre-en.webp, img/o/nombre-es.webp o img/o/nombre-en.webp según el tema y el idioma.
import { alCambiar, idioma } from "./idioma.js";

const raiz = document.documentElement;
const boton = document.getElementById("tema");
// Las rutas salen de la raíz del sitio (la carpeta de arriba de js/), para que valgan también en /en/.
const SITIO = new URL("../", import.meta.url);
const ruta = (r) => new URL(r, SITIO).href;

function imagenes() {
  const t = raiz.dataset.tema === "oscuro" ? "o" : "c", l = idioma();
  document.querySelectorAll("img[data-img]").forEach((img) => {
    const s = ruta(`img/${t}/${img.dataset.img}-${l}.webp`);
    if (img.src !== s) img.setAttribute("src", s);
  });
  // Videos con variante de tema (<video data-vid="nombre">): videos/c|o/nombre-es|en.mp4 y su póster .webp.
  document.querySelectorAll("video[data-vid]").forEach((v) => {
    const base = ruta(`videos/${t}/${v.dataset.vid}-${l}`);
    if (v.src === `${base}.mp4`) return;
    const sonaba = !v.paused;
    v.setAttribute("poster", `${base}.webp`);
    v.setAttribute("src", `${base}.mp4`);
    if (sonaba) { v.load(); v.play().catch(() => {}); }
  });
}

function poner(tema, guardar) {
  raiz.dataset.tema = tema;
  if (boton) boton.setAttribute("aria-pressed", String(tema === "oscuro"));
  if (guardar) { try { localStorage.setItem("kirchi-tema", tema); } catch (e) {} }
  imagenes();
}

if (boton) boton.addEventListener("click", () => poner(raiz.dataset.tema === "oscuro" ? "claro" : "oscuro", true));
alCambiar(imagenes);
poner(raiz.dataset.tema === "oscuro" ? "oscuro" : "claro", false);
