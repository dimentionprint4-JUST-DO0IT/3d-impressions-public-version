// Constante fácil de editar para activar el botón secundario de WhatsApp.
// Escribe solo dígitos con código de país, sin "+", espacios ni guiones (ejemplo: "14325550199").
// Déjalo vacío ("") mientras no tengas un número listo; así no se inventa ni se rompe ningún enlace.
export const WHATSAPP_NUMBER = "14322313018";

function normalizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 ? digits : "";
}

const cleanNumber = normalizeWhatsAppDigits(WHATSAPP_NUMBER);

export const hasWhatsAppConfigured = Boolean(cleanNumber);

export function buildWhatsAppUrl(message?: string): string | null {
  if (!cleanNumber) return null;
  const query = message?.trim() ? `?text=${encodeURIComponent(message.trim())}` : "";
  return `https://wa.me/${cleanNumber}${query}`;
}
