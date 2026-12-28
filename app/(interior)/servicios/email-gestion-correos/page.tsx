import type { Metadata } from "next";
import { Mail, Inbox, Reply } from "lucide-react";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Email y gestión de correos con IA | N8n Labs",
  description: "Ordena la bandeja, clasifica cada correo y responde con la información de tu negocio, sin que nada se quede sin leer.",
  alternates: { canonical: "/servicios/email-gestion-correos" },
};

const PUNTOS = [
  { i: Inbox, t: "Bandeja siempre ordenada", d: "Cada correo se clasifica solo: presupuesto, soporte, factura o spam, sin que tengas que abrirlos uno a uno." },
  { i: Reply, t: "Respuestas con tu información", d: "La IA redacta la respuesta con tus datos reales y la deja lista para enviar o la envía directamente, según prefieras." },
  { i: Mail, t: "Nada se queda sin responder", d: "Avisos y recordatorios si un correo lleva tiempo sin respuesta, para que ningún cliente se quede esperando." },
];

export default function EmailGestionCorreos() {
  return (
    <>
      <Hero titulo="Email y gestión" resaltado="de correos" texto="Ordena la bandeja y responde con tu información, sin que ningún correo se quede sin leer." foto="/fotos/banner-servicios.jpg" />
      <section className="pp-sec">
        <div className="pp-in">
          <div className="pp-grid3">
            {PUNTOS.map(({ i: I, t, d }) => (
              <article key={t} className="pp-card pp-card-borde">
                <span className="pp-ic" style={{ background: "#eff6ff" }}><I size={20} /></span>
                <h3>{t}</h3><p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div style={{ height: 40 }} />
      <BandaFinal />
    </>
  );
}
