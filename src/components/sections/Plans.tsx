import { ArrowUpRight, MessageCircleMore } from "lucide-react";
import { planGroups } from "../../data/plans";
import { waLink, waMessages, WHATSAPP_DISPLAY } from "../../lib/whatsapp";
import { PlanCard } from "../PlanCard";
import { ActionLink } from "../ui/ActionLink";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

export function Plans() {
  return (
    <section
      id="planes"
      className="section plans animations-paused"
      aria-labelledby="plans-title"
    >
      <div className="container">
        <div className="plans__top">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Planes de Internet"
              title={
                <span id="plans-title">
                  Encuentra el plan <span className="text-gradient">ideal para ti</span>
                </span>
              }
              subtitle="Internet diseñado para acompañar tu estilo de vida."
            />
          </Reveal>

          <Reveal delay={0.12}>
            <div className="plans__meta" aria-label="Información de precios">
              <span className="plans__meta-line" aria-hidden="true" />
              <p>
                Precios en pesos colombianos
                <strong>Tarifa mensual</strong>
              </p>
            </div>
          </Reveal>
        </div>

        <div className="plans__groups">
          {planGroups.map((group, groupIndex) => (
            <div className={`plans__group plans__group--${group.id}`} key={group.id}>
              <Reveal className="plans__group-heading" delay={groupIndex * 0.05}>
                <div className="plans__group-index" aria-hidden="true">
                  {group.index}
                </div>
                <div className="plans__group-copy">
                  <span className="plans__group-eyebrow">{group.eyebrow}</span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
                <span className="plans__group-count">
                  {group.plans.length} {group.plans.length === 1 ? "plan" : "planes"}
                </span>
              </Reveal>

              <div
                className={`plans__grid plans__grid--${group.id}`}
                aria-label={`Planes de ${group.title.toLowerCase()}`}
              >
                {group.plans.map((plan, index) => (
                  <Reveal key={plan.id} delay={0.08 + index * 0.08} amount={0.08}>
                    <PlanCard plan={plan} index={index} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="plans__assist">
            <div className="plans__assist-icon" aria-hidden="true">
              <MessageCircleMore size={23} />
            </div>
            <div className="plans__assist-copy">
              <h3>¿No sabes cuál elegir?</h3>
              <p>
                Escríbenos y consulta con nuestro equipo la disponibilidad para tu ubicación.
              </p>
            </div>
            <div className="plans__assist-actions">
              <span className="plans__assist-phone">{WHATSAPP_DISPLAY}</span>
              <ActionLink
                href={waLink(waMessages.plans)}
                variant="secondary"
                leadingIcon={<WhatsAppIcon size={17} />}
                trailingIcon={<ArrowUpRight size={16} />}
              >
                Hablar con un asesor
              </ActionLink>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="plans__legal">
            Los valores corresponden a la tarifa mensual publicada por la empresa. La disponibilidad
            de cada plan depende de la validación de cobertura en tu sector. Consulta cualquier
            condición adicional con nuestro equipo por WhatsApp.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
