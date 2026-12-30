import type { Metadata, Viewport } from "next";
import "./globals.css";

const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelPreview = process.env.VERCEL_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelProd ? `https://${vercelProd}` : vercelPreview ? `https://${vercelPreview}` : "http://localhost:3000");

const title = "3D IMPRESSION | Llaveros NFC multicolor y arte 3D";
const description =
  "Tu identidad. En un solo toque. Llaveros NFC multicolor y arte 3D impresos en Bambu Lab P1S (AMS). Entrega local en Odessa, TX y envíos disponibles.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "es_US",
    siteName: "3D IMPRESSION",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = { themeColor: "#0A0A0A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
