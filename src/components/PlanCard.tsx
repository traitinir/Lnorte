import { Building2, RadioTower, Sparkles } from "lucide-react";
import type { Plan } from "../data/plans";
import { formatPrice, planMessage, waLink } from "../lib/whatsapp";
import { ActionLink } from "./ui/ActionLink";
import { TiltCard } from "./ui/TiltCard";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

type PlanCardProps = {
  plan: Plan;
  index: number;
};

export function PlanCard({ plan, index }: PlanCardProps) {
  const isUrban = plan.zone === "urbano";
  const zoneLabel = isUrban ? "Zona urbana" : "Zona rural";
  const ZoneIcon = isUrban ? Building2 : RadioTower;
  const formattedPrice = formatPrice(plan.price);

  return (
    <TiltCard className={`plan-tilt ${plan.recommended ? "plan-tilt--featured" : ""}`.trim()}>
      <article
        className={`plan-card plan-card--${plan.zone} ${plan.recommended ? "plan-card--featured" : ""}`.trim()}
        style={{ "--card-order": index } as React.CSSProperties}
        aria-label={`${plan.name}, ${plan.speed} Mbps, ${formattedPrice} mensuales. ${zoneLabel}.`}
      >
        <span className="plan-card__watermark" aria-hidden="true">
          {String(plan.speed).padStart(3, "0")}
        </span>

        {plan.recommended ? (
          <span className="plan-card__badge">
            <Sparkles size={13} aria-hidden="true" />
            Recomendado
          </span>
        ) : null}

        <header className="plan-card__header">
          <span className="plan-card__zone">
            <ZoneIcon size={13} aria-hidden="true" />
            {zoneLabel}
          </span>
          <h4 className="plan-card__name">{plan.name}</h4>
          <div className="plan-card__speed">
            <span className="plan-card__speed-number">{plan.speed}</span>
            <span className="plan-card__speed-unit">
              Mbps
              <small>velocidad</small>
            </span>
          </div>
        </header>

        <div className="plan-card__price">
          <span className="plan-card__price-label">Tarifa mensual</span>
          <strong className="plan-card__price-value">
            {formattedPrice}
            <small>COP / mes</small>
          </strong>
        </div>

        <div className="plan-card__rule" aria-hidden="true">
          <span />
        </div>

        <p className="plan-card__note">
          Disponibilidad sujeta a validación de cobertura en tu ubicación.
        </p>

        <ActionLink
          href={waLink(planMessage(plan.speed, plan.price, plan.zone))}
          variant={plan.recommended ? "primary" : "plan"}
          className="plan-card__cta"
          leadingIcon={<WhatsAppIcon size={17} />}
        >
          Quiero este plan
        </ActionLink>
      </article>
    </TiltCard>
  );
}
