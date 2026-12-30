import { existsSync } from "node:fs";
import path from "node:path";
import FaqSection from "@/components/FaqSection";
import Storefront from "@/components/Storefront";
import WhatsAppButton from "@/components/WhatsAppButton";
import { products } from "@/data/products";
import { instagramHandle, instagramUrl } from "@/lib/instagram";
import { buildWhatsAppUrl, hasWhatsAppConfigured } from "@/lib/whatsapp";

export default function Home() {
  // Se evalúa al compilar: tras añadir fotos .webp en public/images/, vuelve a desplegar.
  const available = Array.from(
    new Set(
      products
        .filter((p) => p.category !== "business")
        .map((p) => p.image)
        .filter((src) => existsSync(path.join(process.cwd(), "public", src))),
    ),
  );

  const heroWhatsAppMsg =
    "Hola, 3D IMPRESSION. Me interesa un llavero NFC o pieza 3D personalizada.";
  const footerWhatsAppHref = buildWhatsAppUrl(heroWhatsAppMsg);

  return (
    <>
      <div className="topline" aria-hidden="true" />
      <header className="site-header">
        <div className="wrap nav">
          <a className="brand" href="#inicio">
            3D <span>IMPRESSION</span>
          </a>
          <nav className="navlinks" aria-label="Navegación principal">
            <a href="#llaveros">Llaveros NFC</a>
            <a href="#business">Packs Business</a>
            <a href="#arte">Arte 3D</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a
            className="navcta"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Contactar por DM ↗
          </a>
        </div>
      </header>

      <main>
        <div className="wrap">
          <section className="hero" id="inicio">
            <div>
              <div className="eyebrow">Diseño físico · Conexión digital</div>
              <h1>
                Tu identidad.
                <br />
                <em>En un solo toque.</em>
              </h1>
              <p className="hero-copy">
                Llaveros NFC multicolor y arte 3D impresos con Bambu Lab P1S (AMS).
                Objetos creados para representar quién eres y conectar tu mundo digital con el físico.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#llaveros">
                  Explorar piezas <span aria-hidden="true">&nbsp;↘</span>
                </a>
                <a
                  className="btn btn-secondary"
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram DM
                </a>
                <WhatsAppButton message={heroWhatsAppMsg} label="WhatsApp" />
              </div>
              <div className="microproof">
                <span>Personalización a medida</span>
                <span>Multicolor AMS</span>
                <span>NFC programado</span>
              </div>
              <p className="delivery-note">
                <strong>Producción en Bambu Lab P1S (AMS)</strong> · Entrega local en Odessa, TX y envíos disponibles.
              </p>
            </div>

            <div className="hero-stage" aria-label="Representación conceptual de un llavero NFC">
              <div className="halo" aria-hidden="true" />
              <div className="hero-tag" aria-hidden="true">
                <div className="tag-mark">
                  3D<span>.</span>
                </div>
                <div className="tag-line" />
                <div className="tag-small">Toca para conectar</div>
              </div>
              <div className="floating-chip">
                <strong>ONE TOUCH.</strong>
                <small>Un mundo de conexiones.</small>
              </div>
              <div className="nfc-rings" aria-hidden="true">
                )))
              </div>
              <div className="stage-caption">Objeto físico · Identidad digital</div>
            </div>
          </section>
        </div>

        <div className="strip">
          <div className="wrap strip-in">
            <span>
              <b>01</b> Diseño propio
            </span>
            <span>
              <b>02</b> Fabricación 3D
            </span>
            <span>
              <b>03</b> NFC personalizado
            </span>
            <span>
              <b>04</b> Hecho para destacar
            </span>
          </div>
        </div>

        <Storefront available={available} />

        <section className="manifesto" aria-label="Manifiesto de marca">
          <div className="wrap manifesto-in">
            <blockquote>
              Menos papel.
              <br />
              <span>Más presencia.</span>
            </blockquote>
            <p>Diseño cuidado. Tecnología útil. Un objeto físico con identidad propia.</p>
          </div>
        </section>

        <FaqSection />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-in">
          <div>
            <div className="footer-tag">
              3D <span>IMPRESSION</span>
            </div>
            <div className="footer-note">
              No es uno más. Es el tuyo. · Entrega local en Odessa, TX y envíos disponibles.
            </div>
          </div>
          <div className="footer-right">
            <div className="footer-links">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                {instagramHandle} ↗
              </a>
              {hasWhatsAppConfigured && footerWhatsAppHref && (
                <a href={footerWhatsAppHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp ↗
                </a>
              )}
            </div>
            <div className="footer-note">Bambu Lab P1S (AMS) · Diseño físico, conexión digital.</div>
          </div>
        </div>
      </footer>
    </>
  );
}
