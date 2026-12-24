// Datos públicos de la web usados por el SEO (metadatos, sitemap, datos estructurados).
// Solo contiene lo que ya aparece publicado en la propia web.

export const SITE_URL = "https://automatizacionesn8n.com";
export const SITE_NAME = "N8n Labs";
export const SITE_TITLE = "N8n Labs | Automatizaciones con n8n";
export const SITE_DESCRIPTION = "Diseñamos e implementamos automatizaciones con n8n para equipos B2B: conectamos tus herramientas, ahorras horas y reduces errores.";

export const REDES: [string, string][] = [
  ["Facebook", "https://www.facebook.com/profile.php?id=61595181420430&sk=reels_tab"],
  ["Instagram", "https://www.instagram.com/n8nlabs/reels/"],
  ["TikTok", "https://www.tiktok.com/@n8nlabs"],
  ["LinkedIn", "https://www.linkedin.com/company/n8nlabs/home/"],
  ["YouTube", "https://www.youtube.com/channel/UChkh-NWbhS4ngrOhCSspGMQ"],
];

export const BUSINESS = {
  name: SITE_NAME,
  url: SITE_URL,
  email: "soporte@automatizacionesn8n.com",
  telephone: "+34623201011",
  address: {
    streetAddress: "Calle Blasco de Garay 63",
    addressLocality: "Madrid",
    addressRegion: "Madrid",
    addressCountry: "ES",
  },
} as const;

/** URL absoluta a partir de una ruta relativa. */
export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
