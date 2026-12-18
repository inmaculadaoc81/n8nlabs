import type { Metadata } from "next";
import Link from "next/link";
import Pie from "@/components/recursos/Pie";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarCheck, FileSignature, Gift, MessageSquare, Rocket, ShieldCheck, Zap } from "lucide-react";
import { CITA_URL } from "@/lib/recursos";

export const metadata: Metadata = {
  title: "Una demo para tu negocio | N8n Labs",
  description: "Te enseñamos una automatización con los datos de tu negocio, sin compromiso. Una demo en directo y, si encaja, una prueba gratuita en un proceso.",
  alternates: { canonical: "/demo" },
};

const PASOS = [
  { icono: MessageSquare, t: "1 · Cuéntanos tu caso", d: "Respondes unas preguntas rápidas (2 minutos): qué negocio tienes y qué te quita más tiempo." },
  { icono: CalendarCheck, t: "2 · Demo en directo", d: "En una llamada de 30 minutos te enseñamos la automatización funcionando con los datos de tu negocio: tus servicios, tus precios, tus preguntas." },
  { icono: Rocket, t: "3 · Prueba gratuita", d: "Si encaja, la dejamos funcionando en un solo proceso, con clientes reales, para que veas el resultado antes de decidir." },
];

const INCLUYE = [
  { icono: FileSignature, t: "Confidencialidad primero", d: "Firmamos un acuerdo de confidencialidad antes de conectar ninguna cuenta." },
  { icono: Zap, t: "Un solo proceso", d: "Por ejemplo, un bot de WhatsApp con tus servicios o la lectura de facturas. Es una muestra real, sin afectar al resto de tu negocio." },
  { icono: Gift, t: "Sin coste durante la prueba", d: "Ni la implementación ni las herramientas cuestan nada durante la prueba. Los días cuentan desde que queda configurada." },
  { icono: ShieldCheck, t: "Sin compromiso", d: "Si te convence, lo ampliamos. Si no, no contratas y no pagas nada." },
];

export default function DemoPage() {
  return (
    <>
      <header className="rc-hero rc-foto" style={{ ["--foto" as string]: "url(/fotos/banner-demo.jpg)" }}>
        <div className="rc-ancho rc-hero-solo">
          <h1>Una demo <mark>para tu negocio</mark></h1>
          <p>No una demo genérica: te enseñamos la automatización funcionando con tus servicios, tus precios y tus preguntas. Sin compromiso.</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 22 }}>
            <Link href="/diagnostico" className="pb-btn-azul">Quiero mi demo <Rocket size={16} /></Link>
            <Link href="/probar" className="pb-btn-claro">Probar una demo ahora</Link>
          </div>
        </div>
      </header>

      <section className="pb-sec">
        <div className="rc-ancho">
          <h2 className="pb-h2">Cómo funciona</h2>
          <div className="pb-rejilla3">
            {PASOS.map(({ icono: I, t, d }) => (
              <Card key={t}><CardContent className="pb-tarjeta">
                <span className="pb-icono"><I size={20} /></span>
                <h3>{t}</h3><p>{d}</p>
              </CardContent></Card>
            ))}
          </div>

          <h2 className="pb-h2" style={{ marginTop: 48 }}>Qué incluye la prueba</h2>
          <div className="pb-rejilla2">
            {INCLUYE.map(({ icono: I, t, d }) => (
              <Card key={t}><CardContent className="pb-tarjeta">
                <span className="pb-icono"><I size={20} /></span>
                <h3>{t}</h3><p>{d}</p>
              </CardContent></Card>
            ))}
          </div>

          <div className="pb-cta-final">
            <h2>¿Empezamos?</h2>
            <p>Responde unas preguntas rápidas y te escribimos por WhatsApp. Si prefieres hablar ya, reserva tu llamada.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/diagnostico" className="pb-btn-blanco">Quiero mi demo</Link>
              <a href={CITA_URL} target="_blank" rel="noopener noreferrer" className="pb-btn-borde">Reservar llamada</a>
            </div>
          </div>
        </div>
      </section>
      <Pie />
    </>
  );
}
