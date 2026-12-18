import { NextResponse } from "next/server";

// Las demos de /probar son reales: esta ruta solo reenvía la petición a un flujo de n8n (con IA local) y devuelve su respuesta.
// El flujo ya limita el uso por persona y por día; aquí solo se pasa la IP y se acotan los tamaños.
const BASE = process.env.DEMO_N8N_BASE ?? "https://sswebhookss.affirmatechnology.com/webhook";
const SECRET = process.env.DEMO_SECRET ?? "";
const RUTAS: Record<string, { path: string; max: number }> = {
  chat: { path: "probar-chat", max: 8_000 },
  facturas: { path: "probar-facturas", max: 4_400_000 },
};

export const maxDuration = 120;

export async function POST(req: Request, ctx: { params: Promise<{ tipo: string }> }) {
  const { tipo } = await ctx.params;
  const ruta = RUTAS[tipo];
  if (!ruta || !SECRET) return NextResponse.json({ ok: false, error: "No disponible" }, { status: 404 });
  const cuerpo = await req.text();
  if (cuerpo.length > ruta.max) return NextResponse.json({ ok: false, error: "Contenido demasiado grande" }, { status: 413 });
  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return NextResponse.json({ ok: false, error: "Formato no válido" }, { status: 415 });
  // En Vercel x-forwarded-for puede traer valores puestos por el cliente; se prefiere la cabecera que pone la plataforma.
  const h = req.headers;
  const ip = (h.get("x-vercel-forwarded-for") ?? h.get("x-real-ip") ?? (h.get("x-forwarded-for") ?? "").split(",").pop() ?? "").split(",")[0].trim() || "?";
  try {
    const r = await fetch(`${BASE}/${ruta.path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-demo-secret": SECRET, "x-demo-ip": ip },
      body: cuerpo,
      cache: "no-store",
      signal: AbortSignal.timeout(115_000),
    });
    const j = await r.json().catch(() => ({ ok: false, error: "Respuesta no válida" }));
    return NextResponse.json(j, { status: r.status === 200 ? 200 : r.status });
  } catch {
    return NextResponse.json({ ok: false, error: "La demo tarda más de lo normal. Inténtalo de nuevo en un momento." }, { status: 504 });
  }
}
