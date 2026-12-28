import type { Metadata } from "next";
import { Users, CalendarCheck, Plug } from "lucide-react";
import { Hero, BandaFinal } from "@/components/sections/Interior";

export const metadata: Metadata = {
  title: "CRM, agenda e integraciones empresariales | N8n Labs",
  description: "Unifica tus contactos, tu agenda y las herramientas de tu empresa en un solo flujo automático, conectado con tu CRM, tu calendario y tus programas de siempre.",
  alternates: { canonical: "/servicios/crm-agenda-integraciones" },
};

const PUNTOS = [
  { i: Users, t: "Un CRM siempre al día", d: "Cada contacto que llega por WhatsApp, Instagram, correo o la web entra solo, con su etapa y su historial, sin copiar nada a mano." },
  { i: CalendarCheck, t: "Agenda sin huecos ni choques", d: "Citas, recordatorios y reprogramaciones sincronizadas entre tu calendario, tu equipo y el cliente, en tiempo real." },
  { i: Plug, t: "Integraciones a medida", d: "Conectamos tu CRM (HubSpot, Salesforce, EspoCRM...) con tu ERP, tu facturación o cualquier programa que ya uses." },
];

export default function CrmAgendaIntegraciones() {
  return (
    <>
      <Hero titulo="CRM, agenda e" resaltado="integraciones empresariales" texto="Tus contactos, tu calendario y tus herramientas trabajando juntos, sin hojas sueltas ni datos duplicados." foto="/fotos/banner-servicios.jpg" />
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
          <p className="pp-eyebrow" style={{ marginTop: 44 }}>Se conecta con</p>
          <div className="pp-chipsl">{["HubSpot", "Salesforce", "EspoCRM", "Google Calendar", "Notion", "Airtable", "Google Sheets", "tu ERP"].map((c) => <span key={c}>{c}</span>)}</div>
        </div>
      </section>
      <div style={{ height: 40 }} />
      <BandaFinal />
    </>
  );
}
