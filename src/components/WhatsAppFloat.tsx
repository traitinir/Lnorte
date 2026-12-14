import { waLink, waMessages } from "../lib/whatsapp";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(waMessages.general)}
      className="wa-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="¿Necesitas Internet? Escríbenos por WhatsApp"
    >
      <span className="wa-float__tooltip" aria-hidden="true">
        ¿Necesitas Internet? Escríbenos
      </span>
      <span className="wa-float__pulse" aria-hidden="true" />
      <span className="wa-float__pulse wa-float__pulse--delayed" aria-hidden="true" />
      <span className="wa-float__icon">
        <WhatsAppIcon size={29} />
      </span>
    </a>
  );
}
