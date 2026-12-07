import { NextResponse } from "next/server";

// La web no guarda nada: reenvía la consulta a la API de Kelatos, que la guarda en el CRM y la manda por correo a soporte@automatizacionesn8n.com.
const API = process.env.KELATOS_BLOG_API ?? "https://db.affirmatechnology.com/kelatos-api";
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const texto = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  const c = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!c || typeof c !== "object") return NextResponse.json({ ok: false, error: "Datos no válidos" }, { status: 400 });

  // Robots: rellenan el campo oculto o envían en menos de 3 segundos. Se les dice que sí y no se manda nada.
  if (texto(c.website, 200) || Date.now() - Number(c.ts || 0) < 3000) return NextResponse.json({ ok: true });

  const nombre = texto(c.nombre, 160).replace(/[\r\n]+/g, " ");
  const email = texto(c.email, 180);
  const mensaje = texto(c.mensaje, 4000);
  const novedades = c.novedades === true;
  if (!nombre || !mensaje) return NextResponse.json({ ok: false, error: "Escribe tu nombre y tu consulta." }, { status: 400 });
  if (!EMAIL.test(email)) return NextResponse.json({ ok: false, error: "Revisa el correo electrónico." }, { status: 400 });
  if (c.privacidad !== true) return NextResponse.json({ ok: false, error: "Tienes que aceptar la política de privacidad." }, { status: 400 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "";
  try {
    const res = await fetch(`${API}/webhooks/web-contacto`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sitio: "automatizacionesn8n",
        nombre_sitio: "N8n Labs",
        asunto: `Nueva consulta desde automatizacionesn8n.com — ${nombre}`,
        texto: `Nombre: ${nombre}\nEmail: ${email}\nAcepta recibir novedades: ${novedades ? "SÍ" : "no"}\nConsulta: ${mensaje}`,
        responder_a: email,
        contacto: { nombre, mensaje, novedades },
        ip,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    const j = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !j.ok) return NextResponse.json({ ok: false, error: j.error || "No se pudo enviar. Inténtalo de nuevo." }, { status: res.status === 429 ? 429 : 400 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "No se pudo enviar. Inténtalo en unos minutos o escríbenos por WhatsApp." }, { status: 502 });
  }
}
