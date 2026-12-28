import type { Metadata } from "next";
import { PhoneCall, ShieldCheck, Activity } from "lucide-react";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Telefonía, respaldo y automatización operativa | N8n Labs",
  description: "Llamadas filtradas, copias de seguridad automáticas y procesos internos que funcionan solos, con monitorización y aviso si algo falla.",
  alternates: { canonical: "/servicios/telefonia-respaldo-automatizacion" },
};

const PUNTOS = [
  { i: PhoneCall, t: "Telefonía filtrada", d: "Las llamadas se filtran y se derivan solas, sin que tu equipo tenga que descolgar lo que no le corresponde." },
  { i: ShieldCheck, t: "Respaldo automático", d: "Copias de seguridad de tus datos y flujos programadas, para que una caída no suponga perder nada." },
  { i: Activity, t: "Monitorización 24/7", d: "Vigilamos cada automatización y te avisamos en cuanto algo falla, antes de que lo note el cliente." },
];

export default function TelefoniaRespaldoAutomatizacion() {
  return (
    <>
      <Hero titulo="Telefonía, respaldo y" resaltado="automatización operativa" texto="Llamadas filtradas, copias de seguridad y procesos internos funcionando solos, con monitorización constante." foto="/fotos/banner-servicios.jpg" />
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
