import { useEffect } from "react";

/**
 * Pausa las animaciones decorativas de las secciones que no están en pantalla.
 * El HTML prerenderizado ya incluye la clase `animations-paused`, así que el
 * primer render no gasta CPU animando contenido fuera del viewport.
 */
export function AnimationPlayback() {
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".animations-paused");
    if (!sections.length) return;

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.remove("animations-paused"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("animations-paused", !entry.isIntersecting);
        }
      },
      { rootMargin: "12% 0px 18% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
