import type { Metadata } from "next";
import Lista from "@/components/recursos/Lista";
import Pie from "@/components/recursos/Pie";
import { RECURSOS } from "@/lib/recursos";

export const metadata: Metadata = {
  title: "Recursos gratuitos de IA y automatización | N8n Labs",
  description: "Las guías que regalamos en nuestros vídeos: IA, automatización con n8n y herramientas para tu empresa, explicadas paso a paso.",
};

export default function RecursosPage() {
  return (
    <>
      <header className="rc-hero">
        <div className="rc-ancho rc-hero-solo">
          <h1>Recursos <mark>gratuitos</mark></h1>
          <p>Las guías que prometemos en nuestros vídeos, explicadas paso a paso.</p>
        </div>
      </header>
      <section className="rc-mas">
        <div className="rc-ancho">
          <Lista recursos={RECURSOS} />
        </div>
      </section>
      <Pie />
    </>
  );
}
