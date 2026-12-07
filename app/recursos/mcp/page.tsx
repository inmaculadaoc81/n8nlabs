import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import Copiar from "@/components/recursos/Copiar";
import Indice from "@/components/recursos/Indice";
import Lista from "@/components/recursos/Lista";
import Pie from "@/components/recursos/Pie";
import { partesFecha, RECURSOS } from "@/lib/recursos";

const recurso = RECURSOS.find((r) => r.slug === "mcp")!;

export const metadata: Metadata = {
  title: "Conecta tus herramientas a Claude con MCP | Guía gratis",
  description: recurso.resumen,
  openGraph: { title: recurso.titulo, description: recurso.resumen, images: [recurso.portada], type: "article" },
};

const APARTADOS = [
  { id: "palabras", titulo: "Las tres palabras" },
  { id: "app", titulo: "Desde la app de Claude" },
  { id: "code", titulo: "Desde Claude Code" },
  { id: "seguridad", titulo: "Antes de conectar" },
  { id: "ideas", titulo: "Ideas para empresas" },
  { id: "fuentes", titulo: "Dónde leerlo de la fuente" },
];

type Ficha = { titulo: string; texto?: string; codigo?: string; notas?: [string, string][] };

const PALABRAS: Ficha[] = [
  { titulo: "Servidor MCP", texto: "El programa que expone una herramienta para que la IA pueda usarla. Lo ofrece el proveedor (por ejemplo, tu CRM) o lo montas tú.", notas: [["Dónde vive", "En internet (servidor remoto, con una URL) o en tu ordenador (servidor local)."]] },
  { titulo: "Conector", texto: "El nombre que recibe un servidor MCP una vez añadido a Claude. Es lo que activas o desactivas en cada conversación.", notas: [["Piénsalo como", "La aplicación instalada en tu móvil."]] },
  { titulo: "Herramientas (tools)", texto: "Las acciones concretas que ofrece cada servidor: «buscar cliente», «crear tarea», «leer hoja de cálculo»… Claude elige cuál usar según lo que le pides.", notas: [["Piénsalo como", "Los botones de esa aplicación."]] },
];

const APP: Ficha[] = [
  { titulo: "Abre los conectores", texto: "En Claude, ve a Personalizar → Conectores. Antes de añadir uno a mano, mira si ya está en el directorio oficial de conectores.", notas: [["Planes", "En el plan gratuito puedes añadir un conector personalizado."]] },
  { titulo: "Añade uno personalizado", texto: "Pulsa Añadir, pasa el ratón por Personalizado y elige Web.", notas: [["En equipos", "En planes Team y Enterprise lo añade primero el propietario de la organización; después cada persona se conecta con su cuenta."]] },
  { titulo: "Nombre y URL", texto: "Escribe un nombre (es el que verás en la lista), pega la URL del servidor tal cual la da el proveedor, con su ruta, y pulsa Continuar.", notas: [["De dónde sale la URL", "De la documentación de la herramienta que quieres conectar. Suele terminar en /mcp."], ["Importante", "Claude se conecta desde la nube de Anthropic, no desde tu ordenador: el servidor tiene que ser accesible por internet."]] },
  { titulo: "Autenticación", texto: "Claude detecta la configuración del servidor. Si te pide iniciar sesión, pulsa Conectar y entra con tu cuenta de esa herramienta." },
  { titulo: "Actívalo en el chat", texto: "En la conversación, activa el conector y pídele algo concreto.", notas: [["Para probar", "«Busca en el CRM los contactos de esta semana»."]] },
  { titulo: "Quítalo cuando no lo uses", texto: "Desde la misma pantalla de conectores puedes desconectarlo o eliminarlo en cualquier momento." },
];

const CODE: Ficha[] = [
  { titulo: "1 · Añadir un servidor remoto", codigo: "claude mcp add --transport http notion https://mcp.notion.com/mcp", notas: [["Las partes", "«--transport http» indica que el servidor está en una URL. El nombre («notion») lo eliges tú."]] },
  { titulo: "2 · Comprobar que está conectado", codigo: "claude mcp list" },
  { titulo: "3 · Iniciar sesión y usarlo", codigo: "/mcp", notas: [["Dónde se escribe", "Dentro de Claude Code, no en la terminal. Verás tus servidores y podrás iniciar sesión en los que lo pidan."], ["Después", "Pídele las tareas en lenguaje normal."]] },
  { titulo: "4 · Quitarlo", codigo: "claude mcp remove notion" },
  { titulo: "Si el servidor usa una clave", codigo: 'claude mcp add --transport http mi-api https://api.ejemplo.com/mcp --header "Authorization: Bearer TOKEN"', notas: [["Cuándo", "Si el proveedor te da un token en vez de un inicio de sesión."], ["Cuidado", "Nunca pegues tokens o contraseñas en un chat ni los subas a un repositorio compartido."]] },
  { titulo: "¿Para quién queda disponible?", texto: "Por defecto el servidor queda solo para ti en ese proyecto.", notas: [["--scope user", "Lo tienes en todos tus proyectos."], ["--scope project", "Lo compartes con tu equipo."]] },
];

const SEGURIDAD: Ficha[] = [
  { titulo: "Solo servidores de confianza", texto: "Usa los del directorio oficial o los que publica el propio proveedor. Desconfía de URLs que te pasen por mensaje o de servidores sin autor claro." },
  { titulo: "Revisa los permisos", texto: "Al iniciar sesión, mira qué pide: ¿solo leer, o también escribir y borrar? Da el mínimo necesario." },
  { titulo: "Cuidado con el contenido externo", texto: "Una web, un correo o un documento puede llevar instrucciones escondidas para la IA. Revisa las acciones antes de aprobarlas.", notas: [["Nombre técnico", "Inyección de instrucciones (prompt injection)."]] },
  { titulo: "Aprueba las acciones importantes", texto: "Enviar, borrar, pagar o modificar registros de clientes: que siempre pase por una persona antes de ejecutarse." },
  { titulo: "MCP no hace magia", texto: "El conector solo puede hacer lo que permita la API de la herramienta. Si la API no lo ofrece, el MCP tampoco." },
  { titulo: "Protección de datos", texto: "Si conectas datos personales de clientes, revisa tus obligaciones de RGPD y el tratamiento que hace cada proveedor.", notas: [["Si algo no cuadra", "Desconecta el servidor y revoca el acceso desde la propia herramienta (ajustes de seguridad o aplicaciones conectadas)."]] },
];

const IDEAS: Ficha[] = [
  { titulo: "Ventas: pregúntale a tu CRM", texto: "«¿Qué clientes llevan más de 60 días sin comprar?», sin montar informes." },
  { titulo: "Finanzas: hojas y facturas", texto: "Resumir los gastos del mes o detectar facturas pendientes a partir de tus hojas de cálculo." },
  { titulo: "Equipo: tareas y documentos", texto: "Crear tareas desde una reunión o encontrar el documento que nadie sabe dónde está." },
  { titulo: "n8n + MCP: tus automatizaciones como herramientas de Claude", texto: "Con n8n puedes publicar un flujo como servidor MCP: Claude lo usa como una herramienta más («genera el presupuesto», «da de alta al cliente») y el flujo hace el resto con tus reglas, aprobaciones y registros." },
];

const FUENTES = [
  { titulo: "El protocolo MCP", texto: "Qué es y cómo funciona el estándar. En inglés.", url: "https://modelcontextprotocol.io" },
  { titulo: "Conectores personalizados en Claude", texto: "Cómo añadir un conector desde la app, en qué planes y las recomendaciones de seguridad. En inglés.", url: "https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp" },
  { titulo: "MCP en Claude Code", texto: "Todas las formas de añadir un servidor, los estados y los permisos. En inglés.", url: "https://code.claude.com/docs/en/mcp" },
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

export default function GuiaMcpPage() {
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
            <h1>Conecta tus herramientas a <mark>Claude</mark> con MCP</h1>
            <p>Qué es, cómo activarlo paso a paso y qué revisar antes de darle acceso a los datos de tu empresa.</p>
            <a className="rc-boton" href={recurso.pdf} download>
              <Download size={15} /> Descargar la guía en PDF
            </a>
          </div>
          <a className="rc-portada" href={recurso.pdf} target="_blank" rel="noopener noreferrer" aria-label="Abrir la guía en PDF">
            <em>{recurso.etiqueta}</em>
            <img src={recurso.portada} alt="Portada de la guía de MCP de N8n Labs" />
          </a>
        </div>
      </header>

      <div className="rc-ancho rc-cuerpo">
        <Indice apartados={APARTADOS} />
        <article>
          <p className="rc-intro">
            Esto es lo que prometimos en el vídeo. <strong>MCP (Model Context Protocol)</strong> es un estándar abierto para conectar una IA con otras
            herramientas: tu CRM, tus documentos, tu correo, tu base de datos… Funciona como un enchufe universal: si una herramienta tiene servidor
            MCP, Claude puede usarla sin integraciones a medida.
          </p>

          <div className="rc-uso">
            <h2>Cómo usarlo</h2>
            <ol>
              <li><b>1</b><span>Elige un camino: <a href="#app">desde la app de Claude</a> si no usas la terminal, o <a href="#code">desde Claude Code</a> si ya lo tienes instalado.</span></li>
              <li><b>2</b><span>Empieza por una herramienta que solo lea (consultar, buscar) y prueba con datos que no sean sensibles.</span></li>
              <li><b>3</b><span>Antes de conectar algo con datos de clientes, lee <a href="#seguridad">antes de conectar</a>.</span></li>
            </ol>
          </div>

          <Apartado id="palabras" numero={1} titulo="Las tres palabras" nota="Con estos tres conceptos entiendes cualquier guía de MCP" fichas={PALABRAS} />
          <Apartado id="app" numero={2} titulo="Desde la app de Claude" nota="Sin terminal: solo necesitas la URL del servidor MCP" fichas={APP} desde={4} />
          <Apartado id="code" numero={3} titulo="Desde Claude Code" nota="En la terminal, con el comando claude mcp" fichas={CODE} desde={10} />
          <Apartado id="seguridad" numero={4} titulo="Antes de conectar" nota="Un conector le da a la IA acceso real a tus herramientas" fichas={SEGURIDAD} desde={16} />
          <Apartado id="ideas" numero={5} titulo="Ideas para empresas" nota="Usos que vemos en pymes, de menos a más avanzado" fichas={IDEAS} desde={22} />

          <section id="fuentes" className="rc-apartado">
            <h2><span>06</span>Dónde leerlo de la fuente</h2>
            <p className="rc-apartado-nota">Documentación oficial</p>
            {FUENTES.map((x, i) => (
              <a key={x.url} className="rc-fuente" href={x.url} target="_blank" rel="noopener noreferrer">
                <b>{String(i + 1).padStart(2, "0")}</b>
                <div>
                  <h3>{x.titulo}</h3>
                  <p>{x.texto}</p>
                  <small>{new URL(x.url).hostname} <ExternalLink size={11} /></small>
                </div>
              </a>
            ))}
          </section>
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
