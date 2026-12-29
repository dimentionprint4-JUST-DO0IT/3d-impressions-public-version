import { formatPrice, type Product } from "@/data/products";

const FALLBACK_USERNAME = "print3dimention";
const USERNAME_PATTERN = /^[A-Za-z0-9._]{1,30}$/;

function normalizeUsername(raw?: string): string {
  if (!raw) return FALLBACK_USERNAME;
  let cleaned = raw.trim();
  // Permite que el valor venga como URL completa o con @ inicial
  cleaned = cleaned.replace(/^https?:\/\/(?:www\.)?instagram\.com\//i, "");
  cleaned = cleaned.split(/[/?#]/)[0]?.replace(/^@+/, "").trim() ?? "";
  return USERNAME_PATTERN.test(cleaned) ? cleaned : FALLBACK_USERNAME;
}

const username = normalizeUsername(process.env.NEXT_PUBLIC_IG_USERNAME);

export const instagramHandle = `@${username}`;
export const instagramUrl = `https://www.instagram.com/${username}/`;

export interface Order {
  product: Product;
  finish: string;
  linkType: string;
  link: string;
  quantity: number;
  note: string;
}

export interface OrderValidationErrors {
  finish?: string;
  link?: string;
  quantity?: string;
  general?: string;
}

export function isValidQuantity(qty: number): boolean {
  return Number.isInteger(qty) && qty >= 1 && qty <= 99;
}

function isValidHttpUrl(raw: string, allowBareDomain: boolean): boolean {
  const value = raw.trim();
  if (!value || /\s/.test(value)) return false;
  if (/^(javascript|data|vbscript|file|ftp|mailto|tel):/i.test(value)) return false;

  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(value);
  if (!hasScheme && !allowBareDomain) return false;

  const candidate = hasScheme ? value : `https://${value}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    const host = parsed.hostname;
    if (!host || !host.includes(".")) return false;
    const tld = host.split(".").pop() ?? "";
    return tld.length >= 2 && /^[a-z0-9.-]+$/i.test(host);
  } catch {
    return false;
  }
}

function isValidWhatsApp(value: string): boolean {
  if (/^https?:\/\/|wa\.me\/|whatsapp\.com\//i.test(value)) {
    return isValidHttpUrl(value, true);
  }
  const phoneAllowed = /^[+\d\s().-]+$/.test(value);
  const digits = value.replace(/\D/g, "");
  return phoneAllowed && digits.length >= 7 && digits.length <= 15;
}

function isValidSocialValue(value: string): boolean {
  const looksLikeUrlOrScheme = /:\/\/|www\.|^(javascript|data|vbscript|file|ftp|mailto|tel):/i.test(value);
  if (looksLikeUrlOrScheme) {
    return isValidHttpUrl(value, true);
  }
  if (/\s/.test(value)) return false;
  const cleaned = value.replace(/^@/, "");
  return cleaned.length >= 1 && cleaned.length <= 100 && /^[A-Za-z0-9._\-/+]+$/.test(cleaned);
}

export function validateOrder(o: Order): { valid: boolean; errors: OrderValidationErrors } {
  const errors: OrderValidationErrors = {};

  if (!o.product?.id || !o.product?.name) {
    errors.general = "Selecciona un producto válido antes de continuar.";
  }

  if (!o.finish?.trim()) {
    errors.finish = "Selecciona un color o acabado.";
  }

  if (!isValidQuantity(o.quantity)) {
    errors.quantity = "Introduce una cantidad entera entre 1 y 99.";
  }

  if (o.product?.category !== "art") {
    const rawLink = o.link ?? "";
    const trimmedLink = rawLink.trim();

    if (rawLink.length > 0 && trimmedLink.length === 0) {
      errors.link = "Escribe un usuario, número o URL válido, o deja el campo vacío.";
    } else if (trimmedLink.length > 0) {
      if (o.linkType === "Sitio web u otro enlace") {
        if (!isValidHttpUrl(trimmedLink, true)) {
          errors.link = "Introduce una URL válida (por ejemplo, https://tusitio.com).";
        }
      } else if (o.linkType === "WhatsApp") {
        if (!isValidWhatsApp(trimmedLink)) {
          errors.link = "Introduce un número de WhatsApp válido (7 a 15 dígitos) o enlace wa.me.";
        }
      } else if (!isValidSocialValue(trimmedLink)) {
        errors.link = "Introduce un usuario válido (sin espacios) o una URL http(s) válida.";
      }
    }
  }

  const valid = Object.keys(errors).length === 0;
  if (valid && buildOrderMessage(o).trim().length === 0) {
    errors.general = "El pedido no puede estar vacío.";
    return { valid: false, errors };
  }

  return { valid, errors };
}

export function buildOrderMessage(o: Order): string {
  if (!o.product?.name?.trim()) return "";
  const safeQty = isValidQuantity(o.quantity) ? o.quantity : 1;
  const finish = o.finish.trim() || o.product.finishes[0] || "Por definir";
  const trimmedLink = o.link.trim();
  const trimmedNote = o.note.trim();

  return [
    "Hola, 3D IMPRESSION. Quiero hacer este pedido:",
    "",
    `Producto: ${o.product.name}`,
    `Color/acabado: ${finish}`,
    o.product.category !== "art" && `Enlace NFC: ${o.linkType}${trimmedLink ? ` (${trimmedLink})` : ""}`,
    `Cantidad: ${safeQty}`,
    trimmedNote && `Nota: ${trimmedNote}`,
    "",
    `Subtotal estimado: ${formatPrice(o.product, safeQty)} USD`,
  ].filter((line): line is string => Boolean(line || line === "")).join("\n");
}

function legacyCopy(text: string): boolean {
  if (typeof document === "undefined") return false;
  const prevActive = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const selection = typeof window !== "undefined" ? window.getSelection() : null;
  const savedRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0).cloneRange() : null;

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("aria-hidden", "true");
  area.tabIndex = -1;
  area.readOnly = true;
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "0";
  area.style.width = "1px";
  area.style.height = "1px";
  area.style.padding = "0";
  area.style.border = "0";
  area.style.outline = "0";
  area.style.boxShadow = "none";
  area.style.background = "transparent";
  area.style.opacity = "0.01";
  area.style.fontSize = "16px"; // Evita zoom automático en Safari iOS.

  // Dentro del <dialog> abierto; fuera de él el top-layer bloquea la selección.
  const container = document.querySelector("dialog[open]") ?? document.body;
  container.appendChild(area);

  let ok = false;
  try {
    area.focus({ preventScroll: true });
    area.select();
    area.setSelectionRange(0, text.length);

    // Respaldo de selección explícita para Safari iOS / WebView de Instagram.
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(area);
      selection.removeAllRanges();
      selection.addRange(range);
      area.setSelectionRange(0, text.length);
    }

    ok = document.execCommand("copy");
  } catch {
    ok = false;
  } finally {
    area.remove();
    if (selection) {
      selection.removeAllRanges();
      if (savedRange) {
        try { selection.addRange(savedRange); } catch { /* noop */ }
      }
    }
    prevActive?.focus({ preventScroll: true });
  }
  return ok;
}

export async function copyText(text: string): Promise<boolean> {
  if (!text.trim() || typeof document === "undefined") return false;

  const hasClipboard =
    typeof navigator !== "undefined" &&
    typeof navigator.clipboard?.writeText === "function" &&
    typeof window !== "undefined" &&
    window.isSecureContext;

  if (!hasClipboard) {
    return legacyCopy(text);
  }

  // En Safari iOS y navegadores internos (Instagram/Facebook), un reject tras await
  // pierde el gesto de usuario; ejecutamos el respaldo síncrono primero en esos entornos.
  const isStrictWebView = /iPad|iPhone|iPod|Instagram|FBAN|FBAV/i.test(navigator.userAgent ?? "");
  const syncFallbackOk = isStrictWebView ? legacyCopy(text) : false;

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return syncFallbackOk || legacyCopy(text);
  }
}
