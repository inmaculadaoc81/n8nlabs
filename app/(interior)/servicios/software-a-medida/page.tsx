import type { Metadata } from "next";
import { Code2, Puzzle, Rocket } from "lucide-react";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Software a tu medida | N8n Labs",
  description: "Cuando n8n no basta, programamos la parte que falta: paneles, integraciones a medida y herramientas internas construidas para tu negocio.",
  alternates: { canonical: "/servicios/software-a-medida" },
};

const PUNTOS = [
  { i: Puzzle, t: "Donde n8n no llega", d: "Si una integración o una lógica no encaja en un flujo estándar, la resolvemos con código a medida." },
  { i: Code2, t: "Herramientas internas", d: "Paneles, calculadoras o pequeñas apps para tu equipo, pensadas para tu forma concreta de trabajar." },
  { i: Rocket, t: "Integrado con lo demás", d: "El software a medida se conecta con tus automatizaciones existentes, no funciona por separado." },
];

export default function SoftwareAMedida() {
  return (
    <>
      <Hero titulo="Software" resaltado="a tu medida" texto="Cuando una automatización estándar no basta, programamos la parte que falta para tu negocio." foto="/fotos/banner-servicios.jpg" />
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
