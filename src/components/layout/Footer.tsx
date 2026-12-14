import { ArrowUp, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { navigation } from "../../data/navigation";
import { coverageLocations } from "../../data/coverage";
import { waLink, waMessages, WHATSAPP_DISPLAY } from "../../lib/whatsapp";
import { ActionLink } from "../ui/ActionLink";
import { Logo } from "../ui/Logo";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer animations-paused">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              href="#inicio"
              className="footer__logo"
              aria-label="LNORTE S.A.S Telecomunicaciones, volver al inicio"
            >
              <Logo />
            </a>
            <p className="footer__description">
              Conectando comunidades y acercando el futuro digital a nuestra región.
            </p>
            <ActionLink
              href={waLink(waMessages.general)}
              variant="whatsapp"
              className="footer__whatsapp"
              leadingIcon={<WhatsAppIcon size={18} />}
            >
              Hablar por WhatsApp
            </ActionLink>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">Contacto</h2>
            <ul className="footer__contact-list">
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>
                  Chitagá, Norte de Santander
                  <small>Colombia</small>
                </span>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+573224562025">{WHATSAPP_DISPLAY}</a>
              </li>
              <li>
                <WhatsAppIcon size={16} />
                <a href={waLink(waMessages.general)} target="_blank" rel="noopener noreferrer">
                  WhatsApp comercial
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">Enlaces rápidos</h2>
            <nav aria-label="Navegación del pie de página">
              <ul className="footer__links">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a href={item.href}>
                      <span>{item.label}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">Cobertura</h2>
            <ul className="footer__coverage">
              {coverageLocations.map((location) => (
                <li key={location.id}>
                  <span className="status-dot" aria-hidden="true" />
                  {location.name}
                </li>
              ))}
            </ul>
            <p className="footer__coverage-note">
              Disponibilidad sujeta a validación de cobertura en tu ubicación.
            </p>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          <span>LNORTE</span>
          <small>CONECTAMOS TU MUNDO CON EL FUTURO</small>
        </div>

        <div className="footer__bottom">
          <p>
            © {currentYear} LNORTE S.A.S Telecomunicaciones. Todos los derechos reservados.
          </p>
          <div className="footer__bottom-links">
            <span>Chitagá · Norte de Santander · Colombia</span>
            <a href="#inicio" className="footer__top-link">
              Volver arriba
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="footer__legal">
          Los precios publicados corresponden a la tarifa mensual informada por la empresa. La
          disponibilidad de los planes y de la cobertura especial está sujeta a validación en tu
          ubicación. Consulta condiciones adicionales con nuestro equipo por WhatsApp.
        </p>
      </div>
    </footer>
  );
}
