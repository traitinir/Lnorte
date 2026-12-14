import { useEffect, useRef } from "react";
import { ArrowDown, MapPin, Radar, ShieldCheck } from "lucide-react";
import { waLink, waMessages } from "../../lib/whatsapp";
import { ActionLink } from "../ui/ActionLink";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { HeroSignal } from "../visuals/HeroSignal";
import { FiberCanvas } from "../effects/FiberCanvas";

const facts = [
  { value: "03", label: "Localidades", detail: "Chitagá · Cácota · Bábega" },
  { value: "07", label: "Planes", detail: "Urbanos y rurales" },
  { value: "02", label: "Tecnologías", detail: "Fibra óptica + inalámbrico" },
  { value: "300", suffix: "Mbps", label: "Velocidad máxima", detail: "Zona urbana" },
];

export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1081px)").matches) return;

    let frame = 0;

    function update() {
      frame = 0;
      const y = Math.min(window.scrollY, 720) * 0.09;
      visual!.style.setProperty("--parallax-y", `${y.toFixed(1)}px`);
    }

    function onScroll() {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <FiberCanvas />
      <div className="hero__ambient" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__side-label" aria-hidden="true">
        <span>CONECTIVIDAD / NORTE DE SANTANDER</span>
      </div>

      <div className="container hero__container">
        <div className="hero__copy">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>Internet para Chitagá y la región</span>
            <span className="hero__eyebrow-separator" aria-hidden="true" />
            <span className="hero__eyebrow-place">
              <MapPin size={12} aria-hidden="true" />
              Norte de Santander
            </span>
          </div>

          <h1
            id="hero-title"
            className="hero__title"
            aria-label="El futuro de Internet comienza aquí"
          >
            <span className="hero__title-line">El futuro de</span>{" "}
            <span className="hero__title-line hero__title-line--accent">Internet</span>{" "}
            <span className="hero__title-line hero__title-line--tail">comienza aquí</span>
          </h1>

          <p className="hero__description">
            Conectamos hogares, familias y empresas con soluciones de Internet mediante fibra óptica
            y tecnología inalámbrica en Chitagá y sus alrededores.
          </p>

          <div className="hero__actions">
            <ActionLink
              href={waLink(waMessages.contract)}
              variant="primary"
              className="hero__action-primary"
              leadingIcon={<WhatsAppIcon size={20} />}
            >
              Contratar por WhatsApp
            </ActionLink>
            <ActionLink
              href="#planes"
              variant="secondary"
              trailingIcon={<ArrowDown size={17} />}
            >
              Consultar planes
            </ActionLink>
          </div>

          <div className="hero__subactions">
            <ActionLink
              href={waLink(waMessages.coverage)}
              variant="ghost"
              className="hero__coverage-link"
              leadingIcon={<Radar size={17} />}
            >
              Verificar cobertura en mi sector
            </ActionLink>
            <span className="hero__direct-note">
              <ShieldCheck size={14} aria-hidden="true" />
              Atención directa, sin formularios
            </span>
          </div>
        </div>

        <div className="hero__visual" ref={visualRef}>
          <HeroSignal />
        </div>
      </div>

      <div className="container hero__facts-container">
        <dl className="hero__facts">
          {facts.map((fact) => (
            <div className="hero__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>
                <span className="hero__fact-number">{fact.value}</span>
                {fact.suffix ? <span className="hero__fact-suffix">{fact.suffix}</span> : null}
              </dd>
              <dd className="hero__fact-detail">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a className="hero__scroll-cue" href="#planes" aria-label="Desplazarse a los planes">
        <span>Explorar</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
