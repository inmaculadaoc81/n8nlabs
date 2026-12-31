import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import Copiar from "@/components/recursos/Copiar";
import Indice from "@/components/recursos/Indice";
import Lista from "@/components/recursos/Lista";
import Pie from "@/components/recursos/Pie";
import { partesFecha, RECURSOS } from "@/lib/recursos";

const recurso = RECURSOS.find((r) => r.slug === "prompt")!;

export const metadata: Metadata = {
  title: "Tu marca propia en 30 días con IA | Guía gratis",
  description: recurso.resumen,
  openGraph: { title: recurso.titulo, description: recurso.resumen, images: [recurso.portada], type: "article" },
};

const APARTADOS = [
  { id: "usar", titulo: "Cuatro pasos y a ejecutar" },
  { id: "prompt", titulo: "El prompt completo" },
  { id: "piezas", titulo: "Cinco piezas, cada una con su función" },
  { id: "caso", titulo: "Ajústalo a tu caso" },
];

type Ficha = { titulo: string; texto?: string; codigo?: string; notas?: [string, string][] };

const PROMPT = `Actúa como un consultor experto en crear negocios de e-commerce con marca propia (fabricación OEM y ODM), con más de 10 años ayudando a principiantes a lanzar marcas online rentables desde cero.

Tu objetivo es diseñar un sistema completo, paso a paso, para que lance mi primera marca online en 30 días, aunque no tenga experiencia, presupuesto ni una idea clara de qué vender.

Divide la respuesta en 5 fases. Enséñame solo la fase 1 y pídeme confirmación antes de seguir.

Cada fase debe incluir:
- Objetivo de la fase
- Tareas concretas, paso a paso
- Herramientas necesarias
- Tiempo estimado por tarea
- Errores frecuentes que debo evitar
- Señales de que estoy listo para pasar a la siguiente fase

Prepáralo como un playbook profesional, claro y accionable. Usa listas, negritas y tablas si hace falta, pero sin teoría de relleno. Quiero ejecutar, no estudiar.`;

const USAR: Ficha[] = [
  { titulo: "Abre un chat nuevo", texto: "Pega el prompt completo en ChatGPT (o en Gemini o Claude). Mejor en un chat nuevo, para que la IA no mezcle esta conversación con otras." },
  { titulo: "Haz la fase 1", texto: "Lee lo que te propone y completa sus tareas antes de seguir." },
  { titulo: "Pide la siguiente", texto: "Cuando cumplas los indicadores de la fase, escribe: «Listo, pasa a la fase 2».", notas: [["Funciona si", "La IA te da la fase 2 con sus tareas, herramientas, tiempos y errores a evitar."]] },
  { titulo: "Sigue en el mismo chat", texto: "Repite hasta la fase 5 sin cambiar de conversación, para que recuerde lo que ya hiciste.", notas: [["Ten en cuenta", "Los 30 días son lo que le pides a la IA. El ritmo real depende del tiempo que dediques a cada fase. Y si puedes, usa la versión de pago de la herramienta: las respuestas son más completas."]] },
];

const PIEZAS: Ficha[] = [
  { titulo: "1. Rol", texto: "«Actúa como un consultor con más de 10 años lanzando marcas propias de e-commerce.»", notas: [["Para qué sirve", "La IA contesta como experta en marcas propias, no con consejos genéricos."]] },
  { titulo: "2. Objetivo", texto: "«Diseña un sistema paso a paso para lanzar mi primera marca en 30 días, sin experiencia, presupuesto ni idea clara.»", notas: [["Para qué sirve", "Le das una meta, un plazo y tu punto de partida real."]] },
  { titulo: "3. Cinco fases", texto: "«Divide la respuesta en 5 fases, enséñame solo la primera y espera mi confirmación.»", notas: [["Para qué sirve", "El truco que casi nadie usa: avanzas fase a fase en vez de recibir un muro de texto."]] },
  { titulo: "4. Estructura", texto: "Cada fase con objetivo, tareas, herramientas, tiempos, errores e indicadores para avanzar.", notas: [["Para qué sirve", "Cada fase llega lista para ejecutar y sabes cuándo pasar a la siguiente."]] },
  { titulo: "5. La frase final", texto: "«Sin teoría de relleno. Quiero ejecutar, no estudiar.»", notas: [["Para qué sirve", "Obliga a la IA a darte acciones concretas, no explicaciones."]] },
];

function Apartado({ id, numero, titulo, nota, fichas, desde = 1 }: { id: string; numero: number; titulo: string; nota: string; fichas: Ficha[]; desde?: number }) {
  return (
    <section id={id} className="rc-apartado">
      <h2><span>{String(numero).padStart(2, "0")}</span>{titulo}</h2>
      <p className="rc-apartado-nota">{nota}</p>
      {fichas.map((f, i) => (
        <article key={f.titulo} className="rc-ficha">
          <header>
            <b>{String(desde + i).padStart(2, "0")}</b>
            <h3>{f.titulo}</h3>
            {f.codigo && <Copiar texto={f.codigo} />}
          </header>
          {f.texto && <p>{f.texto}</p>}
          {f.codigo && <pre><code>{f.codigo}</code></pre>}
          {f.notas && (
            <dl>
              {f.notas.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          )}
        </article>
      ))}
    </section>
  );
}

export default function GuiaPromptPage() {
  const f = partesFecha(recurso.fecha);
  return (
    <>
      <div className="rc-barra">
        <div className="rc-ancho">
          <Link href="/recursos"><ArrowLeft size={14} /> Recursos</Link>
          <span>{f.dia} {f.mes} {f.anio}</span>
        </div>
      </div>

      <header className="rc-hero">
        <div className="rc-ancho">
          <div>
            <h1>Tu marca propia en <mark>30 días</mark>, con la IA como consultora</h1>
            <p>El prompt que convierte a la IA en tu consultor de e-commerce: un plan fase a fase, con tareas, herramientas y plazos, para lanzar tu primera marca aunque empieces de cero.</p>
            <a className="rc-boton" href={recurso.pdf} download>
              <Download size={15} /> Descargar la guía en PDF
            </a>
          </div>
          <a className="rc-portada" href={recurso.pdf} target="_blank" rel="noopener noreferrer" aria-label="Abrir la guía en PDF">
            <em>{recurso.etiqueta}</em>
            <img src={recurso.portada} alt="Portada de la guía Tu marca propia en 30 días, de N8n Labs" />
          </a>
        </div>
      </header>

      <div className="rc-ancho rc-cuerpo">
        <Indice apartados={APARTADOS} />
        <article>
          <p className="rc-intro">
            Esto es lo que prometimos en el vídeo. Con este prompt, la IA se pone en el papel de un <strong>consultor de comercio online</strong> y te
            prepara, fase por fase, el plan para lanzar tu primera marca propia en internet. No te explica conceptos: te da tareas, herramientas,
            plazos y errores que evitar, y espera a que avances antes de darte la siguiente fase.
          </p>

          <div className="rc-uso">
            <h2>Para quién es</h2>
            <ol>
              <li><b>1</b><span><strong>Sin experiencia:</strong> nunca has vendido online y no sabes por dónde empezar.</span></li>
              <li><b>2</b><span><strong>Sin presupuesto:</strong> quieres arrancar con lo mínimo e invertir solo cuando toque.</span></li>
              <li><b>3</b><span><strong>Sin idea clara:</strong> todavía no sabes qué producto vender con tu marca.</span></li>
            </ol>
          </div>

          <Apartado id="usar" numero={1} titulo="Cuatro pasos y a ejecutar" nota="Lo importante no es leer el plan, es ejecutarlo" fichas={USAR} />
          <Apartado id="prompt" numero={2} titulo="El prompt completo" nota="Cópialo entero y pégalo tal cual en un chat nuevo" fichas={[{ titulo: "Prompt: tu consultor de e-commerce", codigo: PROMPT }]} desde={5} />
          <Apartado id="piezas" numero={3} titulo="Cinco piezas, cada una con su función" nota="Si quitas alguna, la respuesta pierde calidad. Puedes reutilizar la misma estructura para otros objetivos" fichas={PIEZAS} desde={6} />
          <Apartado
            id="caso"
            numero={4}
            titulo="Ajústalo a tu caso"
            nota="Añade una línea al final del prompt con tu situación"
            fichas={[{ titulo: "Cuéntale cómo eres tú", codigo: "Vivo en Madrid, tengo 2 horas al día y me interesan los productos de cosmética natural.", notas: [["Funciona si", "El plan de la fase 1 ya viene adaptado a tu ciudad, tu tiempo y tu sector."]] }]}
            desde={11}
          />
        </article>
      </div>

      <section className="rc-mas">
        <div className="rc-ancho">
          <div className="rc-mas-titulo">
            <h2>Más recursos</h2>
            <Link href="/recursos">Ver todos →</Link>
          </div>
          <Lista recursos={RECURSOS} />
        </div>
      </section>

      <Pie />
    </>
  );
}
