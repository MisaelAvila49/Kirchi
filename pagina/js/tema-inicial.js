// Tema antes de pintar: claro por omisión, oscuro solo si la persona lo eligió (se recuerda en localStorage).
try { if (localStorage.getItem("kirchi-tema") === "oscuro") document.documentElement.dataset.tema = "oscuro"; } catch (e) {}
