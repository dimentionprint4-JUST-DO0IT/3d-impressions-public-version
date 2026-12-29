"use client";

import Image from "next/image";
import { useState } from "react";
import { formatPrice, products, type Category, type Product } from "@/data/products";
import { instagramUrl } from "@/lib/instagram";
import OrderDrawer from "./OrderDrawer";

export default function Storefront({ available }: { available: string[] }) {
  const [selected, setSelected] = useState<Product | null>(null);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const by = (c: Category) => products.filter((p) => p.category === c);

  // Foto real si existe en public/images/ y carga bien; si no, pieza conceptual 3D (sin errores 404).
  const renderVisual = (p: Product, kind: "nfc" | "art") => {
    const canShowImage = available.includes(p.image) && !failedImages.includes(p.image);
    return (
      <div className={`product-visual ${canShowImage ? "has-photo" : ""}`}>
        {canShowImage ? (
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(min-width: 851px) 340px, (min-width: 601px) 45vw, 112px"
            className="object-cover"
            onError={() =>
              setFailedImages((prev) => (prev.includes(p.image) ? prev : [...prev, p.image]))
            }
          />
        ) : kind === "art" ? (
          <div className="art-shape" aria-hidden="true" />
        ) : (
          <div
            className={`key-mini ${p.featured ? "is-featured" : ""}`}
            aria-hidden="true"
          >
            <span className="hole" />
            <b>
              3D<span>.</span>
            </b>
            <i />
            <small>NFC · AMS</small>
          </div>
        )}
      </div>
    );
  };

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
              {renderVisual(p, "nfc")}
              <div className="card-meta">
                <h3>{p.name}</h3>
                <div className="price">{formatPrice(p)}</div>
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
            <a
              className="btn btn-secondary"
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar un pack
            </a>
          </div>
          <div className="pack-list">
            {by("business").map((p) => (
              <div key={p.id} className="pack-row">
                <div>
                  <strong>{p.name}</strong>
                  <span className="pack-desc">{p.description}</span>
                </div>
                <span className="price">{formatPrice(p)}</span>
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
              {renderVisual(p, "art")}
              <div className="card-meta">
                <h3>{p.name}</h3>
                <div className="price">{formatPrice(p)}</div>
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
