import type { Metadata } from "next";
import { RESENAS } from "@/lib/resenas";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Reseñas de clientes | N8n Labs",
  description: "Lo que dicen los negocios que automatizan con N8n Labs.",
  alternates: { canonical: "/resenas" },
};

function Estrellas({ n }: { n: number }) {
  return (
    <span className="pp-estrellas" aria-label={`${n} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((k) => (<svg key={k} width="16" height="16" viewBox="0 0 24 24" fill={k <= n ? "#f5a623" : "#e3e6ef"}><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" /></svg>))}
    </span>
  );
}

// OJO: los textos de lib/resenas.ts son de EJEMPLO (maqueta). Sustituir por reseñas reales antes de publicar.
export default function Resenas() {
  return (
    <>
      <Hero titulo="Lo que dicen" resaltado="nuestros clientes" texto="Negocios que dejaron de perder horas en tareas repetidas y ahora atienden, cobran y hacen seguimiento sin tocar nada." foto="/fotos/banner-resenas.jpg" />
      <section className="pp-sec">
        <div className="pp-in">
          <div className="pp-grid2" style={{ marginTop: 0 }}>
            {RESENAS.map((r) => (
              <article key={r.nombre} className="pp-card pp-card-blanco">
                <div className="pp-cab-resena">
                  <img className="pp-logo" src={r.logo} alt={`Logo de ${r.nombre}`} loading="lazy" />
                  <div><strong>{r.nombre}</strong><small>{r.empresa}</small></div>
                </div>
                <Estrellas n={r.estrellas} />
                <p>{r.texto}</p>
                <p style={{ marginTop: 12, fontSize: ".82rem", color: "#1d4ed8", fontWeight: 600 }}>Implementado: {r.implementado}</p>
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
