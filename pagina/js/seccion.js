// Dirección limpia de una sección fuera de Inicio (kirchi.app/versiones es una copia de Novedades con data-seccion, la genera
// scripts/pagina-idiomas.mjs): al abrirla baja a su sección, y otra vez cuando ya cargaron imágenes y fuentes, mientras la persona
// no se haya movido por su cuenta. Sin data-seccion no hace nada. En Inicio y sus copias lo hace js/rutas.js.
const id = document.documentElement.dataset.seccion;
const el = id && !location.hash ? document.getElementById(id) : null;
if (el) {
  let movio = false;
  const marcar = () => { movio = true; };
  const ir = () => { if (!movio) el.scrollIntoView({ behavior: "auto", block: "start" }); };
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  ir();
  addEventListener("wheel", marcar, { once: true, passive: true });
  addEventListener("touchstart", marcar, { once: true, passive: true });
  addEventListener("keydown", marcar, { once: true });
  if (document.readyState === "complete") requestAnimationFrame(ir); else addEventListener("load", ir, { once: true });
  if (document.fonts) document.fonts.ready.then(ir);
}
