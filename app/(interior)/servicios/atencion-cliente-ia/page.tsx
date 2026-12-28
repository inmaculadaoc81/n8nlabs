import type { Metadata } from "next";
import { MessageCircle, Clock, UserCheck } from "lucide-react";
import { Hero, BandaFinal, EnlaceFlecha } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Atención al cliente con IA | N8n Labs",
  description: "Un asistente en WhatsApp, Instagram y tu web que responde al instante, a cualquier hora, con tus servicios y tus precios, y pasa a una persona cuando hace falta.",
  alternates: { canonical: "/servicios/atencion-cliente-ia" },
};

const PUNTOS = [
  { i: Clock, t: "Responde a cualquier hora", d: "De madrugada o en hora punta, el cliente recibe respuesta al instante, sin que nadie se quede esperando." },
  { i: MessageCircle, t: "Con tus datos, no genéricos", d: "El asistente responde con tus servicios, tus precios y tus horarios reales, no con información inventada." },
  { i: UserCheck, t: "Pasa a una persona cuando toca", d: "Precalifica con botones y deriva al equipo con la conversación ordenada cuando hace falta trato humano." },
];

export default function AtencionClienteIa() {
  return (
    <>
      <Hero titulo="Atención al cliente" resaltado="con inteligencia artificial" texto="Un asistente en WhatsApp, Instagram y tu web que responde al instante y pasa a tu equipo cuando hace falta." foto="/fotos/banner-servicios.jpg" />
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
          <p style={{ marginTop: 44 }}><EnlaceFlecha href="/probar">Probar el bot</EnlaceFlecha></p>
        </div>
      </section>
      <div style={{ height: 40 }} />
      <BandaFinal />
    </>
  );
}
