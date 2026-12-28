import type { Metadata } from "next";
import { Phone, Bot, Headphones } from "lucide-react";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Agentes de inteligencia artificial y Retell AI | N8n Labs",
  description: "Agentes de voz con IA que atienden llamadas, resuelven lo habitual y agendan lo que requiere a una persona, construidos sobre Retell AI.",
  alternates: { canonical: "/servicios/agentes-ia-retell" },
};

const PUNTOS = [
  { i: Phone, t: "Atiende llamadas de verdad", d: "Un agente de voz con IA descuelga, entiende lo que pide el cliente y responde de forma natural, a cualquier hora." },
  { i: Bot, t: "Construido sobre Retell AI", d: "Usamos Retell AI para la voz y n8n para la lógica: cada llamada dispara el flujo correcto en tu negocio." },
  { i: Headphones, t: "Deriva cuando hace falta", d: "Si la llamada necesita a una persona, el agente pasa el caso con un resumen, sin hacer esperar al cliente." },
];

export default function AgentesIaRetell() {
  return (
    <>
      <Hero titulo="Agentes de inteligencia artificial" resaltado="y Retell AI" texto="Un agente de voz que coge el teléfono, resuelve lo habitual y agenda lo demás, sin perder ninguna llamada." foto="/fotos/banner-servicios.jpg" />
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
