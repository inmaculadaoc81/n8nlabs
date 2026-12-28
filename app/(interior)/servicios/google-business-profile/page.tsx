import type { Metadata } from "next";
import { Star, MapPin, MessageSquare } from "lucide-react";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Google Business Profile automatizado | N8n Labs",
  description: "Pide reseñas tras cada servicio, responde a los comentarios y mantén tu ficha de Google Business siempre actualizada, sin dedicarle tiempo cada semana.",
  alternates: { canonical: "/servicios/google-business-profile" },
};

const PUNTOS = [
  { i: Star, t: "Pide reseñas solo", d: "Tras cada servicio se envía un mensaje pidiendo opinión en Google, y se filtran los comentarios negativos antes de publicarse." },
  { i: MessageSquare, t: "Responde a tus clientes", d: "Las reseñas y preguntas de tu ficha se responden con tu tono, sin que tengas que entrar a diario a revisarlas." },
  { i: MapPin, t: "Ficha siempre al día", d: "Horarios, fotos y novedades de tu ficha de Google Business actualizados sin que se te pase nada." },
];

export default function GoogleBusinessProfile() {
  return (
    <>
      <Hero titulo="Google Business" resaltado="Profile" texto="Reseñas, respuestas y tu ficha de Google siempre al día, sin dedicarle tiempo cada semana." foto="/fotos/banner-servicios.jpg" />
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
