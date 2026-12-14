import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { waLink, waMessages, WHATSAPP_DISPLAY } from "../../lib/whatsapp";
import { ActionLink } from "../ui/ActionLink";
import { Reveal } from "../ui/Reveal";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

export function CTA() {
  return (
    <section
      id="contacto"
      className="cta-section animations-paused"
      aria-labelledby="cta-title"
    >
      <div className="container">
        <Reveal amount={0.08}>
          <div className="cta-panel">
            <div className="cta-panel__grid" aria-hidden="true" />
            <div className="cta-panel__orb cta-panel__orb--one" aria-hidden="true" />
            <div className="cta-panel__orb cta-panel__orb--two" aria-hidden="true" />
            <div className="cta-panel__watermark" aria-hidden="true">
              LNORTE
            </div>

            <svg
              className="cta-panel__waves"
              viewBox="0 0 1440 520"
              preserveAspectRatio="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="cta-wave-a" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00D9FF" stopOpacity="0" />
                  <stop offset="0.35" stopColor="#00D9FF" stopOpacity="0.7" />
                  <stop offset="0.72" stopColor="#D4FAFF" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#754BFF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="cta-wave-b" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#754BFF" stopOpacity="0" />
                  <stop offset="0.42" stopColor="#754BFF" stopOpacity="0.5" />
                  <stop offset="0.8" stopColor="#00D9FF" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#00D9FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g className="cta-panel__wave-group">
                <path d="M-200 360C80 280 280 450 540 370s460-130 720-30 340 150 480 58" fill="none" stroke="url(#cta-wave-a)" strokeWidth="1" />
                <path d="M-200 388C80 308 280 478 540 398s460-130 720-30 340 150 480 58" fill="none" stroke="url(#cta-wave-b)" strokeWidth="1.4" />
                <path d="M-200 420C80 340 280 510 540 430s460-130 720-30 340 150 480 58" fill="none" stroke="url(#cta-wave-a)" strokeWidth="0.7" strokeOpacity="0.7" />
              </g>
            </svg>

            <div className="cta-panel__content">
              <span className="cta-panel__eyebrow">
                <span className="status-dot" aria-hidden="true" />
                Hablemos de tu conexión
              </span>

              <h2 id="cta-title">¿Listo para conectarte?</h2>
              <p>
                Tu próxima conexión comienza con una conversación. Nuestro equipo está listo para
                ayudarte a encontrar una alternativa de Internet para tu hogar o negocio.
              </p>

              <div className="cta-panel__actions">
                <ActionLink
                  href={waLink(waMessages.contract)}
                  variant="whatsapp"
                  className="cta-panel__primary"
                  leadingIcon={<WhatsAppIcon size={20} />}
                >
                  Contratar por WhatsApp
                </ActionLink>
                <ActionLink
                  href={waLink(waMessages.coverage)}
                  variant="secondary"
                  leadingIcon={<MapPin size={18} />}
                  trailingIcon={<ArrowUpRight size={17} />}
                >
                  Consultar cobertura
                </ActionLink>
              </div>

              <div className="cta-panel__contact">
                <a href="tel:+573224562025" className="cta-panel__phone">
                  <Phone size={15} aria-hidden="true" />
                  {WHATSAPP_DISPLAY}
                </a>
                <span className="cta-panel__contact-divider" aria-hidden="true" />
                <span>Chitagá, Norte de Santander</span>
              </div>
            </div>

            <div className="cta-panel__corner cta-panel__corner--top" aria-hidden="true">
              <span>CONTACTO / 09</span>
            </div>
            <div className="cta-panel__corner cta-panel__corner--bottom" aria-hidden="true">
              <span className="status-dot" />
              <span>CANAL WHATSAPP DISPONIBLE</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
