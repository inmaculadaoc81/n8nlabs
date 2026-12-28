import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import Indice from "@/components/recursos/Indice";
import Lista from "@/components/recursos/Lista";
import Pie from "@/components/recursos/Pie";
import { CITA_URL, partesFecha, RECURSOS } from "@/lib/recursos";

const recurso = RECURSOS.find((r) => r.slug === "jugada")!;

export const metadata: Metadata = {
  title: "Los 12 anuncios que venden más que el que tienes ahora | Guía gratis",
  description: recurso.resumen,
  openGraph: { title: recurso.titulo, description: recurso.resumen, images: [recurso.portada], type: "article" },
};

const APARTADOS = [
  { id: "angulos", titulo: "Los doce ángulos" },
  { id: "turno", titulo: "Tu turno: márcalos" },
  { id: "siguiente", titulo: "El siguiente paso" },
];

type Ficha = { titulo: string; texto?: string; notas?: [string, string][] };

const ANGULOS: Ficha[] = [
  { titulo: "El que frena el pulgar", texto: "Cuándo lo necesitas: tu anuncio se ve bien, pero nadie pasa del primer segundo.", notas: [["Público", "Frío"], ["Lo que hace por ti", "Su único trabajo es que te miren. Vender ya lo hace otro. Sin este, los otros once no llegan a verse."], ["Cómo saber que te falta", "Tienes muchas reproducciones y casi ninguna llega al final. La gente no te ignora: es que ni te llega a ver."]] },
  { titulo: "El que duele antes de vender", texto: "Cuándo lo necesitas: tu producto resuelve una molestia concreta y tu anuncio empieza enseñando el producto.", notas: [["Público", "Frío"], ["Lo que hace por ti", "Hace que se reconozca antes de saber que le están vendiendo. Cuando aparece tu producto, ya ha aceptado que tiene el problema."], ["Cómo saber que te falta", "Tu anuncio explica lo que hace tu producto, pero no nombra en ningún momento lo que le pasa a quien lo compra."]] },
  { titulo: "El que se entiende sin sonido", texto: "Cuándo lo necesitas: tu producto cambia algo que se ve.", notas: [["Público", "Frío y templado"], ["Lo que hace por ti", "Funciona en silencio, a media pantalla y sin leer una palabra. Es el que menos depende de que te presten atención."], ["Cómo saber que te falta", "Tienes fotos del producto, pero ninguna del momento exacto en que el problema deja de existir."]] },
  { titulo: "El que explica sin explicar", texto: "Cuándo lo necesitas: a quien no te conoce le cuesta entender qué es lo que vendes.", notas: [["Público", "Frío"], ["Lo que hace por ti", "Responde la única pregunta que importa en frío: qué es esto y para qué sirve."], ["Cómo saber que te falta", "Necesitas texto encima del vídeo para que se entienda. Si hace falta leer, ya has perdido."]] },
  { titulo: "El que se ve a sí mismo", texto: "Cuándo lo necesitas: tu producto llega a casa y abrirlo da gusto.", notas: [["Público", "Templado"], ["Lo que hace por ti", "El que mira no ve a otro abriendo la caja. Se ve a sí mismo. Es el que más mueve el carrito en gente que ya te conoce."], ["Cómo saber que te falta", "Tienes fotos de estudio impecables y ni una sola imagen de tu producto llegando a una casa de verdad."]] },
  { titulo: "El que da la cara", texto: "Cuándo lo necesitas: tu producto necesita que alguien se fíe antes de comprar.", notas: [["Público", "Templado"], ["Lo que hace por ti", "Transmite una confianza que ninguna foto de producto consigue. Y es el formato que más tarda en quemarse."], ["Cómo saber que te falta", "No hay ni una persona hablando de tu marca en toda tu publicidad."]] },
  { titulo: "El que justifica el precio", texto: "Cuándo lo necesitas: eres más caro que la alternativa y no sabes cómo defenderlo.", notas: [["Público", "Templado"], ["Lo que hace por ti", "Cambia la pregunta. Deja de ser «¿me lo compro?» y pasa a ser «¿cuál me compro?»."], ["Cómo saber que te falta", "Cuando alguien pregunta por qué cuestas más, la respuesta la das tú por privado. Debería darla el anuncio."]] },
  { titulo: "El que mata la duda", texto: "Cuándo lo necesitas: te visitan, lo meten en el carrito y no compran.", notas: [["Público", "Templado y recuperación"], ["Lo que hace por ti", "Le quita el trabajo de dudar. Va directo a la razón concreta por la que no te compró el mes pasado."], ["Cómo saber que te falta", "Tienes carritos abandonados y ni un solo anuncio que responda por qué se abandonaron."]] },
  { titulo: "El que se toca con los ojos", texto: "Cuándo lo necesitas: tu producto se nota en la mano y en pantalla parece uno más.", notas: [["Público", "Templado"], ["Lo que hace por ti", "Justifica el precio sin nombrar el precio. Es lo más parecido a tenerlo delante."], ["Cómo saber que te falta", "Estás compitiendo por precio contra productos que no tienen ni la mitad de tu calidad."]] },
  { titulo: "El que vende el después", texto: "Cuándo lo necesitas: tu producto se entiende solo, pero no emociona a nadie.", notas: [["Público", "Frío"], ["Lo que hace por ti", "No vende el objeto. Vende la vida en la que ese objeto ya está. Es el que mejor aguanta cuando abres el público."], ["Cómo saber que te falta", "En todas tus fotos el producto está en el centro y no hay una vida alrededor."]] },
  { titulo: "El que tiene un porqué", texto: "Cuándo lo necesitas: tu producto no tiene una demostración espectacular.", notas: [["Público", "Templado"], ["Lo que hace por ti", "Convierte una marca en una persona. Es el que más marca construye y el que menos gente se atreve a copiar."], ["Cómo saber que te falta", "Nadie sabe por qué existe tu producto. Ni tus clientes."]] },
  { titulo: "El que cierra", texto: "Cuándo lo necesitas: hay gente que ya te conoce y no termina de decidirse.", notas: [["Público", "Recuperación"], ["Lo que hace por ti", "Cierra a quien ya estaba convencido y solo necesitaba una razón para hacerlo hoy."], ["Cómo saber que te falta", "Lo estás usando con gente que no te conoce. Ahí un descuento no dice «barato». Dice «no vale nada»."]] },
];

const TURNO: Ficha[] = [
  { titulo: "1 o 2 marcados", texto: "No tienes un problema de inversión. Tienes uno de producción." },
  { titulo: "3 a 5 marcados", texto: "Vas bien, pero estás dejando público sin tocar." },
  { titulo: "6 o más", texto: "Poca gente llega aquí. Lo que te queda es afinar." },
];

function Apartado({ id, numero, titulo, nota, fichas, desde = 1, numerar = true }: { id: string; numero: number; titulo: string; nota: string; fichas: Ficha[]; desde?: number; numerar?: boolean }) {
  return (
    <section id={id} className="rc-apartado">
      <h2><span>{String(numero).padStart(2, "0")}</span>{titulo}</h2>
      <p className="rc-apartado-nota">{nota}</p>
      {fichas.map((f, i) => (
        <article key={f.titulo} className="rc-ficha">
          <header>
            {numerar && <b>{String(desde + i).padStart(2, "0")}</b>}
            <h3>{f.titulo}</h3>
          </header>
          {f.texto && <p>{f.texto}</p>}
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

export default function GuiaJugadaPage() {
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
            <h1>Los 12 anuncios que <mark>venden más</mark> que el que tienes ahora</h1>
            <p>No hace falta subir el presupuesto ni cambiar de público. Solo saber cuáles te faltan. Aquí están los doce, con una lista para marcar los que ya usas.</p>
            <a className="rc-boton" href={recurso.pdf} download>
              <Download size={15} /> Descargar la guía en PDF
            </a>
          </div>
          <a className="rc-portada" href={recurso.pdf} target="_blank" rel="noopener noreferrer" aria-label="Abrir la guía en PDF">
            <em>{recurso.etiqueta}</em>
            <img src={recurso.portada} alt="Portada de la guía Los 12 anuncios de N8n Labs" />
          </a>
        </div>
      </header>

      <div className="rc-ancho rc-cuerpo">
        <Indice apartados={APARTADOS} />
        <article>
          <p className="rc-intro">
            Esto es lo que prometimos en el vídeo. <strong>Tu anuncio no dejó de funcionar: se quemó.</strong> Funcionaba, y un día empezó a costarte más cada
            venta sin que tocaras nada. Una sesión de fotos son dos semanas y una factura de cuatro cifras, y de ahí salen seis piezas con suerte. Eso no se
            arregla cambiando el público: se arregla teniendo más que enseñar.
          </p>

          <div className="rc-uso">
            <h2>Antes de empezar</h2>
            <ol>
              <li><b>1</b><span>Léelo con tu cuenta de anuncios abierta al lado. Al final hay una lista para marcar los que ya usas. La mayoría marca dos.</span></li>
              <li><b>2</b><span><strong>Responde antes de seguir:</strong> ¿cuántos anuncios distintos has puesto a competir este mes? ¿Cuándo probaste por última vez una idea nueva de verdad? Si el que mejor te funciona se muere mañana, ¿qué metes?</span></li>
              <li><b>3</b><span>Si has tardado en contestar, el problema no es tu público.</span></li>
            </ol>
          </div>

          <Apartado id="angulos" numero={1} titulo="Los doce ángulos" nota="Nadie sabe de antemano cuál va a ganar: por eso hacen falta más oportunidades de acertar" fichas={ANGULOS} />
          <Apartado id="turno" numero={2} titulo="Tu turno: márcalos" nota="Con sinceridad: cuenta el que tienes activo hoy, no el que hiciste una vez el año pasado" fichas={TURNO} numerar={false} />

          <section id="siguiente" className="rc-apartado">
            <h2><span>03</span>El siguiente paso</h2>
            <p className="rc-apartado-nota">Ya sabes cuáles te faltan. Ahora hay que producirlos.</p>
            <article className="rc-ficha">
              <header><h3>¿Cuál va primero en tu caso?</h3></header>
              <p>Hacemos anuncios para marcas que ya invierten en publicidad. Sin sesión de fotos, sin estudio y sin modelos. Partimos de tu cuenta, de lo que vendes y de lo que ya has probado; el plan se diseña a medida y tú solo lo apruebas.</p>
              <dl>
                <div><dt>Antes</dt><dd>Miramos los anuncios que tienes activos y entramos en tu web.</dd></div>
                <div><dt>En la llamada</dt><dd>Te enseñamos cuáles te faltan y cuáles pondríamos primero. Quince minutos por videollamada.</dd></div>
                <div><dt>Después</dt><dd>Si encajamos, diseñamos tu plan. Si no, te quedas con la lista.</dd></div>
              </dl>
              <p style={{ marginTop: 16 }}><a className="rc-boton" href={CITA_URL} target="_blank" rel="noopener noreferrer">Elegir día y hora</a></p>
            </article>
          </section>
        </article>
      </div>

      <section className="rc-mas">
        <div className="rc-ancho">
          <div className="rc-mas-titulo">
            <h2>Más recursos</h2>
            <Link href="/recursos">Ver todos →</Link>
          </div>
          <Lista recursos={RECURSOS.filter((r) => r.slug !== "jugada")} />
        </div>
      </section>

      <Pie />
    </>
  );
}
