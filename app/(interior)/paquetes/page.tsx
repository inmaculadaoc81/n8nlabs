import type { Metadata } from "next";
import { Hero, BandaFinal, EnlaceFlecha } from "@/components/sections/Interior";
import Precios from "@/components/precios/Precios";

export const metadata: Metadata = {
  title: "Precios y paquetes | N8n Labs",
  description: "146 automatizaciones con precio fijo y 13 packs por sector (Esencial y Completo): bot de WhatsApp, citas, facturas, ventas y CRM. Sabes lo que cuesta desde el primer día.",
  alternates: { canonical: "/paquetes" },
};

const PASOS = [
  { t: "Reunión de definición", d: "Vemos tu negocio, eliges automatizaciones o paquete y afinamos el alcance." },
  { t: "Prueba de 10 días", d: "Tu automatización funcionando en tu negocio, antes de la implantación completa." },
  { t: "Contratación", d: "Si cumple lo que esperas, se confirma y se abona la implantación." },
  { t: "Entrega en 7–14 días", d: "Sistema completo funcionando, con formación para tu equipo." },
];

const GARANTIA = [
  { t: "Garantía de 1 año", d: "Durante 12 meses desde la entrega corregimos sin coste cualquier fallo de funcionamiento de lo entregado, siempre que el sistema no haya sido manipulado por personas ajenas a N8n Labs sin nuestra autorización." },
  { t: "1 mes de mantenimiento gratis", d: "El primer mes tras la entrega incluimos sin coste el mantenimiento y los cambios que quieras: textos, preguntas, información, horarios o respuestas." },
  { t: "Después, mantenimiento opcional", d: "Cambios en guiones y flujos, vigilancia activa, actualizaciones y copias, mejora de respuestas e informe mensual. La cuota depende de lo que tengas contratado." },
  { t: "Qué no cubre la garantía", d: "Funciones nuevas, fallos de servicios de terceros (operador telefónico, WhatsApp, plataforma de IA o servidor) ni problemas por impago de esas herramientas." },
];

export default function Paquetes() {
  return (
    <>
      <Hero titulo="Precios" resaltado="fijos y claros" texto="146 automatizaciones sueltas y 13 packs por sector. Pago único de implantación y un mantenimiento mensual opcional. Sabes lo que cuesta desde el primer día." foto="/fotos/banner-servicios.jpg" />
      <section className="pp-sec">
        <div className="cx-in" style={{ marginTop: 40 }}>
          <div className="cx-nota">
            <div>
              <strong>Cómo leer los precios.</strong> «Precio fijo» es la implantación, en pago único. «Mant./mes» es opcional (ajustes, vigilancia y soporte) y el primer mes va incluido. No incluyen el consumo de terceros (mensajes de WhatsApp, minutos de llamada, uso de IA), que se paga directamente al proveedor. Precios en euros, <strong>sin IVA</strong>.
            </div>
          </div>
        </div>
        <Precios />
        <div className="cx-in">
          <p className="cx-eyebrow">Cómo empezamos</p>
          <h2 className="cx-h2">De la primera llamada a tu sistema funcionando</h2>
          <div className="cx-pasos" style={{ marginTop: 22 }}>
            {PASOS.map(({ t, d }, i) => <div key={t} className="cx-paso"><i>{i + 1}</i><h4>{t}</h4><p>{d}</p></div>)}
          </div>
          <p className="cx-eyebrow">Garantía y acompañamiento</p>
          <div className="cx-gar" style={{ marginTop: 14 }}>
            {GARANTIA.map(({ t, d }) => <div key={t}><h4>{t}</h4><p>{d}</p></div>)}
          </div>
          <div className="cx-gar" style={{ gridTemplateColumns: "1fr" }}>
            <div><h4>Tus clientes y tus datos son tuyos</h4><p>Las cuentas de telefonía, IA, agenda y servidor quedan a nombre de tu empresa, con acceso de administrador para ti. La información de tus clientes no se comparte ni se usa para otro fin, y nuestro acceso es con usuario propio que puedes retirar cuando quieras.</p></div>
          </div>
          <p style={{ marginTop: 8 }}>¿No sabes qué elegir? <EnlaceFlecha href="/diagnostico">Responde 5 preguntas y ves tu presupuesto al momento</EnlaceFlecha></p>
        </div>
      </section>
      <div style={{ height: 40 }} />
      <BandaFinal titulo="¿Hablamos de tu negocio?" />
    </>
  );
}
