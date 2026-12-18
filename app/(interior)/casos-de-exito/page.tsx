import type { Metadata } from "next";
import { RESENAS } from "@/lib/resenas";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Casos de éxito | N8n Labs",
  description: "Qué automatizamos en cada negocio y cómo funciona, paso a paso.",
  alternates: { canonical: "/casos-de-exito" },
};

// OJO: los casos salen de lib/resenas.ts, que son textos de EJEMPLO (maqueta). Sustituir por casos reales (con cifras reales) antes de publicar.
export default function Casos() {
  return (
    <>
      <Hero titulo="Casos" resaltado="de éxito" texto="Qué automatizamos en cada negocio y cómo funciona por dentro, paso a paso." foto="/fotos/banner-casos.jpg" />
      <section className="pp-sec">
        <div className="pp-in" style={{ display: "grid", gap: 18 }}>
          {RESENAS.map((r) => (
            <article key={r.nombre} className="pp-card pp-card-borde" style={{ padding: 28 }}>
              <div className="pp-cab-resena">
                <img className="pp-logo" src={r.logo} alt={`Logo de ${r.nombre}`} loading="lazy" />
                <div><strong>{r.nombre}</strong><small>{r.empresa}</small></div>
              </div>
              <h3 style={{ marginTop: 16 }}>{r.implementado}</h3>
              <p>{r.texto}</p>
              <p style={{ margin: "14px 0 0", fontSize: ".8rem", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "#2563eb" }}>Cómo funciona</p>
              <div className="pp-pasos-flujo">{r.detalle.split("→").map((p, n, a) => (<span key={n}>{p.trim()}{n < a.length - 1 ? "  →" : ""}</span>))}</div>
            </article>
          ))}
        </div>
      </section>
      <div style={{ height: 40 }} />
      <BandaFinal titulo="¿Quieres un caso como estos?" />
    </>
  );
}
