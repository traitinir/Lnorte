import type { LucideIcon } from "lucide-react";
import {
  Compass,
  GraduationCap,
  Laptop,
  Play,
  Share2,
  Store,
  UsersRound,
  Video,
} from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

type ExperienceItem = {
  index: string;
  icon: LucideIcon;
  title: string;
  copy: string;
  tone: "cyan" | "blue" | "violet";
  wide?: boolean;
};

const experiences: ExperienceItem[] = [
  {
    index: "02",
    icon: GraduationCap,
    title: "Clases virtuales",
    copy: "Aprende desde casa.",
    tone: "cyan",
  },
  {
    index: "03",
    icon: Laptop,
    title: "Teletrabajo",
    copy: "Tu oficina, donde estés.",
    tone: "blue",
  },
  {
    index: "04",
    icon: Video,
    title: "Videollamadas",
    copy: "Cerca de quienes importan.",
    tone: "violet",
  },
  {
    index: "05",
    icon: Share2,
    title: "Redes sociales",
    copy: "Comparte tu mundo.",
    tone: "cyan",
  },
  {
    index: "06",
    icon: Store,
    title: "Negocios y emprendimientos",
    copy: "Haz crecer tu idea.",
    tone: "blue",
    wide: true,
  },
  {
    index: "07",
    icon: Compass,
    title: "Navegación diaria",
    copy: "Todo a un clic.",
    tone: "violet",
    wide: true,
  },
];

export function Experience() {
  return (
    <section className="section experience animations-paused" aria-labelledby="experience-title">
      <div className="experience__glow" aria-hidden="true" />
      <div className="container">
        <div className="experience__top">
          <Reveal>
            <SectionHeading
              index="06"
              eyebrow="Experiencia de usuario"
              title={
                <span id="experience-title">
                  Tu mundo se mueve <span className="text-gradient">con Internet</span>
                </span>
              }
              subtitle="Conecta tus dispositivos, disfruta tus contenidos y mantente cerca de lo que más importa."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="experience__ticker" aria-hidden="true">
              <span>CONECTA</span>
              <i />
              <span>DISFRUTA</span>
              <i />
              <span>COMPARTE</span>
            </div>
          </Reveal>
        </div>

        <div className="experience__bento">
          <Reveal className="experience-reveal experience-reveal--feature" amount={0.08}>
            <article className="experience-feature">
              <div className="experience-feature__art" aria-hidden="true">
                <div className="experience-screen">
                  <div className="experience-screen__bar">
                    <span>LNORTE / PLAY</span>
                    <span className="experience-screen__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                  <div className="experience-screen__body">
                    <span className="experience-screen__play">
                      <Play size={26} fill="currentColor" strokeWidth={0} />
                    </span>
                    <div className="experience-screen__waves">
                      {Array.from({ length: 18 }, (_, index) => (
                        <i
                          key={index}
                          style={
                            {
                              "--bar": index,
                              "--bar-height": `${6 + ((index * 7) % 22)}px`,
                            } as React.CSSProperties
                          }
                        />
                      ))}
                    </div>
                    <span className="experience-screen__label">STREAMING / EN CASA</span>
                  </div>
                </div>
                <div className="experience-feature__orb experience-feature__orb--one" />
                <div className="experience-feature__orb experience-feature__orb--two" />
              </div>
              <div className="experience-feature__copy">
                <span className="experience-feature__index">01 / ENTRETENIMIENTO</span>
                <h3>Entretenimiento y streaming</h3>
                <p>
                  Series, música, películas y contenido para disfrutar en familia desde tu hogar.
                </p>
                <span className="experience-feature__meta">
                  <UsersRound size={15} aria-hidden="true" />
                  Para compartir en casa
                </span>
              </div>
            </article>
          </Reveal>

          {experiences.map((experience, index) => {
            const Icon = experience.icon;
            return (
              <Reveal
                key={experience.title}
                className={`experience-reveal ${experience.wide ? "experience-reveal--wide" : ""}`.trim()}
                delay={0.04 + index * 0.04}
                amount={0.1}
              >
                <article className={`experience-card experience-card--${experience.tone}`}>
                  <div className="experience-card__top">
                    <span className="experience-card__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                    <span className="experience-card__index">{experience.index}</span>
                  </div>
                  <div className="experience-card__copy">
                    <h3>{experience.title}</h3>
                    <p>{experience.copy}</p>
                  </div>
                  <span className="experience-card__line" aria-hidden="true" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
