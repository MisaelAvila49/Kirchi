// Menú de páginas del celular (<details class="menu-movil">): se cierra al elegir una página, al tocar fuera o con Escape.
// También publica el alto de la cabecera en --cab-h, para que los anclajes y lo pegajoso queden debajo de ella en todas las páginas.
(function () {
  const cerrar = (foco) => document.querySelectorAll('.menu-movil[open]').forEach((d) => { d.open = false; if (foco) d.querySelector('summary').focus(); });
  document.addEventListener('click', (e) => {
    if (e.target.closest('.menu-lista a')) cerrar(false);
    else if (!e.target.closest('.menu-movil')) cerrar(false);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.querySelector('.menu-movil[open]')) cerrar(true); });
  const cab = document.querySelector('.cab');
  if (cab && 'ResizeObserver' in window) new ResizeObserver(() => document.documentElement.style.setProperty('--cab-h', cab.offsetHeight + 'px')).observe(cab);
})();
