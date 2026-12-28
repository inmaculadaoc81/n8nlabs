import type { Metadata } from "next";
import { Server, ShieldCheck, Handshake, MapPin, Phone, MessageCircle, Workflow, Sparkles, MessageSquareText, Headphones } from "lucide-react";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Sobre nosotros | N8n Labs",
  description: "N8n Labs es una agencia de automatización con IA en Madrid. Conoce cómo trabajamos y dónde estamos.",
  alternates: { canonical: "/sobre-nosotros" },
};

const VALORES = [
  { i: Handshake, t: "De tú a tú", d: "Trabajamos cerca de cada negocio. Entendemos cómo funciona antes de automatizar nada." },
  { i: Server, t: "IA y servidores propios", d: "Las automatizaciones corren en nuestros servidores y la IA que usamos en las demos es propia, sin depender de terceros para lo esencial." },
  { i: ShieldCheck, t: "Tus datos son tuyos", d: "Firmamos confidencialidad antes de conectar nada y las cuentas siguen a tu nombre." },
];

const IA_HERRAMIENTAS = [
  { i: Workflow, t: "n8n", d: "La base de todas las automatizaciones" },
  { i: Sparkles, t: "Claude", d: "Lectura de documentos, correos y respuestas" },
  { i: MessageSquareText, t: "ChatGPT", d: "Conversaciones y redacción" },
  { i: Headphones, t: "Retell AI", d: "Agentes de voz que atienden llamadas" },
  { i: Server, t: "IA propia", d: "La de nuestras demos, en nuestros servidores" },
];

export default function Sobre() {
  return (
    <>
      <Hero titulo="Sobre" resaltado="nosotros" texto="Somos N8n Labs, una agencia de Madrid que automatiza negocios con n8n e Inteligencia Artificial para que trabajen solos." foto="/fotos/banner-sobre.jpg" />
      <section className="pp-sec">
        <div className="pp-in">
          <p className="pp-eyebrow">Qué hacemos</p>
          <h2 className="pp-h2">Quitamos del medio lo repetitivo para que tu equipo se dedique a lo que importa.</h2>
          <p className="pp-lead">Diseñamos e implementamos automatizaciones a medida: atención al cliente, citas, facturas, ventas y reportes, conectadas con las herramientas que ya usas.</p>
          <div className="pp-grid3" style={{ marginTop: 24 }}>
            {VALORES.map(({ i: I, t, d }) => (<article key={t} className="pp-card pp-card-crema"><span className="pp-ic"><I size={20} /></span><h3>{t}</h3><p>{d}</p></article>))}
          </div>
          <p className="pp-eyebrow" style={{ marginTop: 48 }}>Trabajamos con IA</p>
          <h2 className="pp-h2">¿Con qué IA trabajamos?</h2>
          <p className="pp-lead">Elegimos la que mejor encaja en cada caso.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 14, marginTop: 24 }}>
            {IA_HERRAMIENTAS.map(({ i: I, t, d }) => (<article key={t} className="pp-card pp-card-crema"><span className="pp-ic"><I size={20} /></span><h3>{t}</h3><p>{d}</p></article>))}
          </div>
          <p className="pp-eyebrow" style={{ marginTop: 48 }}>Dónde estamos</p>
          <div className="pp-card pp-card-borde" style={{ display: "grid", gap: 10 }}>
            <p style={{ display: "flex", gap: 10, alignItems: "center" }}><MapPin size={18} color="#2563eb" /> Calle Blasco de Garay 63, Local 2 · Chamberí · Madrid</p>
            <p style={{ display: "flex", gap: 10, alignItems: "center" }}><MessageCircle size={18} color="#2563eb" /> WhatsApp +34 696 66 05 98</p>
            <p style={{ display: "flex", gap: 10, alignItems: "center" }}><Phone size={18} color="#2563eb" /> Llamadas +34 910 05 40 12</p>
            <iframe title="Mapa" src="https://www.google.com/maps?q=Calle+Blasco+de+Garay+63+Madrid&output=embed" width="100%" height="280" style={{ border: 0, borderRadius: 12, marginTop: 6 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
      <div style={{ height: 40 }} />
      <BandaFinal />
    </>
  );
}
