// Página de licencias: el enlace al zip de fuentes de terceros apunta al archivo del último Release; sin red se queda en la página del Release.
const CFG = window.KIRCHI;
if (CFG) {
  fetch(`https://api.github.com/repos/${CFG.REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j) => {
      document.querySelectorAll("[data-sufijo]").forEach((a) => {
        const f = (j.assets || []).find((x) => x.name.endsWith(a.dataset.sufijo));
        if (f) a.href = f.browser_download_url;
      });
    })
    .catch(() => { /* sin red: el enlace queda en la página del Release */ });
}
