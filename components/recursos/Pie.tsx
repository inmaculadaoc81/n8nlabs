import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { CITA_URL, WHATSAPP_URL } from "@/lib/recursos";

export default function Pie() {
  return (
    <>
      <section className="rc-cta">
        <div className="rc-ancho">
          <h2>¿Quieres que lo montemos <em>contigo?</em></h2>
          <p>En una reunión gratuita de 30 minutos vemos tu caso y qué conviene automatizar primero.</p>
          <div className="rc-cta-botones">
            <a className="rc-boton-blanco" href={CITA_URL} target="_blank" rel="noopener noreferrer">
              Agendar cita gratuita <ArrowRight size={15} />
            </a>
            <a className="rc-enlace-blanco" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} /> O escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </section>
      <footer className="rc-pie">
        <div className="rc-ancho">
          <nav>
            <Link href="/">N8n Labs</Link>
            <Link href="/recursos">Recursos</Link>
            <Link href="/politica-de-privacidad">Privacidad</Link>
            <Link href="/terminos">Términos</Link>
          </nav>
          <p>
            Hecho por N8n Labs · Instagram{" "}
            <a href="https://www.instagram.com/n8nlabs/" target="_blank" rel="noopener noreferrer">@n8nlabs</a> · Madrid
          </p>
        </div>
      </footer>
    </>
  );
}
