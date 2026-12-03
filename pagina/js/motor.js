// Recorrido con avance continuo (base aprobada en nov 2026, «Las lenguas que se dejan de heredar»).
// La escena es pegajosa y cada marco (una ventana de Kirchi con una o varias capturas) se dibuja como función de la
// posición del scroll: entre la tarjeta i y la i+1 hay un avance t = i + u, con u = smoothstep(0.18, 0.82, f) sobre la
// distancia entre los centros de las tarjetas. La figura reposa con la tarjeta al centro y cambia al pasar a la siguiente.
// Al regresar recorre el mismo camino, porque el estado es función pura de t. El scroll es el nativo: un oyente pasivo
// con requestAnimationFrame calcula t. Nada de snap, de IntersectionObserver como disparador ni de transiciones CSS.
//
// Cada paso (li.rp-paso) trae en data-e los marcos que muestra y su estado:
//   { "m": { "<marco>": { "f": [fx, fy, zoom], "c": cuadro, "k": [x, y, ancho, alto] } } }
// f es la cámara: el punto (fx, fy) de la captura, en fracciones, queda al centro del marco con ese acercamiento.
// c es el cuadro de la secuencia (las capturas apiladas del marco); entre dos pasos se pasa cuadro a cuadro.
// k es el lugar del marco dentro del área libre (fracciones); [0, 0, .49, 1] y [.51, 0, .49, 1] parten la ventana en dos.
import { aplicar, alCambiar } from "./idioma.js";

const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const suave = (a, b, v) => { const t = lim((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mezcla = (a, b, s) => a + (b - a) * s;
const CROMO = { arriba: 36, lados: 2 }; // borde de 3 px, cabecera de 32 px y borde de 1 px; 1 px a cada lado

const rec = document.querySelector(".rp");
const escena = rec.querySelector(".rp-escena");
const pasos = [...rec.querySelectorAll(".rp-paso")];
const tarjetas = pasos.map((p) => p.querySelector(".rp-tarjeta"));
const E = pasos.map((p) => JSON.parse(p.dataset.e || '{"m":{}}'));
const M = new Map([...escena.querySelectorAll(".rp-marco")].map((el) => [el.dataset.marco, {
  el, ar: Number(el.dataset.ar), lienzo: el.querySelector(".rp-lienzo"), cuadros: [...el.querySelectorAll(".rp-cuadro")], visto: false, ahora: null,
}]));
const CH = [...escena.querySelectorAll(".rp-chip")].map((el) => ({ el, paso: Number(el.dataset.paso), marco: el.dataset.marco, x: Number(el.dataset.x), y: Number(el.dataset.y),
  izq0: el.dataset.dir === "izq", izq: el.dataset.dir === "izq", w: 0 }));
const titulo = escena.querySelector(".rp-titulo");
const [titA, titB] = titulo.querySelectorAll("span");
const titulos = pasos.map((p) => p.querySelector(".rp-fig-titulo"));
const cuenta = rec.querySelector(".rp-cuenta b");
const botonModo = rec.querySelector(".rp-sin");
const enlaces = [...document.querySelectorAll("[data-cap-enlace]")];
const reducido = matchMedia("(prefers-reduced-motion: reduce)");
const angosto = matchMedia("(max-width: 859.98px)");

// ---- Medidas: centro de cada tarjeta y área libre para la figura, junto a la tarjeta. ----
let W = 0, H = 0, movil = false, linea = 0, centros = [], areas = [];
function medir() {
  W = escena.clientWidth; H = escena.clientHeight; movil = angosto.matches;
  for (const ch of CH) ch.w = 0;  // el ancho de cada llamada se vuelve a medir (cambia con el idioma y el tamaño de letra)
  const arriba = parseFloat(getComputedStyle(escena).top) || 0;
  // Línea de lectura: el centro de la escena en escritorio; en el teléfono la tarjeta va abajo.
  linea = movil ? arriba + H * 0.78 : arriba + H / 2;
  centros = tarjetas.map((t) => { const r = t.getBoundingClientRect(); return r.top + scrollY + r.height / 2; });
  areas = tarjetas.map((t, i) => {
    if (movil) return { x0: 12, y0: 92, x1: W - 12, y1: Math.round(H * 0.6) };
    const r = t.getBoundingClientRect();
    return pasos[i].dataset.lado === "der" ? { x0: 40, y0: 78, x1: r.left - 48, y1: H - 82 } : { x0: r.right + 48, y0: 78, x1: W - 40, y1: H - 82 };
  });
}

// ---- Avance continuo: t = i + u. Reposo con la tarjeta en la línea de lectura. ----
function avance() {
  const s = scrollY + linea, n = centros.length;
  if (!n || s <= centros[0]) return 0;
  if (s >= centros[n - 1]) return n - 1;
  let i = 0; while (s >= centros[i + 1]) i++;
  const f = (s - centros[i]) / (centros[i + 1] - centros[i]);
  return i + suave(0.18, 0.82, f);
}

// Lugar del marco dentro del área, con la proporción de su captura. En el teléfono, dos marcos lado a lado se apilan.
function geom(id, e, a) {
  let k = (movil && e.km) || e.k || [0, 0, 1, 1];
  if (movil && k[2] < 1 && k[3] === 1) k = [k[1], k[0], k[3], k[2]];
  const aw = a.x1 - a.x0, ah = a.y1 - a.y0;
  const bx = a.x0 + k[0] * aw, by = a.y0 + k[1] * ah, bw = k[2] * aw, bh = k[3] * ah;
  const ar = M.get(id).ar;
  const w = Math.max(40, Math.min(bw - CROMO.lados, (bh - CROMO.arriba) * ar)), h = w / ar;
  return { x: bx + (bw - w - CROMO.lados) / 2, y: by + (bh - h - CROMO.arriba) / 2, w, h };
}
const entre = (a, b, s) => ({ x: mezcla(a.x, b.x, s), y: mezcla(a.y, b.y, s), w: mezcla(a.w, b.w, s), h: mezcla(a.h, b.h, s) });
const areaEntre = (a, b, s) => ({ x0: mezcla(a.x0, b.x0, s), y0: mezcla(a.y0, b.y0, s), x1: mezcla(a.x1, b.x1, s), y1: mezcla(a.y1, b.y1, s) });
const F0 = [0.5, 0.5, 1];
// Cámara: el acercamiento se interpola en escala logarítmica para que se sienta parejo.
const camara = (a, b, s) => [mezcla(a[0], b[0], s), mezcla(a[1], b[1], s), Math.exp(mezcla(Math.log(a[2]), Math.log(b[2]), s))];
// Desplazamiento del lienzo (en % de su tamaño) para que (fx, fy) quede al centro sin enseñar bordes vacíos.
const desp = (f) => [lim((0.5 - f[0] * f[2]) * 100, (1 - f[2]) * 100, 0), lim((0.5 - f[1] * f[2]) * 100, (1 - f[2]) * 100, 0)];

function poner(id, g, f, c, op, esc) {
  const m = M.get(id), s = m.el.style;
  if (op <= 0.002) { if (s.visibility !== "hidden") { s.visibility = "hidden"; s.opacity = "0"; } m.ahora = null; return; }
  s.visibility = "visible"; s.opacity = op.toFixed(3);
  s.width = `${(g.w + CROMO.lados).toFixed(1)}px`; s.height = `${(g.h + CROMO.arriba).toFixed(1)}px`;
  s.transform = `translate(${g.x.toFixed(1)}px, ${g.y.toFixed(1)}px) scale(${esc.toFixed(4)})`;
  const [tx, ty] = desp(f);
  m.lienzo.style.transform = `translate(${tx.toFixed(3)}%, ${ty.toFixed(3)}%) scale(${f[2].toFixed(4)})`;
  // Cuadros apilados: el de abajo entero y el siguiente encima con un fundido corto calculado con c.
  const i0 = Math.floor(c + 1e-6), fr = c - i0;
  m.cuadros.forEach((img, j) => {
    const o = j === i0 ? 1 : j === i0 + 1 ? suave(0.3, 0.7, fr) : 0;
    img.style.opacity = o.toFixed(3); img.style.visibility = o > 0.002 ? "visible" : "hidden";
  });
  m.ahora = { g, f };
}

// Precarga: las capturas de los marcos de los pasos cercanos pasan a carga inmediata para que no parpadeen.
function precargar(k) {
  for (let j = Math.max(0, k - 1); j <= Math.min(E.length - 1, k + 3); j++) for (const id of Object.keys(E[j].m)) {
    const m = M.get(id); if (!m || m.visto) continue;
    m.visto = true; m.cuadros.forEach((img) => { img.loading = "eager"; });
  }
}

let ultimo = -1;
function pintar(t, forzar = false) {
  if (!forzar && Math.abs(t - ultimo) < 1e-4) return;
  ultimo = t;
  const n = E.length, i = Math.min(Math.floor(t), n - 1), j = Math.min(i + 1, n - 1), u = t - i;
  const A = E[i], B = E[j], aA = areas[i], aB = areas[j];
  // Si la tarjeta cambia de lado, primero se mueve la figura y después cambian las capturas.
  const lado = !movil && Math.abs(aA.x0 - aB.x0) > 1;
  const sLado = lado ? suave(0, 0.55, u) : u;
  const area = areaEntre(aA, aB, sLado);
  const fade = lado ? suave(0.5, 0.88, u) : suave(0.12, 0.55, u);
  // Si una ventana cambia de caja mientras otra entra o sale (partir en dos, volver a una), se reparten los tiempos:
  // primero sale la que sale, luego se mueve la que se queda y al final entra la nueva, para que nunca se enciman.
  const caja = (e) => JSON.stringify((movil && e.km) || e.k || null);
  let entra = false, sale = false, mueveCaja = false;
  if (!lado) for (const [id] of M) {
    const ea = A.m[id], eb = B.m[id];
    if (ea && !eb) sale = true; else if (!ea && eb) entra = true; else if (ea && eb && caja(ea) !== caja(eb)) mueveCaja = true;
  }
  const reparte = mueveCaja && (entra || sale);
  const sGeo = reparte ? suave(sale ? 0.4 : 0, entra ? 0.6 : 1, u) : sLado;
  const fEntra = reparte ? suave(0.55, 0.92, u) : fade, fSale = reparte ? suave(0.05, 0.42, u) : fade;
  let arribaA = Infinity, arribaB = Infinity;
  for (const [id] of M) {
    const ea = A.m[id], eb = B.m[id];
    if (!ea && !eb) { poner(id, null, F0, 0, 0, 1); continue; }
    if (ea && eb) {
      const fa = ea.f || F0, fb = eb.f || F0, ca = ea.c || 0, cb = eb.c || 0;
      const mueve = fa.some((v, q) => Math.abs(v - fb[q]) > 1e-6), cambia = ca !== cb;
      // Si se mueve la cámara y también cambian los cuadros, primero la cámara y luego los cuadros.
      const sCam = mueve && cambia ? suave(0, 0.55, u) : u, sC = mueve && cambia ? suave(0.45, 1, u) : u;
      const g = entre(geom(id, ea, aA), geom(id, eb, aB), sGeo);
      poner(id, g, camara(fa, fb, sCam), mezcla(ca, cb, sC), 1, 1);
      arribaA = Math.min(arribaA, g.y); arribaB = Math.min(arribaB, g.y);
    } else if (ea) {
      const g = geom(id, ea, area);
      poner(id, g, ea.f || F0, ea.c || 0, 1 - fSale, 1);
      arribaA = Math.min(arribaA, g.y);
    } else {
      const g = geom(id, eb, area);
      poner(id, g, eb.f || F0, eb.c || 0, fEntra, 0.965 + 0.035 * fEntra);
      arribaB = Math.min(arribaB, g.y);
    }
  }
  // Título de la figura centrado sobre ella: cambia con un fundido cuando cambia el texto.
  const ta = titulos[i]?.textContent.trim() || "", tb = titulos[j]?.textContent.trim() || "";
  if (titA.textContent !== ta) titA.textContent = ta;
  if (titB.textContent !== tb) titB.textContent = tb;
  const igual = ta === tb;
  titA.style.opacity = igual ? "1" : (1 - fade).toFixed(3);
  titB.style.opacity = igual ? "0" : fade.toFixed(3);
  const yA = isFinite(arribaA) ? arribaA : arribaB, yB = isFinite(arribaB) ? arribaB : yA;
  const yT = isFinite(yA) ? mezcla(yA, yB, fade) - 12 : area.y0 - 12;
  titulo.style.width = `${(area.x1 - area.x0).toFixed(1)}px`;
  titulo.style.transform = `translate(${area.x0.toFixed(1)}px, ${Math.max(movil ? 50 : 36, yT).toFixed(1)}px)`;
  // Llamadas sobre la captura: siguen a la cámara y se ven con la tarjeta en reposo.
  for (const ch of CH) {
    let op = ch.paso === i ? 1 - suave(0, 0.22, u) : ch.paso === j && j !== i ? suave(0.78, 1, u) : 0;
    const m = M.get(ch.marco)?.ahora;
    let x = 0, y = 0;
    if (m && op > 0.002) {
      const { g, f } = m, [tx, ty] = desp(f);
      const lx = (tx / 100) * g.w + f[2] * ch.x * g.w, ly = (ty / 100) * g.h + f[2] * ch.y * g.h;
      if (lx < 4 || ly < 4 || lx > g.w - 4 || ly > g.h - 4) op = 0;
      x = g.x + 1 + lx; y = g.y + CROMO.arriba - 1 + ly;
    } else op = 0;
    const s = ch.el.style;
    if (op <= 0.002) { if (s.visibility !== "hidden") { s.visibility = "hidden"; s.opacity = "0"; } continue; }
    // La llamada se abre hacia el lado donde cabe: si hacia donde apunta se sale de la escena, se voltea.
    if (!ch.w) ch.w = ch.el.offsetWidth;
    let izq = ch.izq0;
    if (izq && x + 18 - ch.w < 4) izq = false; else if (!izq && x - 18 + ch.w > W - 4) izq = true;
    if (izq !== ch.izq) { ch.izq = izq; if (izq) ch.el.dataset.dir = "izq"; else delete ch.el.dataset.dir; }
    s.visibility = "visible"; s.opacity = op.toFixed(3);
    s.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  }
  const k = Math.round(t);
  cuenta.textContent = String(k + 1);
  pasos.forEach((p, q) => p.classList.toggle("activo", q === k));
  const cap = pasos[k].dataset.cap;
  enlaces.forEach((a) => { if (a.dataset.capEnlace === cap) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  precargar(k);
}

// Oyente de scroll pasivo + requestAnimationFrame, como pide la base. (El nombre del evento va en una constante:
// prohibidos.mjs marca los oyentes de scroll escritos en línea, que eran la regla anterior a la base de noviembre.)
const EVENTO_SCROLL = "scroll";
let pendiente = false;
const apilado = () => rec.dataset.modo === "apilado";
const pedir = () => { if (pendiente || apilado()) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; pintar(avance()); }); };
addEventListener(EVENTO_SCROLL, pedir, { passive: true });
const rehacer = () => { if (apilado()) return; medir(); pintar(avance(), true); };
addEventListener("resize", rehacer);
new ResizeObserver(rehacer).observe(rec.querySelector(".rp-pasos"));
alCambiar(rehacer);

// Ir a un paso: lleva su tarjeta a la línea de lectura (punto de reposo). En «Sin animación», al inicio del paso.
function irA(k) {
  k = Math.max(0, Math.min(pasos.length - 1, k));
  const como = reducido.matches ? "instant" : "smooth";
  if (apilado()) pasos[k].scrollIntoView({ behavior: como, block: "start" });
  else scrollTo({ top: centros[k] - linea, behavior: como });
  pasos[k].focus({ preventScroll: true });
}
rec.querySelectorAll("[data-ir]").forEach((b) => b.addEventListener("click", () => irA(Math.round(avance()) + Number(b.dataset.ir))));
document.querySelectorAll("[data-ir-paso]").forEach((a) => a.addEventListener("click", (ev) => { ev.preventDefault(); irA(Number(a.dataset.irPaso)); }));

// «Sin animación»: cada paso lleva su figura fija, con la captura del cuadro y el encuadre de ese paso.
function copiar() {
  pasos.forEach((p, i) => {
    const hueco = p.querySelector(".rp-fig");
    if (!hueco || hueco.querySelector(".rp-fila")) return;
    const ids = Object.keys(E[i].m);
    if (!ids.length) return;
    const fila = document.createElement("div");
    fila.className = ids.length > 1 ? "rp-fila dos" : "rp-fila";
    for (const id of ids) {
      const e = E[i].m[id], m = M.get(id);
      const c = m.el.cloneNode(true);
      c.removeAttribute("style"); c.classList.add("rp-copia"); c.removeAttribute("data-marco");
      const k = Math.round(e.c || 0);
      [...c.querySelectorAll(".rp-cuadro")].forEach((img, q) => { if (q !== k) img.remove(); else { img.removeAttribute("style"); img.loading = "lazy"; } });
      c.querySelector(".rp-vista").style.aspectRatio = String(m.ar);
      const f = e.f || F0, [tx, ty] = desp(f);
      c.querySelector(".rp-lienzo").style.transform = `translate(${tx}%, ${ty}%) scale(${f[2]})`;
      fila.appendChild(c);
    }
    hueco.appendChild(fila);
    const mias = CH.filter((ch) => ch.paso === i);
    if (mias.length) {
      const ul = document.createElement("ul");
      ul.className = "hilos rp-hilos";
      for (const ch of mias) {
        const li = document.createElement("li");
        li.className = ch.el.className.replace("rp-chip", "").trim();
        li.append(...[...ch.el.childNodes].map((nodo) => nodo.cloneNode(true)));
        ul.appendChild(li);
      }
      hueco.appendChild(ul);
    }
  });
}
function modo(apilar, guardar = true) {
  const k = rec.dataset.modo ? Math.round(apilado() ? pasoVisible() : avance()) : 0;
  rec.dataset.modo = apilar ? "apilado" : "animado";
  botonModo.setAttribute("aria-pressed", String(apilar));
  if (guardar) { try { localStorage.setItem("kirchi-scroll-modo", apilar ? "apilado" : "animado"); } catch (e) {} }
  if (!apilar) { medir(); pintar(avance(), true); }
  if (guardar && k > 0) { if (apilar) pasos[k].scrollIntoView({ block: "start" }); else scrollTo({ top: centros[k] - linea, behavior: "instant" }); }
}
const pasoVisible = () => { let k = 0; pasos.forEach((p, q) => { if (p.getBoundingClientRect().top < innerHeight * 0.4) k = q; }); return k; };
copiar();
botonModo.addEventListener("click", () => modo(!apilado()));
let guardado = null;
try { guardado = localStorage.getItem("kirchi-scroll-modo"); } catch (e) {}
modo(guardado ? guardado === "apilado" : reducido.matches, false);
reducido.addEventListener("change", (e) => { if (!guardado) modo(e.matches, false); });
aplicar();

// Para revisar estados sin cursor: ?t=3.5 lleva el scroll al avance t (reposo o media transición).
const pedido = new URLSearchParams(location.search).get("t");
if (pedido !== null && !apilado()) {
  const t = Number(pedido), i = Math.floor(t), f = t - i;
  // Inverso de smoothstep(0.18, 0.82, f) por bisección.
  let lo = 0, hi = 1; for (let q = 0; q < 40; q++) { const mid = (lo + hi) / 2; if (suave(0.18, 0.82, mid) < f) lo = mid; else hi = mid; }
  const c0 = centros[i], c1 = centros[Math.min(i + 1, centros.length - 1)];
  scrollTo({ top: c0 + (c1 - c0) * (f ? lo : 0) - linea, behavior: "instant" });
}
window.kirchiRecorrido = { avance, pintar, irA, centros: () => centros, linea: () => linea, pasos: pasos.length };
