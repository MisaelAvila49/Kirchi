// Direcciones limpias para las secciones de Inicio: kirchi.app/funciones en vez de kirchi.app/#uso. Solo corre en Inicio y sus copias.
// Cada dirección es una copia de la principal (la genera scripts/pagina-idiomas.mjs) con data-seccion; al abrirla se baja a su sección.
// Dentro de la página, los enlaces a esas direcciones bajan sin recargar y cambian la dirección con history.pushState.
// Los enlaces viejos con # siguen funcionando: los de una sección de Inicio se cambian a la dirección limpia y los de lo que
// ahora es otra página (#descargas, #participa, #sugerir, #apoyar) llevan a esa página.
// Novedades, Descargar, Sugerencias y Apoya son páginas propias: sus enlaces navegan como cualquier otro.
// Desde el Inicio nuevo (3 dic 2026) /funciones baja al recorrido del 555 y /versiones es una copia de Novedades que baja a
// «Cómo ha crecido Kirchi» (js/seccion.js); los # viejos de esas secciones (#uso, #crecimiento) llevan a esas direcciones.
const en = document.documentElement.lang === 'en';
const RUTAS = en
  ? { '': 'inicio', trailer: 'trailer-sec', features: 'recorrido' }
  : { '': 'inicio', trailer: 'trailer-sec', funciones: 'recorrido' };
const DE_SECCION = Object.fromEntries(Object.entries(RUTAS).map(([r, id]) => [id, r]));
const MUDADAS = en
  ? { descargas: 'download', windows: 'download#windows', macos: 'download#macos', linux: 'download#linux', participa: 'suggestions', sugerir: 'suggestions', apoyar: 'support', uso: 'features', crecimiento: 'versions' }
  : { descargas: 'descargar', windows: 'descargar#windows', macos: 'descargar#macos', linux: 'descargar#linux', participa: 'sugerencias', sugerir: 'sugerencias', apoyar: 'apoyar', uso: 'funciones', crecimiento: 'versiones' };
if (MUDADAS[location.hash.slice(1)]) location.replace(location.pathname.replace(/[^/]*$/, '') + MUDADAS[location.hash.slice(1)]);
const REDUCIR = matchMedia('(prefers-reduced-motion: reduce)');

const ultimo = (ruta) => ruta.replace(/\/$/, '').split('/').pop().replace(/\.html$/, '').replace(/^index$/, '');
const carpeta = (u) => u.pathname.replace(/[^/]*$/, '');

// Lleva a la sección. Otro módulo puede encargarse de una sección (el recorrido de Versiones) cancelando el evento kirchi:ir.
function ir(id, suave) {
  const libre = dispatchEvent(new CustomEvent('kirchi:ir', { cancelable: true, detail: { id, suave } }));
  if (!libre) return;
  const comportamiento = suave && !REDUCIR.matches ? 'smooth' : 'auto';
  const el = document.getElementById(id);
  if (id === 'inicio' || !el) scrollTo({ top: 0, behavior: comportamiento });
  else el.scrollIntoView({ behavior: comportamiento, block: 'start' });
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || a.target || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || carpeta(u) !== carpeta(location) || u.hash) return;
  const id = RUTAS[ultimo(u.pathname)];
  if (!id || (id !== 'inicio' && !document.getElementById(id))) return;
  e.preventDefault();
  ir(id, true);
  if (u.pathname !== location.pathname) history.pushState(null, '', u.pathname);
});

// Al ir atrás o adelante, la sección la pone este script; si el navegador también restaurara su posición, las dos chocan.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
addEventListener('popstate', () => { const id = RUTAS[ultimo(location.pathname)]; if (id) ir(id, true); });

// Enlace viejo con # (kirchi.app/#uso): se queda donde el navegador ya bajó y la dirección pasa a la limpia.
function limpiarHash() {
  const viejo = location.hash.slice(1);
  if (viejo && DE_SECCION[viejo] !== undefined) history.replaceState(null, '', carpeta(location) + DE_SECCION[viejo]);
}
const hashInicial = location.hash.slice(1);
limpiarHash();
addEventListener('hashchange', limpiarHash);

// Copia de una sección (kirchi.app/funciones): baja a ella al abrir y otra vez cuando ya cargaron imágenes y fuentes,
// mientras la persona no se haya movido por su cuenta.
// Lo mismo con un enlace viejo con #, que ya perdió el # y el navegador dejó de seguir.
const inicial = document.documentElement.dataset.seccion || (DE_SECCION[hashInicial] !== undefined ? hashInicial : '');
if (inicial && (!location.hash || location.hash === '#' + inicial)) {
  let movio = false;
  const marcar = () => { movio = true; };
  ir(inicial, false);
  addEventListener('wheel', marcar, { once: true, passive: true });
  addEventListener('touchstart', marcar, { once: true, passive: true });
  addEventListener('keydown', marcar, { once: true });
  const otraVez = () => { if (!movio) ir(inicial, false); };
  if (document.readyState === 'complete') requestAnimationFrame(otraVez); else addEventListener('load', otraVez, { once: true });
  if (document.fonts) document.fonts.ready.then(otraVez);
}

// Marca la sección de Inicio que se está viendo en los enlaces de sección que haya dentro de la página ([data-secciones] a), nunca en
// la barra, que marca la página con aria-current="page". La sección es la que cruza una línea cerca del tercio superior de la ventana,
// bajo la cabecera, y se marca con aria-current="location". Solo la marca: la dirección cambia únicamente al hacer clic.
// Un IntersectionObserver vigila una franja de 2 px en esa línea; se rearma al cambiar el tamaño de la ventana o de la cabecera.
(function () {
  const enlaces = [...document.querySelectorAll("main [data-secciones] a[href]")].map((a) => {
    const u = new URL(a.href, location.href);
    return { a, id: u.origin === location.origin && !u.hash ? RUTAS[ultimo(u.pathname)] : undefined };
  }).filter((x) => x.id && x.id !== "inicio");
  const secciones = [...new Set(enlaces.map((x) => x.id))].map((id) => document.getElementById(id)).filter(Boolean);
  if (!secciones.length) return;
  const cab = document.querySelector(".cab");
  const dentro = new Set();
  function marcar() {
    // Con dos secciones en la franja (borde compartido) manda la de más abajo en el documento.
    const activa = secciones.filter((s) => dentro.has(s)).pop();
    enlaces.forEach(({ a, id }) => { if (activa && activa.id === id) a.setAttribute("aria-current", "location"); else if (a.getAttribute("aria-current") === "location") a.removeAttribute("aria-current"); });
  }
  let io = null;
  function armar() {
    if (io) io.disconnect();
    dentro.clear();
    const c = cab ? cab.offsetHeight : 0;
    const y = Math.round(c + (innerHeight - c) / 3);
    io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) dentro.add(e.target); else dentro.delete(e.target); });
      marcar();
    }, { rootMargin: `-${y}px 0px -${Math.max(0, innerHeight - y - 2)}px 0px` });
    secciones.forEach((s) => io.observe(s));
  }
  addEventListener("resize", armar);
  if (cab) new ResizeObserver(armar).observe(cab);
  armar();
})();
