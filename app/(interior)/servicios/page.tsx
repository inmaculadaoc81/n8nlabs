import type { Metadata } from "next";
import { Bot, FileText, CalendarCheck, Handshake, Phone, LineChart } from "lucide-react";
import { Hero, BandaFinal, EnlaceFlecha } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "Servicios de automatización con IA | N8n Labs",
  description: "Atención al cliente con IA, citas, facturas, ventas y CRM, llamadas y reportes: automatizamos lo repetitivo de tu negocio.",
  alternates: { canonical: "/servicios" },
};

const SERVICIOS = [
  { i: Bot, t: "Atención al cliente con IA", d: "Un asistente en WhatsApp, Instagram y tu web que responde al instante, a cualquier hora, con tus servicios y tus precios, y pasa a una persona cuando hace falta.", ej: ["Preguntas frecuentes y precios", "Estado de una reparación o un pedido", "Precalificar con botones y derivar al equipo"], href: "/probar", cta: "Probar el bot" },
  { i: CalendarCheck, t: "Citas y reservas", d: "El cliente elige su hueco, recibe la confirmación al momento y un recordatorio el día antes. Tu agenda se llena sola.", ej: ["Reserva por WhatsApp o por la web", "Confirmaciones y recordatorios automáticos", "Aviso al equipo con la agenda preparada"], href: "/demo", cta: "Pedir una demo" },
  { i: FileText, t: "Facturas y documentos", d: "Subes la factura en PDF y el sistema lee los datos, comprueba que cuadran los totales y los registra sin teclear.", ej: ["Lectura de facturas en PDF", "Comprobación de importes e IVA", "Registro automático en tu hoja o programa"], href: "/probar", cta: "Probar con una factura" },
  { i: Handshake, t: "Ventas y CRM", d: "Cada contacto en su etapa, con tareas y seguimientos automáticos. Nadie se queda sin respuesta y se reactiva a quien no compró.", ej: ["Contactos unificados de todos los canales", "Seguimiento automático a las pocas horas y a los días", "Reactivación por tipo de interés"], href: "/demo", cta: "Pedir una demo" },
  { i: Phone, t: "Llamadas con IA", d: "Una voz con IA atiende y filtra llamadas, resuelve lo habitual y agenda lo que requiere a una persona.", ej: ["Atención fuera de horario", "Filtrado de llamadas", "Resumen de cada llamada"], href: "/probar", cta: "Ver la demo de llamada" },
  { i: LineChart, t: "Dashboards y reportes", d: "Reportes automáticos y alertas para ver cómo va el negocio sin abrir cinco programas.", ej: ["Tiempos de respuesta y consultas sin atender", "Horas punta y consultas fuera de horario", "Alertas cuando algo se atasca"], href: "/demo", cta: "Pedir una demo" },
];

export default function Servicios() {
  return (
    <>
      <Hero titulo="Qué" resaltado="automatizamos" texto="Lo repetitivo de tu negocio, funcionando solo: atención, citas, facturas, ventas y reportes. Hechas a tu medida y conectadas con las herramientas que ya usas." foto="/fotos/banner-servicios.jpg" />
      <section className="pp-sec">
        <div className="pp-in">
          <div className="pp-grid3">
            {SERVICIOS.map(({ i: I, t, d, ej, href, cta }) => (
              <article key={t} className="pp-card pp-card-borde">
                <span className="pp-ic" style={{ background: "#eff6ff" }}><I size={20} /></span>
                <h3>{t}</h3><p>{d}</p>
                <ul className="pp-ejemplos">{ej.map((e) => <li key={e}>{e}</li>)}</ul>
                <EnlaceFlecha href={href}>{cta}</EnlaceFlecha>
              </article>
            ))}
          </div>
          <p className="pp-eyebrow" style={{ marginTop: 44 }}>Se conecta con</p>
          <div className="pp-chipsl">{["WhatsApp", "Instagram", "Google Sheets", "Gmail", "HubSpot", "Notion", "Telegram", "Calendly", "Stripe", "Slack"].map((c) => <span key={c}>{c}</span>)}</div>
        </div>
      </section>
      <div style={{ height: 40 }} />
      <BandaFinal />
    </>
  );
}
