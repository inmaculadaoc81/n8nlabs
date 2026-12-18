import type { Metadata } from "next";
import { ComoEmpezamos, Confidencialidad } from "@/components/sections/Propuesta";
import { Hero, BandaFinal } from "@/components/sections/Interior";
import { UserRound, MessageCircle, LineChart, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "Cómo trabajamos contigo, 1:1 | N8n Labs",
  description: "Trabajamos contigo de tú a tú: demo con tus datos, prueba en un proceso y una implementación acompañada.",
  alternates: { canonical: "/como-trabajamos" },
};

const UNO = [
  { i: UserRound, t: "Una persona de contacto", d: "Hablas siempre con quien está montando tu automatización, no con un buzón de soporte." },
  { i: MessageCircle, t: "Directo por WhatsApp", d: "Cuando tengas una duda, escribes y te respondemos. Sin tickets ni esperas largas." },
  { i: Wrench, t: "A tu medida", d: "Las preguntas, los botones y los textos se definen contigo, con tu forma de hablar y tus precios." },
  { i: LineChart, t: "Revisamos los resultados contigo", d: "Vemos juntos cómo funciona, qué se puede ajustar y qué conviene automatizar después." },
];

export default function ComoTrabajamos() {
  return (
    <>
      <Hero titulo="Cómo trabajamos" resaltado="contigo, 1:1" texto="De tú a tú. Primero lo ves funcionando con tus datos y después decides." foto="/fotos/banner-como.jpg" />
      <section className="pp-sec">
        <div className="pp-in">
          <p className="pp-eyebrow">Trabajo uno a uno</p>
          <div className="pp-grid2" style={{ marginTop: 14 }}>
            {UNO.map(({ i: I, t, d }) => (<article key={t} className="pp-card pp-card-crema"><span className="pp-ic"><I size={20} /></span><h3>{t}</h3><p>{d}</p></article>))}
          </div>
        </div>
      </section>
      <ComoEmpezamos />
      <Confidencialidad />
      <BandaFinal />
    </>
  );
}
