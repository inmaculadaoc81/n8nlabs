// Recursos gratuitos que se regalan en los vídeos. Para añadir uno nuevo: una entrada aquí (la más reciente primero),
// su página en app/recursos/<slug>/ y, si tiene PDF, el archivo en public/recursos/.
export type Recurso = {
  slug: string;
  etiqueta: string;
  titulo: string;
  resumen: string;
  fecha: string; // AAAA-MM-DD
  temas: string[];
  portada: string;
  pdf?: string;
};

export const RECURSOS: Recurso[] = [
  {
    slug: "prompt",
    etiqueta: "PROMPT",
    titulo: "Tu marca propia en 30 días, con la IA como consultora",
    resumen: "El prompt que convierte a ChatGPT, Gemini o Claude en tu consultor de e-commerce: un plan fase a fase, con tareas, herramientas y plazos, para lanzar tu primera marca aunque empieces de cero.",
    fecha: "2026-12-31",
    temas: ["IA", "E-commerce"],
    portada: "/recursos/prompt-portada.png",
    pdf: "/recursos/guia-marca-propia-30-dias-n8nlabs.pdf",
  },
  {
    slug: "claude",
    etiqueta: "CLAUDE",
    titulo: "15 skills que convierten a Claude en medio equipo",
    resumen: "Quince skills gratuitas de repositorios oficiales: qué hace cada una, cómo pedírsela y un prompt para instalarlas todas de una sola vez en Claude Code.",
    fecha: "2026-12-29",
    temas: ["Claude", "Skills"],
    portada: "/recursos/claude-portada.png",
    pdf: "/recursos/guia-15-skills-claude-n8nlabs.pdf",
  },
  {
    slug: "jugada",
    etiqueta: "JUGADA",
    titulo: "Los 12 anuncios que venden más que el que tienes ahora",
    resumen: "Los doce ángulos de anuncio que casi nadie prueba: cuándo necesitas cada uno, qué hace por ti y cómo saber que te falta. Con una lista para marcar los que ya usas.",
    fecha: "2026-12-28",
    temas: ["Anuncios", "Publicidad"],
    portada: "/recursos/jugada-portada.png",
    pdf: "/recursos/guia-12-angulos-n8nlabs.pdf",
  },
  {
    slug: "muse",
    etiqueta: "MUSE",
    titulo: "Conecta Muse a tu Instagram",
    resumen: "Cómo enlazar Muse con tu cuenta de Instagram y tus mensajes, comprobar que lee bien tus datos y crear tus paneles con dos prompts listos.",
    fecha: "2026-12-23",
    temas: ["Instagram", "Muse"],
    portada: "/recursos/muse-portada.png",
    pdf: "/recursos/guia-muse-instagram-n8nlabs.pdf",
  },
  {
    slug: "mcp",
    etiqueta: "MCP",
    titulo: "Conecta tus herramientas a Claude con MCP",
    resumen: "Qué es MCP, cómo activarlo paso a paso desde la app o desde Claude Code, y qué revisar antes de darle acceso a los datos de tu empresa.",
    fecha: "2026-12-07",
    temas: ["Claude", "Herramientas"],
    portada: "/recursos/mcp-portada.png",
    pdf: "/recursos/guia-mcp-n8nlabs.pdf",
  },
];

const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
export function partesFecha(fecha: string) {
  const [anio, mes, dia] = fecha.split("-");
  return { dia, mes: MESES[Number(mes) - 1], anio };
}

export const CITA_URL = "https://cal.com/n8n-automatizaciones/30min";
export const WHATSAPP_URL = "https://wa.me/34696660598?text=" + encodeURIComponent("Hola, vengo de un recurso de Instagram");
