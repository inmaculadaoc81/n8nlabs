import type { Metadata } from "next";
import { Hero, BandaFinal, EnlaceFlecha } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Paquetes y precios | N8n Labs",
  description: "Planes de automatización con IA para tu negocio: bot de WhatsApp, citas, facturas, ventas y CRM. Elige el paquete que encaja contigo.",
  alternates: { canonical: "/paquetes" },
};

const PAQUETES = [
  {
    t: "Inicio", tag: null,
    d: "Para empezar a automatizar tu negocio",
    incluye: ["Bot de WhatsApp 24 h", "Recordatorios y confirmación de citas", "Petición de reseñas en Google"],
  },
  {
    t: "Atención", tag: "Más popular",
    d: "Atiende y reserva sin estar pendiente",
    incluye: ["Todo lo de Inicio", "Respuesta en Instagram y Facebook", "Chat con IA en tu web", "Reservas y citas por WhatsApp o web", "Leads directos al CRM"],
  },
  {
    t: "Profesional", tag: null,
    d: "Toda la operativa conectada",
    incluye: ["Todo lo de Atención", "Agente de voz que atiende llamadas", "Seguimiento de presupuestos", "Facturas automáticas", "Recordatorios de pago", "Informe semanal automático"],
  },
  {
    t: "A medida", tag: null,
    d: "Soluciones a medida para tu empresa",
    incluye: ["Las automatizaciones que necesites", "Integración con tu ERP o tu programa", "Software a tu medida", "Soporte prioritario"],
  },
];

const TABLA = [
  { cat: "Atención y mensajes", items: [
    { t: "Bot de WhatsApp 24 h", m: [1, 1, 1] },
    { t: "Respuesta en Instagram y Facebook", m: [0, 1, 1] },
    { t: "Chat con IA en tu web", m: [0, 1, 1] },
    { t: "Agente de voz que atiende llamadas", m: [0, 0, 1] },
  ] },
  { cat: "Ventas", items: [
    { t: "Leads directos al CRM", m: [0, 1, 1] },
    { t: "Reservas y citas por WhatsApp o web", m: [0, 1, 1] },
    { t: "Recordatorios y confirmación de citas", m: [1, 1, 1] },
    { t: "Seguimiento de presupuestos", m: [0, 0, 1] },
  ] },
  { cat: "Facturación y cobros", items: [
    { t: "Facturas automáticas", m: [0, 0, 1] },
    { t: "Recordatorios de pago", m: [0, 0, 1] },
  ] },
  { cat: "Control y reseñas", items: [
    { t: "Informe semanal automático", m: [0, 0, 1] },
    { t: "Petición de reseñas en Google", m: [1, 0, 0] },
  ] },
];

export default function Paquetes() {
  return (
    <>
      <Hero titulo="Nuestros" resaltado="paquetes" texto="Elige el paquete que encaja con tu negocio: una puesta en marcha y una cuota mensual de mantenimiento." foto="/fotos/banner-servicios.jpg" />
      <section className="pp-sec">
        <div className="pp-in">
          <div className="pp-grid4">
            {PAQUETES.map(({ t, tag, d, incluye }) => (
              <article key={t} className={t === "Atención" ? "pp-card pp-card-crema" : "pp-card pp-card-borde"}>
                {tag && <span className="pp-tag">{tag}</span>}
                <h3 style={{ marginTop: tag ? 10 : 0 }}>{t}</h3>
                <p>{d}</p>
                <p style={{ marginTop: 14, fontSize: ".9rem", fontStyle: "italic", color: "#64748b" }}>Precio a medida de tu negocio — te lo damos en la asesoría gratuita.</p>
                <ul style={{ marginTop: 12 }}>
                  {incluye.map((f) => <li key={f}>✓ {f}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <p className="pp-eyebrow" style={{ marginTop: 48 }}>Qué incluye</p>
          <h2 className="pp-h2">Qué incluye cada paquete</h2>
          <p className="pp-lead">Cada automatización por separado, y en qué paquete va.</p>
          <div className="pp-tabla">
            <div className="pp-fila pp-cab"><span>Automatización</span><span style={{ display: "flex", gap: 24 }}><span style={{ flex: 1 }}>Inicio</span><span style={{ flex: 1 }}>Atención</span><span style={{ flex: 1 }}>Profesional</span></span></div>
            {TABLA.map(({ cat, items }) => (
              <div key={cat}>
                <div className="pp-fila" style={{ background: "#eef4ff", fontWeight: 700, color: "#1d4ed8" }}><span>{cat.toUpperCase()}</span><span /></div>
                {items.map(({ t, m }) => (
                  <div key={t} className="pp-fila"><span>{t}</span><span style={{ display: "flex", gap: 24 }}>{m.map((v, i) => <span key={i} style={{ flex: 1, color: v ? "#16a34a" : "#cbd5e1", fontWeight: 700 }}>{v ? "✓" : "—"}</span>)}</span></div>
                ))}
              </div>
            ))}
          </div>

          <ul className="pp-lista" style={{ marginTop: 40 }}>
            {["Acuerdo de confidencialidad antes de empezar", "Prueba en un proceso, con clientes reales, sin coste", "Las cuentas y los datos siguen a tu nombre", "Una persona de contacto, directo por WhatsApp", "Monitorización y ajustes cada mes"].map((t, i) => (
              <li key={t}><span>✓</span><p>{t}</p></li>
            ))}
          </ul>

          <p style={{ marginTop: 40 }}>¿No sabes qué paquete elegir? <EnlaceFlecha href="/diagnostico">Responde 5 preguntas y lo vemos juntos</EnlaceFlecha></p>
        </div>
      </section>
      <div style={{ height: 40 }} />
      <BandaFinal titulo="¿Hablamos de tu negocio?" />
    </>
  );
}
