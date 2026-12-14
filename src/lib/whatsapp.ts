export const WHATSAPP_NUMBER = "573224562025";
export const WHATSAPP_DISPLAY = "+57 322 456 2025";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * Construye un enlace de WhatsApp con el mensaje correctamente codificado.
 * El número es siempre el canal comercial oficial de LNORTE.
 */
export function waLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  general:
    "Hola, quiero información sobre los servicios de LNORTE S.A.S.",
  contract:
    "Hola, estoy interesado en contratar Internet con LNORTE S.A.S. Me gustaría recibir información sobre los planes disponibles.",
  coverage:
    "Hola, quiero consultar si LNORTE S.A.S tiene cobertura de Internet en mi sector. Mi ubicación es:",
  plans:
    "Hola, quiero recibir información sobre los planes de Internet disponibles de LNORTE S.A.S. Mi zona es:",
  installation:
    "Hola, quiero solicitar información sobre la instalación del servicio de Internet de LNORTE S.A.S. Mi ubicación es:",
  commercial:
    "Hola, quiero hablar con el equipo comercial de LNORTE S.A.S sobre sus servicios de Internet.",
  specialCoverage:
    "Hola, quiero consultar la alternativa de cobertura especial de hasta 30 Mbps por $50.000 mensuales de LNORTE S.A.S. para Cácota o Bábega. Mi ubicación es:",
} as const;

export function planMessage(speed: number, price: number, zone: "urbano" | "rural"): string {
  const zoneLabel = zone === "urbano" ? "zona urbana" : "zona rural";
  return `Hola, quiero contratar el plan de ${speed} megas (${zoneLabel}) por ${formatPrice(
    price,
  )} mensuales de LNORTE S.A.S. ¿Me pueden brindar información sobre disponibilidad e instalación?`;
}

export function coverageMessage(location: string): string {
  return `Hola, quiero consultar disponibilidad de Internet de LNORTE S.A.S en ${location}. Mi ubicación es:`;
}

export function formatPrice(price: number): string {
  return `$${price.toLocaleString("es-CO")}`;
}
