import type { Metadata } from "next";
import { Megaphone, Target, Repeat } from "lucide-react";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Marketing con automatización e IA | N8n Labs",
  description: "Campañas, seguimientos y reactivación de clientes que funcionan solos: cada contacto recibe el mensaje correcto en el momento correcto.",
  alternates: { canonical: "/servicios/marketing" },
};

const PUNTOS = [
  { i: Target, t: "Segmentación automática", d: "Cada contacto se clasifica por interés, presupuesto o tipo de negocio, sin tener que revisarlo a mano." },
  { i: Repeat, t: "Reactivación de clientes", d: "Quien preguntó y no compró recibe un mensaje de seguimiento a los días, sin que se te olvide." },
  { i: Megaphone, t: "Mensajes que se envían solos", d: "Promociones, recordatorios de renovación y novedades por WhatsApp o email, programados o por evento." },
];

export default function Marketing() {
  return (
    <>
      <Hero titulo="Marketing con" resaltado="automatización e IA" texto="Campañas y seguimientos que funcionan solos, sin que se te escape ningún contacto por el camino." foto="/fotos/banner-servicios.jpg" />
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
