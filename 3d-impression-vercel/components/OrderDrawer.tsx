"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatPrice, linkTypes, type Product } from "@/data/products";
import {
  buildOrderMessage,
  copyText,
  instagramHandle,
  instagramUrl,
  isValidQuantity,
  validateOrder,
  type OrderValidationErrors,
} from "@/lib/instagram";
import WhatsAppButton from "./WhatsAppButton";

export default function OrderDrawer({ product, onClose }: { product: Product; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const linkInputRef = useRef<HTMLInputElement>(null);
  const qtyInputRef = useRef<HTMLInputElement>(null);
  const finishSelectRef = useRef<HTMLSelectElement>(null);

  const [finish, setFinish] = useState(product.finishes[0]);
  const [linkType, setLinkType] = useState(linkTypes[0]);
  const [link, setLink] = useState("");
  const [quantityInput, setQuantityInput] = useState("1");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<boolean | null>(null);
  const [recopyFeedback, setRecopyFeedback] = useState<string | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const parsedQuantity = /^\d+$/.test(quantityInput.trim()) ? Number(quantityInput.trim()) : Number.NaN;
  const orderData = { product, finish, linkType, link, quantity: parsedQuantity, note };
  const message = buildOrderMessage(orderData);
  const validQty = isValidQuantity(parsedQuantity);

  async function copy(isRecopy = false) {
    const ok = await copyText(message);
    setCopied(ok);
    if (isRecopy) {
      setRecopyFeedback(ok ? "¡Copiado otra vez!" : "No se pudo copiar automáticamente. Usa el cuadro de texto.");
    }
  }

  function stepQuantity(delta: number) {
    const current = isValidQuantity(parsedQuantity) ? parsedQuantity : 1;
    const next = Math.min(99, Math.max(1, current + delta));
    setQuantityInput(String(next));
    if (errors.quantity) {
      setErrors((prev) => ({ ...prev, quantity: undefined }));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validateOrder(orderData);
    if (!validation.valid) {
      setErrors(validation.errors);
      if (validation.errors.finish) finishSelectRef.current?.focus();
      else if (validation.errors.link) linkInputRef.current?.focus();
      else if (validation.errors.quantity) qtyInputRef.current?.focus();
      return;
    }
    setErrors({});
    setRecopyFeedback(null);
    setCopied(null);
    setSent(true);
    void copy(false);
  }

  const linkPlaceholder =
    linkType === "Sitio web u otro enlace"
      ? "https://tusitio.com"
      : linkType === "WhatsApp"
        ? "+1 555 123 4567"
        : "@tuusuario o enlace del perfil";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      aria-labelledby="order-title"
      className="order-dialog"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="eyebrow">Personaliza tu pieza</div>
            <h2 id="order-title" className="mt-1 truncate text-2xl font-bold tracking-tight">
              {product.name}
            </h2>
            <p className="price mt-0.5 text-sm">
              {formatPrice(product)}
              <small className="price-currency">USD</small>
            </p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Cerrar"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-silver/30 bg-transparent text-xl text-silver transition-colors hover:border-copper hover:text-ivory"
          >
            ×
          </button>
        </div>

        {!sent ? (
          <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-4">
            {errors.general && (
              <p role="alert" className="rounded-xl border border-copper/60 bg-copper/10 px-3 py-2 text-sm text-ivory">
                {errors.general}
              </p>
            )}

            <label className="block text-sm font-medium text-ivory">
              Color o acabado
              <select
                ref={finishSelectRef}
                className="field font-normal"
                value={finish}
                aria-invalid={Boolean(errors.finish)}
                aria-describedby={errors.finish ? "finish-error" : undefined}
                onChange={(e) => {
                  setFinish(e.target.value);
                  if (errors.finish) setErrors((prev) => ({ ...prev, finish: undefined }));
                }}
              >
                {product.finishes.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
              {errors.finish && (
                <span id="finish-error" role="alert" className="mt-1 block text-xs text-copper">
                  {errors.finish}
                </span>
              )}
            </label>

            {product.category !== "art" && (
              <>
                <label className="block text-sm font-medium text-ivory">
                  Red social o enlace NFC
                  <select
                    className="field font-normal"
                    value={linkType}
                    onChange={(e) => {
                      setLinkType(e.target.value);
                      if (errors.link) setErrors((prev) => ({ ...prev, link: undefined }));
                    }}
                  >
                    {linkTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-medium text-ivory">
                  Usuario, número o URL <span className="font-normal text-silver">(opcional)</span>
                  <input
                    ref={linkInputRef}
                    className="field font-normal"
                    value={link}
                    maxLength={200}
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder={linkPlaceholder}
                    aria-invalid={Boolean(errors.link)}
                    aria-describedby={errors.link ? "link-error" : "link-hint"}
                    onChange={(e) => {
                      setLink(e.target.value);
                      if (errors.link) setErrors((prev) => ({ ...prev, link: undefined }));
                    }}
                  />
                  {errors.link ? (
                    <span id="link-error" role="alert" className="mt-1 block text-xs text-copper">
                      {errors.link}
                    </span>
                  ) : (
                    <span id="link-hint" className="mt-1 block text-xs font-normal text-silver">
                      También puedes enviarlo después por mensaje directo.
                    </span>
                  )}
                </label>
              </>
            )}

            <div>
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="order-qty" className="text-sm font-medium text-ivory">
                  Cantidad
                </label>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-silver/30 bg-transparent text-lg font-semibold text-ivory transition-colors hover:border-copper hover:text-copper"
                    aria-label="Restar uno"
                    onClick={() => stepQuantity(-1)}
                  >
                    −
                  </button>
                  <input
                    ref={qtyInputRef}
                    id="order-qty"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={99}
                    step={1}
                    className="w-16 rounded-xl border border-silver/30 bg-obsidian py-2 text-center text-lg font-medium text-ivory focus:border-copper focus:outline-none"
                    value={quantityInput}
                    aria-invalid={Boolean(errors.quantity)}
                    aria-describedby={errors.quantity ? "qty-error" : undefined}
                    onChange={(e) => {
                      setQuantityInput(e.target.value);
                      if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: undefined }));
                    }}
                  />
                  <button
                    type="button"
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-silver/30 bg-transparent text-lg font-semibold text-ivory transition-colors hover:border-copper hover:text-copper"
                    aria-label="Sumar uno"
                    onClick={() => stepQuantity(1)}
                  >
                    +
                  </button>
                </div>
              </div>
              {errors.quantity && (
                <p id="qty-error" role="alert" className="mt-1 text-right text-xs text-copper">
                  {errors.quantity}
                </p>
              )}
            </div>

            <label className="block text-sm font-medium text-ivory">
              Nota <span className="font-normal text-silver">(opcional)</span>
              <textarea
                className="field font-normal"
                rows={2}
                maxLength={400}
                placeholder="Cuéntanos algún detalle de tu diseño…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </label>

            <div className="flex items-baseline justify-between gap-3 border-t border-ivory/12 pt-4">
              <span className="text-sm text-silver">Subtotal estimado</span>
              <strong className="price text-2xl">
                {validQty ? (
                  <>
                    {formatPrice(product, parsedQuantity)}
                    <small className="price-currency">USD</small>
                  </>
                ) : (
                  "—"
                )}
              </strong>
            </div>

            <div className="grid gap-2.5 pt-1">
              <button type="submit" className="btn btn-primary w-full">
                Pedir por Instagram ↗
              </button>
              <button
                type="button"
                onClick={() => ref.current?.close()}
                className="btn btn-secondary w-full"
              >
                Seguir explorando
              </button>
            </div>

            <p className="text-xs text-silver">
              Producción en Bambu Lab P1S (AMS). Entrega local en Odessa, TX y envíos disponibles. El precio final y plazo se confirman antes de fabricar.
            </p>
          </form>
        ) : (
          <div className="mt-5 space-y-3">
            <p role="status" className={copied ? "font-bold text-status" : "font-medium text-ivory"}>
              {copied === null
                ? "Copiando tu pedido…"
                : copied
                  ? "Pedido copiado al portapapeles."
                  : "No se pudo copiar automáticamente. Mantén presionado el texto para copiarlo."}
            </p>

            <div className="rounded-2xl border border-copper/40 bg-obsidian p-3.5 text-sm">
              <p className="font-semibold text-ivory">Toca Mensaje, pega tu pedido y envíalo.</p>
              <p className="mt-1 text-silver">
                Al abrir {instagramHandle}, el pedido no nos llega hasta que envíes el mensaje.
              </p>
            </div>

            <textarea
              readOnly
              aria-label="Resumen del pedido"
              className="field font-mono text-xs leading-relaxed"
              rows={9}
              value={message}
              onFocus={(e) => e.currentTarget.select()}
            />

            <div className="grid gap-2.5 pt-1">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full"
              >
                Abrir Instagram ↗
              </a>
              <WhatsAppButton
                message={message}
                label="Enviar por WhatsApp"
                className="btn btn-secondary"
                fullWidth
              />
              <button type="button" onClick={() => void copy(true)} className="btn btn-secondary w-full">
                Copiar otra vez
              </button>
            </div>

            {recopyFeedback && (
              <p role="status" className="text-center text-xs font-medium text-status">
                {recopyFeedback}
              </p>
            )}

            <button
              type="button"
              onClick={() => {
                setSent(false);
                setCopied(null);
                setRecopyFeedback(null);
              }}
              className="w-full py-2 text-sm text-silver underline underline-offset-4 transition-colors hover:text-ivory"
            >
              Editar pedido
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
