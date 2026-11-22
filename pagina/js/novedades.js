// Novedades: filtro por serie (3.x, 2.x, 1.x). Un solo botón activo a la vez; «Todas» muestra las nueve versiones.
// El conteo se anuncia en una región con aria-live. Sin JavaScript se ven todas.
const en = document.documentElement.lang === "en";
const botones = [...document.querySelectorAll(".nv-filtro")];
const tarjetas = [...document.querySelectorAll(".nv[data-serie]")];
const estado = document.getElementById("nv-estado");

function filtrar(serie, anunciar) {
  botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.serie === serie)));
  let n = 0;
  tarjetas.forEach((t) => { const ver = !serie || t.dataset.serie === serie; t.hidden = !ver; if (ver) n++; });
  if (!anunciar) return;
  estado.textContent = serie
    ? (en ? `${n} versions of the ${serie}.x series.` : `${n} versiones de la serie ${serie}.x.`)
    : (en ? `All ${n} versions.` : `Las ${n} versiones.`);
}
botones.forEach((b) => b.addEventListener("click", () => filtrar(b.dataset.serie, true)));
filtrar("", false);
