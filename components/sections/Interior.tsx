import Link from "next/link";
import { ArrowRight, CalendarCheck, MessageCircle } from "lucide-react";

const CITA = "https://cal.com/n8n-automatizaciones/30min";

export function Hero({ titulo, resaltado, texto, foto }: { titulo: string; resaltado: string; texto: string; foto: string }) {
  return (
    <header className="rc-hero rc-foto" style={{ ["--foto" as string]: `url(${foto})` }}>
      <div className="rc-ancho rc-hero-solo">
        <h1>{titulo} <mark>{resaltado}</mark></h1>
        <p>{texto}</p>
      </div>
    </header>
  );
}

export function BandaFinal({ titulo = "¿Hablamos de tu negocio?", texto = "En 30 minutos vemos tu caso y te enseñamos la automatización con tus datos. Sin compromiso." }: { titulo?: string; texto?: string }) {
  return (
    <div className="pp-in" style={{ padding: "0 0 4.5rem" }}>
      <div className="pb-cta-final" style={{ marginTop: 0 }}>
        <h2>{titulo}</h2>
        <p>{texto}</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <a href={CITA} target="_blank" rel="noopener noreferrer" className="pb-btn-blanco"><CalendarCheck size={16} /> Agendar cita y demo</a>
          <a href="https://wa.me/34696660598" target="_blank" rel="noopener noreferrer" className="pb-btn-borde"><MessageCircle size={16} /> WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

export function EnlaceFlecha({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="pp-enlace">{children} <ArrowRight size={15} /></Link>;
}
