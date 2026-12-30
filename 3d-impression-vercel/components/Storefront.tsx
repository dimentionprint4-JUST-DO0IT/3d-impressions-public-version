"use client";

import { useState } from "react";
import { formatPrice, products, type Category, type Product } from "@/data/products";
import { instagramUrl } from "@/lib/instagram";
import OrderDrawer from "./OrderDrawer";
import WhatsAppButton from "./WhatsAppButton";

function CameraPlaceholderIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="photo-placeholder-icon"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

function PriceTag({ product }: { product: Product }) {
  return (
    <span className="price">
      {formatPrice(product)}
      <small className="price-currency">USD</small>
    </span>
  );
}

export default function Storefront({ available }: { available: string[] }) {
  const [selected, setSelected] = useState<Product | null>(null);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const by = (c: Category) => products.filter((p) => p.category === c);

  // Muestra <img> real si el archivo .webp existe en public/images/ y carga bien.
  // Mientras tanto presenta un espacio fotográfico limpio y sin errores 404.
  const renderMedia = (p: Product) => {
    const canShowImage = available.includes(p.image) && !failedImages.includes(p.image);
    const fileName = p.image.split("/").pop() ?? p.image;

    return (
      <div className="product-media">
        {canShowImage ? (
          <img
            src={p.image}
            alt={p.imageAlt}
            loading="lazy"
            decoding="async"
            className="product-photo"
            onError={() =>
              setFailedImages((prev) => (prev.includes(p.image) ? prev : [...prev, p.image]))
            }
          />
        ) : (
          <div className={`photo-placeholder ${p.featured ? "is-featured" : ""}`}>
            <CameraPlaceholderIcon />
            <span className="photo-placeholder-label">{p.photoSlotLabel}</span>
            <span className="photo-placeholder-sub">Espacio para foto real P1S / AMS</span>
            <span className="photo-placeholder-file">
              {fileName} · {p.photoSizeHint}
            </span>
          </div>
        )}
      </div>
    );
  };

  const businessWhatsAppMsg =
    "Hola, 3D IMPRESSION. Quiero consultar un Pack Business de llaveros NFC Signature.";

  return (
    <>
      <section className="section wrap" id="llaveros" aria-labelledby="llaveros-title">
        <div className="section-head">
          <div>
            <div className="eyebrow">La colección</div>
            <h2 id="llaveros-title">Llaveros NFC</h2>
          </div>
          <p className="section-intro">
            Tu Instagram, portafolio o contacto, integrado en una pieza física hecha para acompañarte.
          </p>
        </div>
        <div className="grid3">
          {by("nfc").map((p) => (
            <article key={p.id} className={`product-card ${p.featured ? "featured" : ""}`}>
              {renderMedia(p)}
              <div className="card-meta">
                <h3>{p.name}</h3>
                <PriceTag product={p} />
              </div>
              {p.featured && <span className="tag-feature">Más elegido</span>}
              <p>{p.description}</p>
              <button
                type="button"
                onClick={() => setSelected(p)}
                aria-label={`Personalizar ${p.name}`}
                className={`btn ${p.featured ? "btn-primary" : "btn-secondary"}`}
              >
                Personalizar
              </button>
            </article>
          ))}
        </div>
        <p className="catalog-note">
          Precios en USD · Impresión en Bambu Lab P1S (AMS) · Entrega local en Odessa, TX y envíos disponibles.
        </p>
      </section>

      <section className="packs wrap" id="business" aria-labelledby="business-title">
        <div className="packs-panel">
          <div className="packs-copy">
            <div className="eyebrow">Para equipos y negocios</div>
            <h2 id="business-title">
              Una identidad.
              <br />
              <span className="copper">Todo tu equipo.</span>
            </h2>
            <p>
              Llaveros Signature con una misma línea visual y enlaces individuales cuando cada persona necesita compartir su propio perfil.
            </p>
            <div className="packs-actions">
              <a
                className="btn btn-secondary"
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por Instagram
              </a>
              <WhatsAppButton message={businessWhatsAppMsg} label="WhatsApp" />
            </div>
          </div>
          <div className="pack-list">
            {by("business").map((p) => (
              <div key={p.id} className="pack-row">
                <div>
                  <strong>{p.name}</strong>
                  <span className="pack-desc">{p.description}</span>
                </div>
                <PriceTag product={p} />
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  aria-label={`Elegir ${p.name}`}
                  className="btn btn-secondary"
                >
                  Elegir
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="art-section wrap" id="arte" aria-labelledby="arte-title">
        <div className="section-head">
          <div>
            <div className="eyebrow">Piezas de autor</div>
            <h2 id="arte-title">Arte y objetos 3D</h2>
          </div>
          <p className="section-intro">
            Volumen, color y geometría para convertir una idea en una pieza que ocupa su propio espacio.
          </p>
        </div>
        <div className="grid3">
          {by("art").map((p) => (
            <article key={p.id} className="product-card art-card">
              {renderMedia(p)}
              <div className="card-meta">
                <h3>{p.name}</h3>
                <PriceTag product={p} />
              </div>
              <p>{p.description}</p>
              <button
                type="button"
                onClick={() => setSelected(p)}
                aria-label={`Consultar ${p.name}`}
                className="btn btn-secondary"
              >
                Consultar pieza
              </button>
            </article>
          ))}
        </div>
      </section>

      {selected && (
        <OrderDrawer
          key={selected.id}
          product={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
