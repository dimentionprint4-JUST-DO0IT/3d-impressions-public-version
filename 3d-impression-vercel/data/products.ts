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
  image: string; // archivo dentro de public/images/
  imageAlt: string;
  photoSlotLabel: string;
  photoSizeHint: string;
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
  image: string,
  imageAlt: string,
  photoSlotLabel: string,
  photoSizeHint: string,
  extra: Partial<Product> = {},
): Product => ({
  id,
  name,
  category,
  min,
  description,
  finishes,
  image,
  imageAlt,
  photoSlotLabel,
  photoSizeHint,
  ...extra,
});

export const products: Product[] = [
  item(
    "essential",
    "Essential",
    "nfc",
    24,
    "Diseño personalizado básico, un color principal, chip NFC programado y el perfil o enlace que elijas.",
    solid,
    "/images/nfc-essential.webp",
    "Llavero NFC Essential de un solo color impreso en 3D con Bambu Lab P1S",
    "Llavero NFC · Essential",
    "1200 × 900 px · WebP",
  ),
  item(
    "signature",
    "Signature",
    "nfc",
    32,
    "Diseño personalizado, acabado multicolor AMS, tu logotipo o identidad visual, NFC programado y probado.",
    ams,
    "/images/nfc-signature.webp",
    "Llavero NFC Signature multicolor con logotipo impreso en Bambu Lab P1S Combo (AMS)",
    "Llavero NFC · Signature AMS",
    "1200 × 900 px · WebP",
    { featured: true },
  ),
  item(
    "custom",
    "Custom Edition",
    "nfc",
    39,
    "Diseño desde cero, composición multicapa, personalización avanzada, acabado especial y NFC.",
    ams,
    "/images/nfc-custom.webp",
    "Llavero NFC Custom Edition multicapa personalizado e impreso en 3D con AMS",
    "Llavero NFC · Custom",
    "1200 × 900 px · WebP",
    { max: 49 },
  ),
  item(
    "duo",
    "Duo (2 Signature)",
    "business",
    58,
    "2 llaveros Signature.",
    ams,
    "/images/nfc-signature.webp",
    "Pack Duo de dos llaveros NFC Signature impresos en 3D",
    "Pack Duo",
    "1200 × 900 px · WebP",
  ),
  item(
    "business-5",
    "Business 5",
    "business",
    135,
    "5 llaveros Signature.",
    ams,
    "/images/nfc-signature.webp",
    "Pack Business de 5 llaveros NFC Signature impresos en 3D",
    "Business 5",
    "1200 × 900 px · WebP",
  ),
  item(
    "business-10",
    "Business 10",
    "business",
    250,
    "10 llaveros Signature.",
    ams,
    "/images/nfc-signature.webp",
    "Pack Business de 10 llaveros NFC Signature impresos en 3D",
    "Business 10",
    "1200 × 900 px · WebP",
  ),
  item(
    "business-25",
    "Business 25",
    "business",
    575,
    "25 llaveros Signature.",
    ams,
    "/images/nfc-signature.webp",
    "Pack Business de 25 llaveros NFC Signature impresos en 3D",
    "Business 25",
    "1200 × 900 px · WebP",
  ),
  item(
    "mini-art",
    "Mini Art",
    "art",
    35,
    "Pieza decorativa compacta.",
    art,
    "/images/art-mini.webp",
    "Pieza decorativa compacta Mini Art impresa en 3D con Bambu Lab P1S (AMS)",
    "Arte 3D · Mini Art",
    "1200 × 900 px · WebP",
    { max: 55 },
  ),
  item(
    "studio-edition",
    "Studio Edition",
    "art",
    65,
    "Pieza de mayor presencia para escritorio o estudio.",
    art,
    "/images/art-studio.webp",
    "Escultura decorativa Studio Edition impresa en 3D para escritorio o estudio",
    "Arte 3D · Studio Edition",
    "1200 × 900 px · WebP",
    { max: 110 },
  ),
  item(
    "signature-art",
    "Signature Art",
    "art",
    120,
    "Pieza protagonista, desarrollada a tu medida.",
    art,
    "/images/art-signature.webp",
    "Obra decorativa Signature Art multicolor a medida impresa en 3D con AMS",
    "Arte 3D · Signature Art",
    "1200 × 900 px · WebP",
    { max: 200, openEnded: true },
  ),
];

export const linkTypes = ["Instagram", "TikTok", "WhatsApp", "Facebook", "LinkedIn", "YouTube", "Sitio web u otro enlace"];

export function formatPrice(p: Pick<Product, "min" | "max" | "openEnded">, qty = 1): string {
  const safeQty = Number.isInteger(qty) && qty >= 1 ? qty : 1;
  const low = `$${p.min * safeQty}`;
  return p.max ? `${low}–$${p.max * safeQty}${p.openEnded ? "+" : ""}` : low;
}
