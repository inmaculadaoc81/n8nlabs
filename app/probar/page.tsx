import type { Metadata } from "next";
import Demos from "@/components/probar/Demos";
import Pie from "@/components/recursos/Pie";
import { Brain, Server, ShieldCheck, Workflow } from "lucide-react";

export const metadata: Metadata = {
  title: "Prueba una automatización en vivo | N8n Labs",
  description: "Prueba automatizaciones reales con IA: un bot de atención al cliente, lectura de facturas, una llamada con IA y un bot de Instagram.",
  alternates: { canonical: "/probar" },
};

export default function ProbarPage() {
  return (
    <>
      <header className="rc-hero rc-foto" style={{ ["--foto" as string]: "url(/fotos/banner-probar.jpg)" }}>
        <div className="rc-ancho rc-hero-solo">
          <h1>Pruébalo <mark>tú mismo</mark></h1>
          <p>Estas automatizaciones son reales: escribe al bot, sube una factura, llama a la IA o escríbenos en Instagram. Y mira qué hace cada una por detrás.</p>
          <div className="pb-chips">
            <span><Workflow size={16} /> Hechas con n8n</span>
            <span><Brain size={16} /> IA propia</span>
            <span><Server size={16} /> En nuestros servidores</span>
            <span><ShieldCheck size={16} /> Sin registrarte</span>
          </div>
        </div>
      </header>
      <section className="pb-sec">
        <div className="rc-ancho"><Demos /></div>
      </section>
      <Pie />
    </>
  );
}
