import { ArrowUpRight, MapPin, Radar, Satellite } from "lucide-react";
import { coverageLocations } from "../../data/coverage";
import {
  coverageMessage,
  formatPrice,
  waLink,
  waMessages,
} from "../../lib/whatsapp";
import { ActionLink } from "../ui/ActionLink";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { TiltCard } from "../ui/TiltCard";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { CoverageArt } from "../visuals/CoverageArt";

export function Coverage() {
  return (
    <section
      id="cobertura"
      className="section coverage animations-paused"
      aria-labelledby="coverage-title"
    >
      <div className="coverage__topography" aria-hidden="true" />
      <div className="container">
        <div className="coverage__top">
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow="Cobertura"
              title={
                <span id="coverage-title">
                  Llevamos Internet <span className="text-gradient">hasta donde estás</span>
                </span>
              }
              subtitle="Seguimos conectando comunidades en Norte de Santander."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="coverage__location-list" aria-label="Localidades con cobertura">
              <span className="coverage__location-heading">
                <MapPin size={14} aria-hidden="true" />
                Zonas de cobertura
              </span>
              <ul>
                {coverageLocations.map((location) => (
                  <li key={location.id}>
                    <span>{location.name}</span>
                    <span className="coverage__location-index">{location.index}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="coverage__grid">
          {coverageLocations.map((location, index) => (
            <Reveal key={location.id} delay={index * 0.09} amount={0.08}>
              <TiltCard className="coverage-tilt" maxTilt={3}>
                <article className="coverage-card">
                  <div className="coverage-card__visual">
                    <CoverageArt variant={location.id} ariaLabel={location.artLabel} />
                    <span className="coverage-card__index" aria-hidden="true">
                      {location.index}
                    </span>
                    <span className="coverage-card__tag">
                      <span className="status-dot" aria-hidden="true" />
                      Zona de cobertura
                    </span>
                  </div>
                  <div className="coverage-card__body">
                    <div className="coverage-card__heading">
                      <div>
                        <span className="coverage-card__eyebrow">Localidad</span>
                        <h3>{location.name}</h3>
                      </div>
                      <MapPin className="coverage-card__pin" size={20} aria-hidden="true" />
                    </div>
                    <p>{location.detail}</p>
                    <ActionLink
                      href={waLink(coverageMessage(location.name))}
                      variant="plan"
                      className="coverage-card__cta"
                      leadingIcon={<WhatsAppIcon size={16} />}
                      trailingIcon={<ArrowUpRight size={16} />}
                    >
                      Consultar disponibilidad
                    </ActionLink>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <aside className="coverage-special" aria-labelledby="special-coverage-title">
            <div className="coverage-special__orb" aria-hidden="true" />
            <div className="coverage-special__radar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="coverage-special__copy">
              <span className="coverage-special__badge">
                <Satellite size={14} aria-hidden="true" />
                Cobertura especial
              </span>
              <h3 id="special-coverage-title">
                Hasta <span className="text-gradient">30 Mbps</span> en Cácota y Bábega
              </h3>
              <p>
                En zonas de Cácota y Bábega contamos con alternativas de conectividad de hasta 30
                Mbps por {formatPrice(50000)} mensuales, sujetas a disponibilidad y validación de
                cobertura.
              </p>
              <div className="coverage-special__tags">
                <span>Cácota</span>
                <span>Bábega</span>
                <span>Sujeto a validación</span>
              </div>
            </div>

            <div className="coverage-special__aside">
              <div className="coverage-special__price">
                <span>Tarifa mensual</span>
                <strong>
                  {formatPrice(50000)}
                  <small>COP / mes</small>
                </strong>
                <span className="coverage-special__speed">
                  <Radar size={14} aria-hidden="true" />
                  Hasta 30 Mbps
                </span>
              </div>
              <ActionLink
                href={waLink(waMessages.specialCoverage)}
                variant="whatsapp"
                leadingIcon={<WhatsAppIcon size={18} />}
                className="coverage-special__cta"
              >
                Consultar disponibilidad
              </ActionLink>
            </div>
          </aside>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="coverage__action">
            <div className="coverage__action-copy">
              <span className="coverage__action-icon" aria-hidden="true">
                <Radar size={22} />
              </span>
              <div>
                <h3>La cobertura se valida según tu ubicación exacta.</h3>
                <p>
                  Cuéntanos dónde estás y nuestro equipo revisará la disponibilidad del servicio.
                </p>
              </div>
            </div>
            <ActionLink
              href={waLink(waMessages.coverage)}
              variant="primary"
              leadingIcon={<WhatsAppIcon size={18} />}
            >
              Consultar si llegamos a mi sector
            </ActionLink>
          </div>
          <p className="coverage__disclaimer">
            Las localidades mostradas son referencias de zona. Esta página no representa un mapa
            exacto de cobertura ni coordenadas geográficas.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
