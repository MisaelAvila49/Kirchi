// Botones de apoyo de los proveedores que tienen enlace en config.js; los usa la página Apoya. Cada uno lleva su ícono y su color.
import { aplicar } from "./idioma.js";
const PROVEEDORES = [
  ["paypal", "PayPal", "Aportación única", "One-time contribution", "tarjeta", "k2"],
  ["mercadoPago", "Mercado Pago", "Desde México", "From Mexico", "moneda", "k3"],
  ["githubSponsors", "GitHub Sponsors", "Única o mensual", "One-time or monthly", "apoyo", "k4"],
];
export function pintarProveedores(lista) {
  const apoyo = (window.KIRCHI && window.KIRCHI.APOYO) || {};
  for (const [clave, texto, es, en, icono, color] of PROVEEDORES) {
    if (!apoyo[clave]) continue;
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "apoyo-op " + color;
    a.href = apoyo[clave];
    a.rel = "noopener";
    const i = document.createElement("i");
    i.dataset.i = icono;
    const n = document.createElement("span");
    n.className = "apoyo-op-nombre";
    n.textContent = texto;
    const d = document.createElement("span");
    d.className = "apoyo-op-desc mono";
    d.textContent = es;
    d.dataset.en = en;
    const f = document.createElement("span");
    f.className = "apoyo-op-flecha";
    f.setAttribute("aria-hidden", "true");
    f.textContent = "\u2192";
    a.append(i, n, d, f);
    li.append(a);
    lista.append(li);
  }
  if (window.pintarIconos) window.pintarIconos(lista);
  aplicar();
  return lista.children.length;
}
