import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import Indice from "@/components/recursos/Indice";
import Lista from "@/components/recursos/Lista";
import Pie from "@/components/recursos/Pie";
import { CITA_URL, partesFecha, RECURSOS } from "@/lib/recursos";

const recurso = RECURSOS.find((r) => r.slug === "claude")!;

export const metadata: Metadata = {
  title: "15 skills que convierten a Claude en medio equipo | Guía gratis",
  description: recurso.resumen,
  openGraph: { title: recurso.titulo, description: recurso.resumen, images: [recurso.portada], type: "article" },
};

const APARTADOS = [
  { id: "instalar", titulo: "Instálalas de golpe" },
  { id: "skills", titulo: "Las 15 skills" },
  { id: "trucos", titulo: "Cuatro trucos" },
  { id: "siguiente", titulo: "El siguiente paso" },
];

type Ficha = { titulo: string; texto?: string; notas?: [string, string][]; codigo?: string };

const PROMPT = `Instala estas 15 skills en Claude Code para todos mis proyectos, en este orden:

1. Mira mi versión de Node con \`node -v\`. Necesito la 22.20 o una más nueva. Si no la tengo, explícame cómo instalarla o actualizarla y espera a que te confirme.
2. Ejecuta estos comandos uno a uno, solo desde estos repositorios oficiales:
npx -y skills add https://github.com/mattpocock/skills --skill grill-me grilling -g -a claude-code -y
npx -y skills add https://github.com/JuliusBrussee/caveman --skill caveman -g -a claude-code -y
npx -y skills add https://github.com/vercel-labs/skills --skill find-skills -g -a claude-code -y
npx -y skills add https://github.com/anthropics/skills --skill frontend-design canvas-design docx skill-creator -g -a claude-code -y
npx -y skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines -g -a claude-code -y
npx -y skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit ai-seo content-strategy pricing -g -a claude-code -y
npx -y skills add https://github.com/kar2phi/video-lens --skill video-lens video-lens-gallery video-lens-recs -g -a claude-code -y
npx -y skills add https://github.com/vercel-labs/agent-browser --skill agent-browser -g -a claude-code -y
3. Agent Browser necesita su propio programa. Pregúntame si lo quiero; si digo que sí, ejecuta \`npm install -g agent-browser\` y luego \`agent-browser install\`.
4. Instala Video Use desde https://github.com/browser-use/video-use siguiendo su install.md. Antes de instalar nada con brew u otro instalador, dime qué vas a instalar y espera mi sí. Necesita una clave de ElevenLabs: no me la pidas por el chat, dime en qué archivo pegarla. Si no lo quiero, sáltate este paso.
5. Comprueba con \`npx -y skills ls -g\` que están todas y enséñamelas en una lista.
6. Recuérdame cerrar y abrir de nuevo Claude Code para que las cargue.

Reglas: no instales nada fuera de esta lista, no cambies el resto de mi configuración, no uses sudo y, si algo falla, enséñame el error y pregúntame antes de probar otra cosa.`;

const SKILLS: Ficha[] = [
  {
    "titulo": "Grill-Me",
    "texto": "Antes de ponerte a hacer algo, te interroga pregunta a pregunta hasta que tu idea o tu encargo están bien definidos.",
    "notas": [
      [
        "De",
        "Matt Pocock · github.com/mattpocock/skills"
      ],
      [
        "Pídeselo así",
        "/grill-me Quiero lanzar una newsletter de recetas fáciles"
      ],
      [
        "Ojo",
        "Solo funciona si la llamas escribiendo /grill-me."
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/mattpocock/skills --skill grill-me grilling -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Caveman",
    "texto": "Obliga a Claude a contestar en pocas palabras. Gastas menos tokens y tu plan te dura más.",
    "notas": [
      [
        "De",
        "Julius Brussee · github.com/JuliusBrussee/caveman"
      ],
      [
        "Pídeselo así",
        "/caveman y después trabaja como siempre"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/JuliusBrussee/caveman --skill caveman -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Agent Browser",
    "texto": "Claude maneja un navegador por su cuenta: entra en páginas, pulsa botones, rellena formularios y hace capturas.",
    "notas": [
      [
        "De",
        "Vercel · github.com/vercel-labs/agent-browser"
      ],
      [
        "Pídeselo así",
        "Entra en la web de [tienda] y pásame sus precios en una tabla"
      ],
      [
        "Ojo",
        "Además de la skill necesita instalar su propio programa. El prompt te lo pregunta antes."
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/vercel-labs/agent-browser --skill agent-browser -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Find Skills",
    "texto": "Busca en el directorio skills.sh la skill que mejor encaja con lo que quieres hacer y te la instala.",
    "notas": [
      [
        "De",
        "Vercel · github.com/vercel-labs/skills"
      ],
      [
        "Pídeselo así",
        "Búscame una skill para hacer presentaciones"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/vercel-labs/skills --skill find-skills -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Frontend Design",
    "texto": "Hace que tus webs y pantallas no parezcan sacadas de una plantilla: tipografía, color y composición pensados.",
    "notas": [
      [
        "De",
        "Anthropic · github.com/anthropics/skills"
      ],
      [
        "Pídeselo así",
        "Hazme la web de mi cafetería con la skill frontend-design"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/anthropics/skills --skill frontend-design -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Web Design Guidelines",
    "texto": "Pasa tu web por las pautas de diseño de Vercel (accesibilidad, usabilidad y detalles) y te dice qué corregir.",
    "notas": [
      [
        "De",
        "Vercel · github.com/vercel-labs/agent-skills"
      ],
      [
        "Pídeselo así",
        "Revisa mi web con web-design-guidelines y corrige lo que falle"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Canvas Design",
    "texto": "Diseña carteles, pósters y piezas gráficas y te las entrega en PNG o PDF.",
    "notas": [
      [
        "De",
        "Anthropic · github.com/anthropics/skills"
      ],
      [
        "Pídeselo así",
        "Hazme un cartel para el evento del sábado con canvas-design"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/anthropics/skills --skill canvas-design -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "SEO Audit",
    "texto": "Revisa tu web y te da la lista de cambios para aparecer mejor en Google.",
    "notas": [
      [
        "De",
        "Corey Haines · github.com/coreyhaines31/marketingskills"
      ],
      [
        "Pídeselo así",
        "Haz una auditoría SEO de [tu web]"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "AI SEO",
    "texto": "Igual que la anterior, pero pensada para que ChatGPT, Claude o Perplexity te mencionen y te recomienden.",
    "notas": [
      [
        "De",
        "Corey Haines · github.com/coreyhaines31/marketingskills"
      ],
      [
        "Pídeselo así",
        "¿Qué cambio en mi web para que ChatGPT recomiende mi negocio?"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/coreyhaines31/marketingskills --skill ai-seo -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Video Lens",
    "texto": "Le pasas un enlace de YouTube y te devuelve un resumen con las ideas clave y el minuto de cada tema.",
    "notas": [
      [
        "De",
        "kar2phi · github.com/kar2phi/video-lens"
      ],
      [
        "Pídeselo así",
        "Resúmeme este vídeo: [enlace de YouTube]"
      ],
      [
        "Ojo",
        "La primera vez pide permiso para instalar lo que necesita (Python)."
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/kar2phi/video-lens --skill video-lens video-lens-gallery video-lens-recs -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Video Use",
    "texto": "Le das una carpeta de clips y te monta el vídeo: corta silencios y muletillas, ajusta el color y añade subtítulos.",
    "notas": [
      [
        "De",
        "Browser Use · github.com/browser-use/video-use"
      ],
      [
        "Pídeselo así",
        "Monta estos clips en un reel de 30 segundos con subtítulos"
      ],
      [
        "Ojo",
        "Necesita ffmpeg y una clave de ElevenLabs. La clave la pegas tú en el archivo que te indique Claude, nunca en el chat."
      ],
      [
        "Instalar solo esta",
        "Se instala desde github.com/browser-use/video-use siguiendo su install.md."
      ]
    ]
  },
  {
    "titulo": "Content Strategy",
    "texto": "Te prepara la estrategia de contenido completa: pilares, temas y qué publicar.",
    "notas": [
      [
        "De",
        "Corey Haines · github.com/coreyhaines31/marketingskills"
      ],
      [
        "Pídeselo así",
        "Hazme una estrategia de contenido para mi cuenta de [tema]"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/coreyhaines31/marketingskills --skill content-strategy -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Pricing",
    "texto": "Te ayuda a fijar cuánto cobrar por tu servicio o producto y cómo organizar tus planes.",
    "notas": [
      [
        "De",
        "Corey Haines · github.com/coreyhaines31/marketingskills"
      ],
      [
        "Pídeselo así",
        "¿Cuánto debería cobrar por [tu servicio]?"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/coreyhaines31/marketingskills --skill pricing -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Docx",
    "texto": "Crea y edita documentos de Word reales: propuestas, contratos o informes.",
    "notas": [
      [
        "De",
        "Anthropic · github.com/anthropics/skills"
      ],
      [
        "Pídeselo así",
        "Hazme una propuesta en Word para un cliente que quiere [servicio]"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/anthropics/skills --skill docx -g -a claude-code -y"
      ]
    ]
  },
  {
    "titulo": "Skill Creator",
    "texto": "Le cuentas cómo trabajas y te crea una skill propia para que Claude lo haga siempre así.",
    "notas": [
      [
        "De",
        "Anthropic · github.com/anthropics/skills"
      ],
      [
        "Pídeselo así",
        "Quiero crear una skill con mi forma de [tarea]. Pregúntame lo que necesites"
      ],
      [
        "Instalar solo esta",
        "npx -y skills add https://github.com/anthropics/skills --skill skill-creator -g -a claude-code -y"
      ]
    ]
  }
];

const TRUCOS: Ficha[] = [
  { titulo: "No hace falta nombrarlas", texto: "Casi todas se activan solas cuando pides algo que encaja. Si quieres asegurarte, menciona la skill en tu mensaje." },
  { titulo: "Dos van con barra", texto: "Grill-Me y Caveman se activan escribiendo /grill-me o /caveman." },
  { titulo: "¿Cuáles tienes?", texto: "Pídele a Claude: «enséñame mis skills instaladas». Y si te falta alguna, con Find Skills le dices qué quieres hacer y te busca la mejor." },
  { titulo: "¿Quieres quitar alguna?", texto: "Pega esto en Claude Code cambiando el nombre por la skill que quieras borrar:", codigo: "Desinstala de Claude Code las skills que te diga con `npx -y skills remove --global [nombres]`, por ejemplo `npx -y skills remove --global caveman`. Dime qué has quitado y recuérdame reiniciar Claude Code. No toques nada más de mi configuración." },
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
          {f.codigo && <pre>{f.codigo}</pre>}
        </article>
      ))}
    </section>
  );
}

export default function GuiaClaudePage() {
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
            <h1>15 skills que convierten a Claude en <mark>medio equipo</mark></h1>
            <p>Todas gratuitas y de repositorios oficiales. Qué hace cada una, cómo pedírsela y el prompt para instalarlas de una sola vez.</p>
            <a className="rc-boton" href={recurso.pdf} download>
              <Download size={15} /> Descargar la guía en PDF
            </a>
          </div>
          <a className="rc-portada" href={recurso.pdf} target="_blank" rel="noopener noreferrer" aria-label="Abrir la guía en PDF">
            <em>{recurso.etiqueta}</em>
            <img src={recurso.portada} alt="Portada de la guía 15 skills para Claude de N8n Labs" />
          </a>
        </div>
      </header>

      <div className="rc-ancho rc-cuerpo">
        <Indice apartados={APARTADOS} />
        <article>
          <p className="rc-intro">
            Esto es lo que prometimos en el vídeo. <strong>No hace falta saber programar:</strong> copias un texto, lo pegas en Claude Code y él se encarga del resto.
            Necesitas Claude Code abierto en la terminal o en VS Code y Node 22.20 o superior (el prompt lo comprueba por ti).
          </p>

          <section id="instalar" className="rc-apartado">
            <h2><span>01</span>Instálalas de golpe</h2>
            <p className="rc-apartado-nota">Cinco minutos. Ninguna clave ni contraseña se pega en el chat.</p>
            <article className="rc-ficha">
              <header><h3>Copia y pega tal cual</h3></header>
              <p>Abre Claude Code, pega este prompt y contesta si pregunta (Agent Browser y Video Use necesitan programas extra y te pide permiso). Al terminar, cierra y vuelve a abrir Claude Code.</p>
              <pre>{PROMPT}</pre>
            </article>
          </section>

          <Apartado id="skills" numero={2} titulo="Las 15 skills" nota="Qué hace cada una y cómo pedírsela. ¿Solo quieres alguna? Cada ficha trae su propio comando." fichas={SKILLS} />
          <Apartado id="trucos" numero={3} titulo="Cuatro trucos" nota="Para sacarles partido" fichas={TRUCOS} numerar={false} />

          <section id="siguiente" className="rc-apartado">
            <h2><span>04</span>El siguiente paso</h2>
            <p className="rc-apartado-nota">Las skills te ayudan a ti. Nosotros automatizamos tu negocio.</p>
            <article className="rc-ficha">
              <header><h3>¿Qué te gustaría que se hiciera solo?</h3></header>
              <p>Montamos automatizaciones con IA para pymes: atención por WhatsApp, citas, facturas y mucho más, conectado con lo que ya usas.</p>
              <dl>
                <div><dt>Antes</dt><dd>Nos cuentas qué tarea de tu negocio te quita más tiempo.</dd></div>
                <div><dt>En la llamada</dt><dd>Te enseñamos cómo la automatizaríamos, con un ejemplo real.</dd></div>
                <div><dt>Después</dt><dd>Si encaja, la montamos. Si no, te quedas con las ideas.</dd></div>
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
          <Lista recursos={RECURSOS.filter((r) => r.slug !== "claude")} />
        </div>
      </section>

      <Pie />
    </>
  );
}
