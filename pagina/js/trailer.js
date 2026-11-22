// Videos de YouTube de fachada: miniatura local y botón. El iframe de youtube-nocookie se inserta solo al pulsar; antes del
// clic la página no hace ninguna petición a YouTube. El video cambia con el idioma.
// Cada figura lleva data-yt-es y data-yt-en (IDs del video) y data-yt-titulo-es y data-yt-titulo-en; su botón es a.jugar.
// Lo usan el tráiler de Inicio y los videos de Novedades.
import { idioma, alCambiar } from "./idioma.js";

function fachada(figura) {
  const boton = figura.querySelector("a.jugar");
  if (!boton) return;
  let marco = null, idiomaCargado = null;
  function quitar() {
    if (marco) { marco.remove(); marco = null; }
    idiomaCargado = null;
    figura.classList.remove("reproduciendo");
  }
  function poner() {
    const l = idioma();
    marco = document.createElement("iframe");
    marco.src = `https://www.youtube-nocookie.com/embed/${figura.dataset[l === "en" ? "ytEn" : "ytEs"]}?autoplay=1&rel=0`;
    marco.title = figura.dataset[l === "en" ? "ytTituloEn" : "ytTituloEs"] || "YouTube";
    marco.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    marco.allowFullscreen = true;
    marco.referrerPolicy = "strict-origin-when-cross-origin";
    figura.append(marco);
    figura.classList.add("reproduciendo");
    idiomaCargado = l;
  }
  // El botón es un enlace a YouTube: sin JavaScript (o abierta desde el disco, donde los módulos no corren)
  // abre el video allá; con JavaScript se queda en la página y lo reproduce aquí.
  boton.addEventListener("click", (e) => { e.preventDefault(); poner(); });
  boton.addEventListener("keydown", (e) => { if (e.key === " ") { e.preventDefault(); poner(); } });
  // Al cambiar de idioma con el video cargado, vuelve la fachada del otro idioma.
  alCambiar(() => { if (marco && idiomaCargado !== idioma()) quitar(); });
}

document.querySelectorAll("figure[data-yt-es]").forEach(fachada);
