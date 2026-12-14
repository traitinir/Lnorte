import "./index.css";

const container = document.getElementById("root");
const hasStaticContent = Boolean(container?.hasChildNodes());

let booted = false;

function loadApplication(): void {
  if (booted || !container) return;
  booted = true;

  void import("./bootstrap").then(({ boot }) => {
    boot(container);
  });
}

if (!container) {
  // No root element: nothing to hydrate.
} else if (!hasStaticContent) {
  // Development / non-prerendered fallback.
  loadApplication();
} else {
  // El HTML prerenderizado pinta de inmediato. La hidratación se programa
  // después del primer frame para no bloquear el LCP en dispositivos lentos.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      window.setTimeout(loadApplication, 160);
    });
  });

  // Si la persona interactúa antes de la hidratación, arrancamos sin esperar.
  window.addEventListener("pointerdown", loadApplication, { once: true, passive: true });
  window.addEventListener("keydown", loadApplication, { once: true });
}
