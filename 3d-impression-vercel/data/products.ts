// Edita aquí precios (USD), textos, colores e imágenes.
export type Category = "nfc" | "business" | "art";

export interface Product {
  id: string;
  name: string;
  category: Category;
  min: number;
  max?: number;
  openEnded?: boolean; // muestra "+"
  description: string;
  finishes: string[];
  image: string; // archivo dentro de public/
  featured?: boolean;
  shopifyVariantId?: string;
}

const solid = ["Negro", "Blanco", "Gris plata", "Cobre"];
const ams = ["Negro obsidiana + Cobre", "Negro + Blanco", "Blanco + Plata", "Colores de mi marca"];
const art = ["Monocromo", "Multicolor AMS", "A definir por mensaje"];

const item = (
  id: string,
  name: string,
  category: Category,
  min: number,
  description: string,
  finishes: string[],
  extra: Partial<Product> = {},
): Product => ({ id, name, category, min, description, finishes, image: `/images/${id}.jpg`, ...extra });

export const products: Product[] = [
  item("essential", "Essential", "nfc", 24, "Diseño personalizado básico, un color principal, chip NFC programado y el perfil o enlace que elijas.", solid),
  item("signature", "Signature", "nfc", 32, "Diseño personalizado, acabado multicolor AMS, tu logotipo o identidad visual, NFC programado y probado.", ams, { featured: true }),
  item("custom", "Custom Edition", "nfc", 39, "Diseño desde cero, composición multicapa, personalización avanzada, acabado especial y NFC.", ams, { max: 49 }),
  item("duo", "Duo (2 Signature)", "business", 58, "2 llaveros Signature.", ams),
  item("business-5", "Business 5", "business", 135, "5 llaveros Signature.", ams),
  item("business-10", "Business 10", "business", 250, "10 llaveros Signature.", ams),
  item("business-25", "Business 25", "business", 575, "25 llaveros Signature.", ams),
  item("mini-art", "Mini Art", "art", 35, "Pieza decorativa compacta.", art, { max: 55 }),
  item("studio-edition", "Studio Edition", "art", 65, "Pieza de mayor presencia para escritorio o estudio.", art, { max: 110 }),
  item("signature-art", "Signature Art", "art", 120, "Pieza protagonista, desarrollada a tu medida.", art, { max: 200, openEnded: true }),
];

export const linkTypes = ["Instagram", "TikTok", "WhatsApp", "Facebook", "LinkedIn", "YouTube", "Sitio web u otro enlace"];

export function formatPrice(p: Pick<Product, "min" | "max" | "openEnded">, qty = 1): string {
  const safeQty = Number.isInteger(qty) && qty >= 1 ? qty : 1;
  const low = `$${p.min * safeQty}`;
  return p.max ? `${low}–$${p.max * safeQty}${p.openEnded ? "+" : ""}` : low;
}
