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
