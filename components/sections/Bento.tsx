import Link from "next/link";
import "./bento.css";

export function Bento() {
  return (
    <section id="servicios" className="bt">
      <div className="bt-in">
        <p className="bt-eyebrow">Qué hacemos</p>
        <h2 className="bt-h2">Todo lo repetitivo, <span>funcionando solo</span></h2>
        <p className="bt-sub">Cuatro automatizaciones que ya usan negocios como el tuyo. Hechas a medida y conectadas a lo que ya tienes.</p>

        <div className="bt-grid">
          <article className="bt-card bt-a">
            <div className="bt-vis bt-chat" aria-hidden>
              <span className="bt-b bt-in1">¿Tenéis hueco mañana?</span>
              <span className="bt-b bt-bot bt-in2">Sí, a las 11:00 o 17:30. ¿Cuál prefieres?</span>
              <span className="bt-b bt-in3">17:30</span>
              <span className="bt-b bt-bot bt-in4">Reservado ✓ Te aviso un día antes</span>
            </div>
            <h3>Atención al cliente con IA</h3>
            <p>Responde en WhatsApp, Instagram y tu web, a cualquier hora, y agenda citas sin que toques nada.</p>
          </article>

          <article className="bt-card bt-b2">
            <div className="bt-vis bt-fac" aria-hidden>
              <i /><i /><i /><i /><em />
            </div>
            <h3>Facturas y documentos</h3>
            <p>Subes el PDF y los datos quedan en tu hoja, sin teclear.</p>
          </article>

          <article className="bt-card bt-c">
            <div className="bt-vis bt-cal" aria-hidden>
              {Array.from({ length: 14 }).map((_, i) => <b key={i} className={[2, 5, 9, 11].includes(i) ? "on" : ""} />)}
            </div>
            <h3>Citas y recordatorios</h3>
            <p>El cliente elige hueco y recibe aviso automático.</p>
          </article>

          <article className="bt-card bt-d">
            <div className="bt-vis bt-flujo" aria-hidden>
              <span>Formulario</span><u /><span>IA</span><u /><span>CRM</span><u /><span>Aviso</span>
            </div>
            <h3>Seguimiento de clientes y ventas</h3>
            <p>Cada contacto entra solo a tu CRM, se clasifica y te avisa cuando hay que actuar.</p>
          </article>
        </div>

        <div className="bt-cta">
          <Link href="/servicios" className="bt-btn">Ver todos los servicios</Link>
          <Link href="/probar" className="bt-btn bt-ghost">Probar una demo</Link>
        </div>
      </div>
    </section>
  );
}
