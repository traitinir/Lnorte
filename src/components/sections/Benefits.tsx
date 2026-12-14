import { Layers3, MessageCircleMore, Radar, Waypoints } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const benefits = [
  {
    index: "01",
    icon: Waypoints,
    title: "Tecnología",
    copy: "Soluciones de conectividad mediante fibra óptica y enlaces inalámbricos.",
  },
  {
    index: "02",
    icon: Radar,
    title: "Cobertura",
    copy: "Conectamos diferentes sectores urbanos y rurales de nuestra región.",
  },
  {
    index: "03",
    icon: Layers3,
    title: "Planes para cada necesidad",
    copy: "Alternativas de Internet para hogares y usuarios con diferentes necesidades.",
  },
  {
    index: "04",
    icon: MessageCircleMore,
    title: "Atención directa",
    copy: "Comunicación sencilla con nuestro equipo mediante WhatsApp.",
  },
];

export function Benefits() {
  return (
    <section className="section benefits animations-paused" aria-labelledby="benefits-title">
      <div className="container">
        <div className="benefits__top">
          <Reveal>
            <SectionHeading
              index="05"
              eyebrow="Por qué elegir LNORTE"
              title={
                <span id="benefits-title">
                  Mucho más que <span className="text-gradient">una conexión</span>
                </span>
              }
              subtitle="Tecnología, cobertura y atención para acompañar tu día a día."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="benefits__statement">
              Cada conexión tiene un propósito:
              <strong> acercarte a lo que más importa.</strong>
            </p>
          </Reveal>
        </div>

        <div className="benefits__grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Reveal key={benefit.title} delay={index * 0.07} amount={0.12}>
                <article className="benefit-card">
                  <div className="benefit-card__top">
                    <span className="benefit-card__icon" aria-hidden="true">
                      <Icon size={23} strokeWidth={1.7} />
                    </span>
                    <span className="benefit-card__index">{benefit.index}</span>
                  </div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.copy}</p>
                  <span className="benefit-card__corner" aria-hidden="true" />
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08}>
          <div className="benefits__footnote">
            <span className="benefits__footnote-line" aria-hidden="true" />
            <p>Conectividad con propósito, desde Chitagá para nuestra región.</p>
            <span className="benefits__footnote-code" aria-hidden="true">
              LN / 07
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
