// P1 «Novedades»: las dos historias de arriba (4.0 y crecimiento) avanzan con el scroll, no se disparan.
// Motor de la base de scrollytelling (nov 2026): entre el ancla i y la i+1 hay un avance continuo t = i + u, con
// u = smoothstep(0.18, 0.82, f) sobre la distancia entre anclas. La figura reposa con la tarjeta al centro y cambia al pasar
// a la siguiente; al subir recorre el mismo camino porque el estado es función pura de t. Un solo oyente pasivo del scroll
// con requestAnimationFrame. Sin IntersectionObserver, sin snap, sin temporizadores y sin transiciones CSS en lo que se mueve.
// «Sin animación» apila los pasos como figuras fijas; se recuerda en localStorage y está activo por omisión con movimiento reducido.
import { idioma, alCambiar, aplicar, t as texto } from "./idioma.js";

const raiz = document.documentElement;
const REDUCIR = matchMedia("(prefers-reduced-motion: reduce)");
const MOVIL = matchMedia("(max-width: 859px)");
const CLAVE = "kirchi-p1-modo";
const suave = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mezcla = (a, b, u) => a + (b - a) * u;
const en = () => idioma() === "en";
const cab = document.querySelector(".cab");
const cabH = () => (cab ? cab.offsetHeight : 0);
const sonda = document.querySelector(".sonda-gutter");
const gutter = () => (sonda ? sonda.offsetWidth : 20);
const comportamiento = () => (REDUCIR.matches ? "auto" : "smooth");

// t a partir de la línea de lectura s (coordenada del documento) y las anclas de cada estado.
function avance(anclas, s) {
  const n = anclas.length;
  if (!n || s <= anclas[0]) return 0;
  if (s >= anclas[n - 1]) return n - 1;
  let i = 0; while (s >= anclas[i + 1]) i++;
  return i + suave(0.18, 0.82, (s - anclas[i]) / (anclas[i + 1] - anclas[i]));
}

const historias = [];
let modo = "animado";

// ===================== 1. Nuevo en la 4.0 =====================
function relato(sec) {
  const pasos = [...sec.querySelectorAll(".sc-paso")];
  const tarjetas = pasos.map((p) => p.querySelector(".sc-tarjeta"));
  const num = (f) => f.split(" ").map(Number);
  // Por paso: lado, color, cuántos cuadros, razón de aspecto de sus capturas, un foco por cuadro y, si los tiene, el nombre de cada cuadro.
  const D = pasos.map((p) => {
    const n = Number(p.dataset.n || 1);
    const focos = p.dataset.focos ? p.dataset.focos.split("|").map(num) : Array.from({ length: n }, () => num(p.dataset.foco));
    return { lado: p.dataset.lado, k: p.dataset.k, n, r: Number(p.dataset.razon || 2560 / 1417), focos,
      nombres: p.dataset.nombres ? p.dataset.nombres.split("|") : null, nombresEn: p.dataset.nombresEn ? p.dataset.nombresEn.split("|") : null };
  });
  const REPOSO = Number(sec.dataset.reposo || 0.3), TRAMO = Number(sec.dataset.tramo || 0.5), VER = sec.dataset.ver || "";
  const E = []; // estados: un paso, o un cuadro de un paso con varios
  D.forEach((d, j) => { for (let c = 0; c < d.n; c++) E.push({ p: j, c }); });
  const primero = D.map((_, j) => E.findIndex((e) => e.p === j));
  const ctl = sec.querySelector(".ctl");
  const escena = sec.querySelector(".sc-escena");
  const mov = sec.querySelector(".sc-mov");
  const pant = sec.querySelector(".sc-pant");
  const zoom = sec.querySelector(".sc-zoom");
  const capas = [...zoom.querySelectorAll(".sc-capa")];
  const imgs = capas.map((c) => [...c.querySelectorAll("img")]);
  const titulos = [...sec.querySelectorAll(".sc-titulos > span")];
  const canalEt = pant.querySelector(".canal-et"), etq = pant.querySelector(".sc-etq"), der = pant.querySelector(".pant-der");
  const lista = pasos.map((p) => [...p.querySelectorAll(".sc-lista li")]);
  const cuerpo = pant.querySelector(".pant-cuerpo");
  const canales = [...sec.querySelectorAll(".canales-b [data-ir]")];
  const estado = sec.querySelector("[data-estado]");
  const prev = sec.querySelector("[data-prev]"), next = sec.querySelector("[data-next]");
  let anclas = [], linea = 0, G = [], ultimo = -1, discreto = -1, wHecho = "", hHecho = "";

  function medir() {
    if (modo === "apilado") { pasos.forEach((p) => { p.style.height = ""; }); canales.forEach((b) => b.removeAttribute("aria-current")); return; }
    const ctlH = ctl.offsetHeight, topEsc = cabH() + ctlH;
    const alto = Math.max(320, innerHeight - topEsc);
    sec.style.setProperty("--ctl-h", ctlH + "px");
    sec.style.setProperty("--alto", alto + "px");
    linea = topEsc + alto / 2; // línea de lectura: centro de la escena
    const movil = MOVIL.matches;
    const reposo = alto * REPOSO, cuadro = alto * TRAMO * (movil ? 0.9 : 1);
    pasos.forEach((p, j) => { p.style.height = Math.round(alto + reposo + (D[j].n - 1) * cuadro) + "px"; });
    // Ancla de cada estado: la tarjeta pegada al centro de la escena, a la mitad de su reposo, más un tramo por cuadro.
    anclas = [];
    pasos.forEach((p, j) => {
      const top = p.getBoundingClientRect().top + scrollY;
      for (let c = 0; c < D[j].n; c++) anclas.push(top + alto / 2 + reposo / 2 + c * cuadro);
    });
    // Tamaño y lugar de la pantalla: todo el espacio libre del lado contrario de la tarjeta.
    const W = escena.clientWidth, gut = gutter();
    const titH = sec.querySelector(".sc-titulos").offsetHeight + 10, cabP = pant.querySelector(".pant-cab").offsetHeight + 4;
    // Una geometría por paso: cada paso trae la razón de aspecto de sus capturas (1920×1053, 1323×827 o 2560×1417).
    G = D.map(({ r }) => {
      if (movil) { const w = W - 2 * gut; return { w, h: w / r, izq: gut, der: gut, y: 8 }; }
      const col = tarjetas[0].offsetWidth, hueco = 48;
      const libre = W - 2 * gut - col - hueco;
      const w = Math.min(libre, (alto - titH - cabP - 40) * r);
      const y = Math.max(8, (alto - (w / r + titH + cabP)) / 2);
      // Tarjeta a la izquierda: pantalla a la derecha, centrada en el espacio libre (y al revés).
      return { w, h: w / r, izq: gut + col + hueco + (libre - w) / 2, der: gut + (libre - w) / 2, y };
    });
    ultimo = -1; discreto = -1; wHecho = ""; hHecho = "";
  }

  // Encuadre de la captura: el punto (fx, fy) al centro del marco, con escala s, sin dejar ver el borde.
  function camara(fx, fy, s, w, h) {
    const lim = (v, tam) => Math.min(0, Math.max(tam - s * tam, v));
    return [lim(0.5 * w - fx * s * w, w), lim(0.5 * h - fy * s * h, h)];
  }
  const xDe = (j) => (D[j].lado === "izq" ? G[j].izq : G[j].der);

  function pintar(t, forzar = false) {
    if (!G.length || (!forzar && t === ultimo)) return;
    ultimo = t;
    const i = Math.min(Math.floor(t), E.length - 1), u = t - i;
    const A = E[i], B = E[Math.min(i + 1, E.length - 1)];
    const misma = A.p === B.p;
    // Cuadros: el de A abajo y el de B encima con su fundido (B siempre va después en el documento).
    const wB = B === A ? 0 : misma ? suave(0.38, 0.62, u) : suave(0.35, 0.65, u);
    imgs.forEach((lista, j) => lista.forEach((im, c) => {
      const op = j === A.p && c === A.c ? 1 : j === B.p && c === B.c ? wB : 0;
      im.style.opacity = op.toFixed(3);
      im.style.visibility = op > 0.002 ? "visible" : "hidden";
    }));
    // Cámara: de un encuadre al otro; si la pantalla cambia de lado, se aleja a la captura entera a medio camino.
    // El tamaño de la pantalla se interpola si los dos pasos tienen capturas de distinta proporción.
    const w = mezcla(G[A.p].w, G[B.p].w, u), h = mezcla(G[A.p].h, G[B.p].h, u), y = mezcla(G[A.p].y, G[B.p].y, u);
    // Se escribe solo si el valor redondeado cambia: igual de puro que el resto (mismo t, mismo texto) y sin relayout de más.
    const ws = w.toFixed(1) + "px", hs = h.toFixed(1) + "px";
    if (ws !== wHecho) { mov.style.width = ws; wHecho = ws; }
    if (hs !== hHecho) { cuerpo.style.setProperty("--pant-h", hs); hHecho = hs; }
    const fa = D[A.p].focos[A.c], fb = D[B.p].focos[B.c];
    let fx = mezcla(fa[0], fb[0], u), fy = mezcla(fa[1], fb[1], u), s = mezcla(fa[2], fb[2], u);
    if (!misma && D[A.p].lado !== D[B.p].lado) { const d = Math.sin(Math.PI * u); s = mezcla(s, 1, d); fx = mezcla(fx, 0.5, d); fy = mezcla(fy, 0.5, d); }
    const [zx, zy] = camara(fx, fy, s, w, h);
    zoom.style.transform = `translate(${zx.toFixed(1)}px, ${zy.toFixed(1)}px) scale(${s.toFixed(4)})`;
    // Lugar de la pantalla: cruza de un lado al otro con el scroll.
    const x = mezcla(xDe(A.p), xDe(B.p), u);
    mov.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    // Color del marco: mezcla del canal de un paso al del siguiente.
    pant.style.setProperty("--cc", misma ? `var(--c${D[A.p].k})` : `color-mix(in srgb, var(--c${D[A.p].k}) ${((1 - u) * 100).toFixed(1)}%, var(--c${D[B.p].k}))`);
    // Título de la figura: sale el de A y entra el de B sin encimarse.
    titulos.forEach((el, j) => {
      const op = j === A.p ? (misma ? 1 : 1 - suave(0.3, 0.5, u)) : j === B.p ? suave(0.5, 0.7, u) : 0;
      el.style.opacity = op.toFixed(3);
    });
    // Lo discreto: el estado más cercano.
    const k = Math.round(t);
    if (k === discreto && !forzar) return;
    discreto = k;
    const P = E[k], j = P.p;
    capas.forEach((c, q) => c.setAttribute("aria-hidden", String(q !== j)));
    imgs[j].forEach((im, c) => { if (c === P.c) im.removeAttribute("aria-hidden"); else im.setAttribute("aria-hidden", "true"); });
    tarjetas.forEach((tj, q) => tj.classList.toggle("activa", q === j));
    canales.forEach((b, q) => { if (q === j) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    // En el teléfono la fila de canales se desliza de lado para que el canal activo quede a la vista (solo la fila, no la página).
    const fila = canales[j].parentElement;
    if (fila.scrollWidth > fila.clientWidth) fila.scrollLeft = canales[j].offsetLeft - (fila.clientWidth - canales[j].offsetWidth) / 2;
    const nombre = en() ? pasos[j].dataset.etqEn : pasos[j].dataset.etq;
    canalEt.textContent = "CH" + D[j].k;
    etq.textContent = nombre;
    const n = D[j].n;
    const nombres = en() ? D[j].nombresEn : D[j].nombres;
    der.textContent = n < 2 ? VER : `${P.c + 1} · ${nombres[P.c]}`;
    lista.forEach((l, q) => l.forEach((el, c) => { el.classList.toggle("hecho", q < j || (q === j && c < P.c)); el.classList.toggle("ahora", q === j && c === P.c); }));
    estado.textContent = `${nombre} · ${j + 1} / ${pasos.length}`;
    prev.disabled = j === 0;
    next.disabled = j === pasos.length - 1;
  }

  const actual = () => (modo === "apilado" ? cercano() : E[Math.round(avance(anclas, scrollY + linea))].p);
  function cercano() {
    const c = innerHeight / 2; let k = 0, mejor = Infinity;
    pasos.forEach((p, j) => { const r = p.getBoundingClientRect(); const d = Math.abs((r.top + r.bottom) / 2 - c); if (d < mejor) { mejor = d; k = j; } });
    return k;
  }
  // Ir a un paso: su tarjeta al centro (primer cuadro, si tiene varios). Apilado: el paso arriba.
  function ir(j, suavemente = true, enfocar = suavemente) {
    j = Math.max(0, Math.min(pasos.length - 1, j));
    if (modo === "apilado") pasos[j].scrollIntoView({ behavior: suavemente ? comportamiento() : "auto", block: "start" });
    else scrollTo({ top: Math.round(anclas[primero[j]] - linea), behavior: suavemente ? comportamiento() : "auto" });
    if (enfocar) tarjetas[j].focus({ preventScroll: true });
  }
  canales.forEach((b, j) => b.addEventListener("click", () => ir(j)));
  prev.addEventListener("click", () => ir(actual() - 1));
  next.addEventListener("click", () => ir(actual() + 1));

  return { sec, medir, actualizar: (forzar) => { if (modo !== "apilado") pintar(avance(anclas, scrollY + linea), forzar); }, actual, ir, pintar, anclas: () => anclas, linea: () => linea, n: E.length };
}

// ===================== 2. Cómo ha crecido Kirchi =====================
function crecimiento(sec) {
  const ctl = sec.querySelector(".ctl");
  const alto_ = sec.querySelector(".cr-alto");
  const traza = sec.querySelector(".cr-traza");
  const base = [...sec.querySelectorAll(".cr-base path")], viva = [...sec.querySelectorAll(".cr-viva path")];
  const svgs = [...sec.querySelectorAll(".cr-svg")];
  const punto = sec.querySelector(".cr-punto");
  const botones = [...sec.querySelectorAll(".cr-ver")];
  const pista = sec.querySelector(".cr-pista");
  const paneles = [...sec.querySelectorAll(".cr-panel")];
  const partes = paneles.map((p) => [p.querySelector(".cr-txt"), p.querySelector(".cr-fig")]);
  const series = paneles.map((p) => (p.className.match(/k(\d)/) || [0, 1])[1]);
  const estado = sec.querySelector("[data-estado]");
  const prev = sec.querySelector("[data-prev]"), next = sec.querySelector("[data-next]");
  const n = paneles.length;
  let anclas = [], linea = 0, L = [], ultimo = -1, discreto = -1, listo = false, topSvg = 0;

  function medir() {
    if (modo === "apilado") { alto_.style.height = ""; paneles.forEach((p) => { p.inert = false; }); return; }
    const ctlH = ctl.offsetHeight, topEsc = cabH() + ctlH;
    const alto = Math.max(320, innerHeight - topEsc);
    sec.style.setProperty("--ctl-h", ctlH + "px");
    sec.style.setProperty("--alto", alto + "px");
    linea = topEsc + alto / 2;
    const paso = alto * 0.8, espera = alto * 0.25;
    alto_.style.height = Math.round(alto + 2 * espera + (n - 1) * paso) + "px";
    const top = alto_.getBoundingClientRect().top + scrollY;
    anclas = paneles.map((_, j) => top + alto / 2 + espera + j * paso);
    // Traza escalonada en píxeles reales (así el dibujo con stroke-dashoffset y el punto coinciden con la pantalla).
    const rT = traza.getBoundingClientRect(), rS = svgs[0].getBoundingClientRect();
    const Wt = rT.width, Ht = rS.height || 64;
    topSvg = rS.top - rT.top;
    const y = (j) => Ht - 4 - j * ((Ht - 10) / (n - 1));
    const sobre = Math.min(6, (Ht - 10) / (n - 1) * 0.4);
    const d = paneles.map((_, j) => {
      const x0 = (j * Wt) / n, x1 = ((j + 1) * Wt) / n;
      return j === 0 ? `M${x0} ${y(0)}H${x1}` : `M${x0} ${y(j - 1)}V${y(j) - sobre}L${x0 + 14} ${y(j)}H${x1}`;
    });
    svgs.forEach((s) => s.setAttribute("viewBox", `0 0 ${Wt} ${Ht}`));
    base.forEach((p, j) => p.setAttribute("d", d[j]));
    viva.forEach((p, j) => p.setAttribute("d", d[j]));
    L = viva.map((p) => p.getTotalLength());
    viva.forEach((p, j) => p.style.strokeDasharray = `${L[j]} ${L[j]}`);
    botones.forEach((b, j) => { b.style.setProperty("--x", ((j + 0.5) * Wt) / n + "px"); b.style.setProperty("--y", y(j) + "px"); });
    listo = true; ultimo = -1; discreto = -1;
  }

  function pintar(t, forzar = false) {
    if (!listo || (!forzar && t === ultimo)) return;
    ultimo = t;
    // Pista: un panel por versión, avanza de forma continua.
    pista.style.transform = `translateX(${(-t * 100).toFixed(3)}%)`;
    // Traza: dibujada hasta el centro de la versión que llega; el punto va en la punta.
    const frente = t + 0.5;
    viva.forEach((p, j) => { const f = Math.max(0, Math.min(1, frente - j)); p.style.strokeDashoffset = (L[j] * (1 - f)).toFixed(2); });
    const js = Math.min(n - 1, Math.floor(frente)), fs = Math.max(0, Math.min(1, frente - js));
    const pt = viva[js].getPointAtLength(L[js] * fs);
    punto.style.transform = `translate(${pt.x.toFixed(1)}px, ${(pt.y + topSvg).toFixed(1)}px)`;
    punto.style.setProperty("--cc", `var(--c${series[js]})`);
    // La versión que no está al centro se apaga según su distancia a t.
    partes.forEach(([tx, fg], j) => {
      const d = Math.min(1, Math.abs(t - j));
      tx.style.opacity = (1 - 0.55 * d).toFixed(3);
      fg.style.opacity = (1 - 0.62 * d).toFixed(3);
    });
    const k = Math.round(t);
    if (k === discreto && !forzar) return;
    discreto = k;
    paneles.forEach((p, j) => {
      p.inert = j !== k;
      if (j !== k) p.querySelectorAll("video").forEach((v) => v.pause());
    });
    botones.forEach((b, j) => { if (j === k) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    estado.textContent = `${paneles[k].dataset.etq} · ${k + 1} / ${n}`;
    prev.disabled = k === 0;
    next.disabled = k === n - 1;
  }

  const actual = () => {
    if (modo !== "apilado") return Math.round(avance(anclas, scrollY + linea));
    const c = innerHeight / 2; let k = 0, mejor = Infinity;
    paneles.forEach((p, j) => { const r = p.getBoundingClientRect(); const d = Math.abs((r.top + r.bottom) / 2 - c); if (d < mejor) { mejor = d; k = j; } });
    return k;
  };
  function ir(j, suavemente = true) {
    j = Math.max(0, Math.min(n - 1, j));
    if (modo === "apilado") paneles[j].scrollIntoView({ behavior: suavemente ? comportamiento() : "auto", block: "start" });
    else scrollTo({ top: Math.round(anclas[j] - linea), behavior: suavemente ? comportamiento() : "auto" });
  }
  botones.forEach((b, j) => b.addEventListener("click", () => ir(j)));
  prev.addEventListener("click", () => ir(actual() - 1));
  next.addEventListener("click", () => ir(actual() + 1));

  // Videos: póster con botón de reproducir; nunca arrancan solos.
  sec.querySelectorAll(".cr-fig[data-video]").forEach((fig) => {
    const v = fig.querySelector("video"), b = fig.querySelector(".video-play");
    const marca = () => { fig.classList.toggle("reproduciendo", !v.paused); b.setAttribute("aria-pressed", String(!v.paused)); b.setAttribute("aria-label", texto(v.paused ? "video_play" : "video_pausa")); };
    b.addEventListener("click", () => { if (v.paused) v.play().catch(() => {}); else v.pause(); });
    v.addEventListener("play", marca); v.addEventListener("pause", marca);
    alCambiar(marca);
    marca();
  });

  return { sec, medir, actualizar: (forzar) => { if (modo !== "apilado") pintar(avance(anclas, scrollY + linea), forzar); }, actual, ir, pintar, anclas: () => anclas, linea: () => linea, n };
}

// ===================== Motor común =====================
document.querySelectorAll(".sc").forEach((s) => historias.push(relato(s)));
const s2 = document.querySelector(".cr");
if (s2) historias.push(crecimiento(s2));

let pendiente = false;
const pedir = () => {
  if (pendiente || modo === "apilado") return;
  pendiente = true;
  requestAnimationFrame(() => { pendiente = false; historias.forEach((h) => h.actualizar()); });
};
const remedir = () => { historias.forEach((h) => h.medir()); historias.forEach((h) => h.actualizar(true)); };
// Oyente pasivo del desplazamiento: la base aprobada lo exige (nunca secuestra el scroll ni lo dispara).
const DESPLAZAMIENTO = "scroll";
addEventListener(DESPLAZAMIENTO, pedir, { passive: true });
addEventListener("resize", remedir);
if (cab && "ResizeObserver" in window) new ResizeObserver(() => { raiz.style.setProperty("--cab-h", cabH() + "px"); remedir(); }).observe(cab);
historias.forEach((h) => { const c = h.sec.querySelector(".ctl"); if (c && "ResizeObserver" in window) new ResizeObserver(remedir).observe(c); });
if (document.fonts) document.fonts.ready.then(remedir);
addEventListener("load", remedir);

// «Sin animación»: global para las dos historias, con el lugar que se estaba viendo.
const botonesModo = [...document.querySelectorAll("[data-anim]")];
function ponerModo(apilado, guardar = true, ubicar = true) {
  const visible = !ubicar ? null : historias.find((h) => { const r = h.sec.getBoundingClientRect(); return r.top < innerHeight / 2 && r.bottom > innerHeight / 2; });
  const k = visible ? visible.actual() : null;
  modo = apilado ? "apilado" : "animado";
  historias.forEach((h) => { h.sec.dataset.modo = modo; });
  botonesModo.forEach((b) => b.setAttribute("aria-pressed", String(apilado)));
  if (guardar) try { localStorage.setItem(CLAVE, modo); } catch (e) {}
  remedir();
  if (visible && k != null) requestAnimationFrame(() => { remedir(); visible.ir(k, false); });
}
botonesModo.forEach((b) => b.addEventListener("click", () => ponerModo(modo !== "apilado")));
let guardado = null;
try { guardado = localStorage.getItem(CLAVE); } catch (e) {}
ponerModo(guardado ? guardado === "apilado" : REDUCIR.matches, false, false);
REDUCIR.addEventListener("change", (e) => { if (!guardado) ponerModo(e.matches, false, false); });
MOVIL.addEventListener("change", remedir);

// ES / EN en la misma página: cambia lang y aplica los data-en del sitio.
const botonesIdioma = [...document.querySelectorAll("[data-lang]")];
function ponerIdioma(l) {
  raiz.lang = l;
  aplicar();
  botonesIdioma.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  remedir();
}
botonesIdioma.forEach((b) => b.addEventListener("click", () => ponerIdioma(b.dataset.lang)));

// Para la verificación: pintar un t dado sin mover el scroll.
window.__p1 = { historias, ponerModo, ponerIdioma };
