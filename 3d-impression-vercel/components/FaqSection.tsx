const faqs: [string, string][] = [
  ["¿Cómo funciona el llavero NFC?", "Lleva un chip que guarda tu enlace. Al acercar un teléfono compatible, aparece el aviso para abrirlo."],
  ["¿Funciona con iPhone y Android?", "Sí, con teléfonos que tengan NFC. Los iPhone XS o posteriores lo leen directamente con la pantalla encendida; algunos modelos anteriores necesitan un lector. En Android, el NFC debe estar activado."],
  ["¿Necesito descargar una aplicación?", "En la mayoría de teléfonos recientes, no."],
  ["¿Puedo poner mi propio logo?", "Sí, en Signature, Custom Edition y los packs Business. Envíalo por mensaje directo en la mejor calidad que tengas."],
  ["¿Cómo se imprimen los llaveros y piezas 3D?", "Se fabrican en impresión 3D multicolor con Bambu Lab P1S Combo (AMS), integrando los colores directamente en la pieza."],
  ["¿Puedo cambiar el enlace después?", "Depende de cómo quede configurado el chip: si no está bloqueado, se puede reprogramar. Avísanos al pedir si piensas cambiarlo."],
  ["¿Es resistente?", "Está pensado para uso diario como llavero. Evita golpes fuertes y calor intenso, como dejarlo dentro de un auto al sol."],
  ["¿Cuánto tarda?", "Depende del diseño y la cantidad. Te confirmamos la fecha por mensaje antes de empezar."],
  ["¿Cómo hago un pedido?", "Elige un producto, personalízalo y toca “Pedir por Instagram”. En el modal verás tu resumen copiado: toca Mensaje, pega tu pedido y envíalo."],
];

export default function FaqSection() {
  return (
    <section className="faq wrap" id="faq" aria-labelledby="faq-title">
      <div className="faq-grid">
        <div className="faq-lead">
          <div className="eyebrow">Antes de pedir</div>
          <h2 id="faq-title">
            Preguntas
            <br />
            frecuentes.
          </h2>
          <p>Lo esencial para elegir tu pieza con confianza.</p>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
