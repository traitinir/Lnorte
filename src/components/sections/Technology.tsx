import { ArrowUpRight, Cable, Check, RadioTower } from "lucide-react";
import { waLink, waMessages } from "../../lib/whatsapp";
import { ActionLink } from "../ui/ActionLink";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { FiberOpticVisual } from "../visuals/FiberOpticVisual";
import { WirelessVisual } from "../visuals/WirelessVisual";

const fiberFeatures = [
  "Transmisión mediante luz",
  "Infraestructura de fibra",
  "Conectividad de alta capacidad",
  "Soluciones para hogares y empresas",
];

const wirelessFeatures = [
  "Conectividad inalámbrica",
  "Cobertura en sectores rurales",
  "Infraestructura de telecomunicaciones",
  "Soluciones de acceso a Internet",
];

export function Technology() {
  return (
    <section
      id="tecnologia"
      className="section technology animations-paused"
      aria-labelledby="technology-title"
    >
      <div className="technology__beam" aria-hidden="true" />
      <div className="container">
        <div className="technology__top">
          <Reveal>
            <SectionHeading
              index="04"
              eyebrow="Tecnología"
              title={
                <span id="technology-title">
                  Tecnología que nos conecta <span className="text-gradient">con el futuro</span>
                </span>
              }
              subtitle="Dos infraestructuras complementarias para acercar la conectividad a más hogares y comunidades."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="technology__legend" aria-label="Tecnologías disponibles">
              <span>
                <Cable size={15} aria-hidden="true" />
                Fibra óptica
              </span>
              <span className="technology__legend-divider" aria-hidden="true" />
              <span>
                <RadioTower size={15} aria-hidden="true" />
                Enlaces inalámbricos
              </span>
            </div>
          </Reveal>
        </div>

        <div className="technology__blocks">
          <article className="technology-block" aria-labelledby="fiber-title">
            <Reveal className="technology-block__copy" amount={0.08}>
              <span className="technology-block__index">
                <span>01</span>
                Fibra óptica
              </span>
              <h3 id="fiber-title">La velocidad viaja en forma de luz.</h3>
              <p>
                La tecnología de fibra óptica nos permite ofrecer conectividad de alta capacidad,
                estabilidad y velocidad para hogares y negocios.
              </p>
              <ul className="technology-block__list">
                {fiberFeatures.map((feature) => (
                  <li key={feature}>
                    <span className="technology-block__check" aria-hidden="true">
                      <Check size={13} strokeWidth={2.4} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <ActionLink
                href={waLink(waMessages.coverage)}
                variant="ghost"
                className="technology-block__link"
                leadingIcon={<WhatsAppIcon size={16} />}
                trailingIcon={<ArrowUpRight size={16} />}
              >
                Consultar disponibilidad
              </ActionLink>
            </Reveal>

            <Reveal className="technology-block__visual" delay={0.12} amount={0.08}>
              <FiberOpticVisual />
            </Reveal>
          </article>

          <article className="technology-block technology-block--reverse" aria-labelledby="wireless-title">
            <Reveal className="technology-block__copy" amount={0.08}>
              <span className="technology-block__index">
                <span>02</span>
                Internet inalámbrico
              </span>
              <h3 id="wireless-title">La señal llega más lejos.</h3>
              <p>
                Mediante enlaces inalámbricos extendemos la conectividad hacia sectores donde la
                infraestructura de fibra óptica puede no estar disponible.
              </p>
              <ul className="technology-block__list">
                {wirelessFeatures.map((feature) => (
                  <li key={feature}>
                    <span className="technology-block__check" aria-hidden="true">
                      <Check size={13} strokeWidth={2.4} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <ActionLink
                href={waLink(waMessages.coverage)}
                variant="ghost"
                className="technology-block__link"
                leadingIcon={<WhatsAppIcon size={16} />}
                trailingIcon={<ArrowUpRight size={16} />}
              >
                Consultar disponibilidad
              </ActionLink>
            </Reveal>

            <Reveal className="technology-block__visual" delay={0.12} amount={0.08}>
              <WirelessVisual />
            </Reveal>
          </article>
        </div>
      </div>
    </section>
  );
}
