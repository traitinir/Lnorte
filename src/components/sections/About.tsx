import { Compass, MapPin, Telescope } from "lucide-react";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { AboutVisual } from "../visuals/AboutVisual";

export function About() {
  return (
    <section
      id="nosotros"
      className="section about animations-paused"
      aria-labelledby="about-title"
    >
      <div className="about__ambient" aria-hidden="true" />
      <div className="container">
        <div className="about__grid">
          <div className="about__copy">
            <Reveal>
              <SectionHeading
                index="07"
                eyebrow="Nosotros"
                title={<span id="about-title">Conociendo a LNORTE</span>}
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="about__body">
                <p className="about__lead">
                  LNORTE S.A.S Telecomunicaciones es una empresa orientada a brindar soluciones de
                  conectividad a hogares y comunidades de Chitagá, Norte de Santander, y sectores
                  cercanos.
                </p>
                <p>
                  A través de infraestructura de fibra óptica y enlaces inalámbricos, trabajamos para
                  acercar las oportunidades del mundo digital a más personas, facilitando el acceso a
                  Internet para la educación, el entretenimiento, la comunicación y el desarrollo de
                  actividades productivas.
                </p>

                <div className="about__identity">
                  <span className="about__identity-item">
                    <MapPin size={15} aria-hidden="true" />
                    Chitagá, Norte de Santander
                  </span>
                  <span className="about__identity-divider" aria-hidden="true" />
                  <span className="about__identity-item">
                    <span className="status-dot" aria-hidden="true" />
                    Conectando comunidades
                  </span>
                </div>

                <div className="about__signature" aria-hidden="true">
                  <span>LNORTE</span>
                  <small>CONECTAMOS TU MUNDO CON EL FUTURO</small>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="about__visual-wrap" delay={0.12} amount={0.06}>
            <AboutVisual />
          </Reveal>
        </div>

        <div className="about__pillars">
          <Reveal delay={0.05}>
            <article className="about-pillar about-pillar--mission">
              <div className="about-pillar__top">
                <span className="about-pillar__icon" aria-hidden="true">
                  <Compass size={22} strokeWidth={1.7} />
                </span>
                <span className="about-pillar__label">Misión</span>
                <span className="about-pillar__index" aria-hidden="true">
                  01
                </span>
              </div>
              <p>
                Contribuir a la conectividad de nuestra región mediante soluciones de
                telecomunicaciones que acerquen a las personas al mundo digital.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="about-pillar about-pillar--vision">
              <div className="about-pillar__top">
                <span className="about-pillar__icon" aria-hidden="true">
                  <Telescope size={22} strokeWidth={1.7} />
                </span>
                <span className="about-pillar__label">Visión</span>
                <span className="about-pillar__index" aria-hidden="true">
                  02
                </span>
              </div>
              <p>
                Continuar ampliando nuestra presencia y capacidad tecnológica para conectar más
                comunidades y contribuir al desarrollo digital de nuestra región.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
