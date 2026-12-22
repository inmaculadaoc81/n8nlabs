import type { Metadata } from "next";
import { CalendarCheck, BookOpen, MonitorPlay, Star, Globe, Tag, ArrowRight } from "lucide-react";
import { CITA_URL } from "@/lib/recursos";

// Página para el enlace de la biografía de Instagram: lo importante a un toque, sin menú ni distracciones.
export const metadata: Metadata = {
  title: "N8n Labs · Enlaces",
  description: "Agenda una asesoría gratuita, solicita una demo, recursos y más.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/links" },
};

const ENLACES = [
  { icono: CalendarCheck, t: "Agendar asesoría gratuita", s: "Analizamos tu caso sin compromiso", href: CITA_URL, destacado: true, externo: true },
  { icono: BookOpen, t: "Recursos", s: "Guías y artículos sobre automatización", href: "/recursos" },
  { icono: MonitorPlay, t: "Solicitar demo", s: "Mira una automatización funcionando", href: "/probar" },
  { icono: Star, t: "Empresas que confiaron en nosotros", s: "", href: "/casos-de-exito" },
  { icono: Globe, t: "Visitar web", s: "automatizacionesn8n.com", href: "/" },
  { icono: Tag, t: "Precios", s: "Planes que crecen contigo", href: "/servicios" },
];

const CSS = `
.lk{position:fixed;inset:0;z-index:300;overflow-y:auto;background:#f4f8fb;font-family:var(--font-poppins),system-ui,sans-serif;color:#0f2d4a}
.lk-top{position:relative;background:radial-gradient(900px 380px at 85% -10%,rgba(26,166,176,.35),transparent 70%),linear-gradient(135deg,#0b2742,#10405d 70%,#0e3652);padding:40px 20px 150px;text-align:center;color:#fff}
.lk-top::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:90px;background:#f4f8fb;clip-path:ellipse(75% 100% at 50% 100%)}
.lk-logo{display:block;margin:0 auto;width:68px;height:68px;border-radius:16px;object-fit:cover;border:3px solid rgba(255,255,255,.9);box-shadow:0 8px 26px rgba(0,0,0,.25)}
.lk-marca{margin:10px 0 0;font-size:1.05rem;font-weight:600;letter-spacing:-.01em}
.lk-marca b{color:#2cc4cf;font-weight:700}
.lk h1{font-size:clamp(1.9rem,5vw,2.8rem);font-weight:800;letter-spacing:-.03em;margin:22px 0 6px}
.lk-sub{margin:0;color:#cfe3ec;font-size:1rem}
.lk-in{max-width:840px;margin:-110px auto 0;padding:0 20px 36px;position:relative}
.lk-lista{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media (max-width:640px){.lk-lista{grid-template-columns:1fr}.lk-in{margin-top:-120px}}
.lk-b{display:flex;align-items:center;gap:16px;min-height:86px;padding:16px 20px;text-align:left;text-decoration:none;color:#0f2d4a;background:#fff;border-radius:18px;box-shadow:0 10px 30px rgba(15,45,74,.12);transition:transform .18s,box-shadow .18s}
.lk-b:hover{transform:translateY(-3px);box-shadow:0 16px 38px rgba(26,166,176,.28)}
.lk-i{flex:none;display:flex;width:48px;height:48px;align-items:center;justify-content:center;border-radius:12px;background:#dcf1f3;color:#1aa6b0}
.lk-b strong{display:block;font-size:1.02rem;font-weight:700;line-height:1.25;letter-spacing:-.01em}
.lk-b small{display:block;margin-top:3px;font-size:.84rem;color:#5b7384;line-height:1.35}
.lk-f{margin-left:auto;flex:none;color:#1aa6b0}
.lk-b.on{background:linear-gradient(135deg,#1aa6b0,#168f98);color:#fff;box-shadow:0 14px 34px rgba(26,166,176,.45)}
.lk-b.on .lk-i{background:rgba(255,255,255,.2);color:#fff}
.lk-b.on small{color:rgba(255,255,255,.9)}
.lk-b.on .lk-f{color:#fff}
@keyframes lk-sube{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.lk-logo,.lk-marca,.lk h1,.lk-sub,.lk-b,.lk-pie{animation:lk-sube .6s cubic-bezier(.22,1,.36,1) both}
.lk h1{animation-delay:.06s}.lk-sub{animation-delay:.1s}
.lk-b:nth-child(1){animation-delay:.14s}.lk-b:nth-child(2){animation-delay:.2s}.lk-b:nth-child(3){animation-delay:.26s}.lk-b:nth-child(4){animation-delay:.32s}.lk-b:nth-child(5){animation-delay:.38s}.lk-b:nth-child(6){animation-delay:.44s}
.lk-pie{animation-delay:.5s;margin:30px 0 0;text-align:center;font-size:.85rem;color:#5b7384}
.lk-pie b{color:#0f2d4a}
.lk-b:active{transform:scale(.985)}
@media (prefers-reduced-motion:reduce){.lk *{animation:none!important;transition:none!important}}
`;

export default function LinksPage() {
  return (
    <div className="lk">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="lk-top">
        <img className="lk-logo" src="/logogeneral.png" alt="N8n Labs" />
        <p className="lk-marca">N<b>8</b>n Labs</p>
        <h1>Automatizamos tus procesos</h1>
        <p className="lk-sub">Escoge el enlace que más te interese.</p>
      </div>
      <div className="lk-in">
        <div className="lk-lista">
          {ENLACES.map(({ icono: I, t, s, href, destacado, externo }) => (
            <a key={t} href={href} className={`lk-b${destacado ? " on" : ""}`} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className="lk-i"><I size={22} /></span>
              <span><strong>{t}</strong>{s && <small>{s}</small>}</span>
              <ArrowRight className="lk-f" size={20} />
            </a>
          ))}
        </div>
        <p className="lk-pie"><b>N8N LABS</b> · Automatizaciones para tu empresa.</p>
      </div>
    </div>
  );
}
