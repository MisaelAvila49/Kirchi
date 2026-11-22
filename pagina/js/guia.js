// Guía: buscador que filtra en el cliente los seis temas (tarjeta y sección, con sus «Más detalles») y las secciones de la
// consulta rápida. Compara sin acentos ni mayúsculas y pide que aparezcan todas las palabras. Sin JavaScript se ve todo.
// Un enlace a una sección plegada de la consulta rápida (#g-atajos) la abre.
const en = document.documentElement.lang === "en";
const entrada = document.getElementById("g-buscar");
const estado = document.getElementById("g-estado");
const vacio = document.getElementById("g-vacio");
const normal = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Cada tema: su tarjeta y su sección se muestran o se esconden juntas.
const temas = [...document.querySelectorAll(".g-tarjeta[data-buscar]")].map((tarjeta) => {
  const seccion = document.getElementById(tarjeta.dataset.buscar);
  return { partes: [tarjeta, seccion], texto: normal(tarjeta.textContent + " " + (seccion ? seccion.textContent : "")) };
});
const consultas = [...document.querySelectorAll("[data-buscar-item]")].map((d) => {
  const chip = document.querySelector(`.g-chips a[href="#${d.id}"]`);
  return { partes: [d, chip].filter(Boolean), texto: normal(d.textContent + " " + (chip ? chip.textContent : "")) };
});

function filtrar() {
  const palabras = normal(entrada.value).split(/\s+/).filter(Boolean);
  const coincide = (x) => palabras.every((p) => x.texto.includes(p));
  let t = 0, c = 0;
  temas.forEach((x) => { const ver = coincide(x); x.partes.forEach((e) => { if (e) e.hidden = !ver; }); if (ver) t++; });
  consultas.forEach((x) => { const ver = coincide(x); x.partes.forEach((e) => { e.hidden = !ver; }); if (ver) c++; });
  vacio.hidden = !palabras.length || t > 0;
  if (!palabras.length) { estado.textContent = ""; return; }
  if (!t && !c) { estado.textContent = en ? "No matches." : "Ninguna coincidencia."; return; }
  estado.textContent = en
    ? `${t} ${t === 1 ? "topic" : "topics"} and ${c} quick reference ${c === 1 ? "section" : "sections"} match.`
    : `Coinciden ${t} ${t === 1 ? "tema" : "temas"} y ${c} ${c === 1 ? "sección" : "secciones"} de la consulta rápida.`;
}
entrada.addEventListener("input", filtrar);

function abrirDestino() {
  const id = decodeURIComponent(location.hash.slice(1));
  const destino = id && document.getElementById(id);
  if (destino && destino.tagName === "DETAILS") { destino.open = true; destino.scrollIntoView({ block: "start" }); }
}
addEventListener("hashchange", abrirDestino);
abrirDestino();
// Un clic en un chip abre su sección aunque la dirección ya tenga ese mismo #.
document.querySelectorAll(".g-chips a[href^='#']").forEach((a) => a.addEventListener("click", () => {
  const d = document.getElementById(a.hash.slice(1));
  if (d && d.tagName === "DETAILS") d.open = true;
}));
