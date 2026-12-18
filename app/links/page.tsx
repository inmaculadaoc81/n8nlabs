import type { Metadata } from "next";
import { CalendarCheck, Layers, Star, Trophy, Handshake, Users, ArrowUpRight, Phone, ShieldCheck, Brain, MapPin, MessageCircle } from "lucide-react";
import { CITA_URL, WHATSAPP_URL } from "@/lib/recursos";

// Página para el enlace de la biografía de Instagram: lo importante a un toque, sin menú ni distracciones.
export const metadata: Metadata = {
  title: "N8n Labs · Enlaces",
  description: "Agenda una cita con demo, servicios, reseñas, casos de éxito y más.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/links" },
};

const ENLACES = [
  { icono: CalendarCheck, t: "Agendar cita y demo", s: "Te enseñamos la automatización con los datos de tu negocio", href: CITA_URL, destacado: true, externo: true },
  { icono: Layers, t: "Servicios", s: "Qué automatizamos: atención, citas, facturas, ventas…", href: "/servicios" },
  { icono: Star, t: "Reseñas", s: "Lo que dicen nuestros clientes", href: "/resenas" },
  { icono: Trophy, t: "Casos de éxito", s: "Qué hicimos en cada negocio, paso a paso", href: "/casos-de-exito" },
  { icono: Handshake, t: "Cómo trabajamos contigo, 1:1", s: "De la demo a la implementación, de tú a tú", href: "/como-trabajamos" },
  { icono: Users, t: "Sobre nosotros", s: "Quiénes somos y dónde estamos", href: "/sobre-nosotros" },
];

const CSS = `
.lk{position:fixed;inset:0;z-index:300;overflow-y:auto;background:radial-gradient(1000px 500px at 50% -10%,#dbeafe,transparent 70%),linear-gradient(180deg,#eff6ff,#fff 60%);font-family:var(--font-poppins),system-ui,sans-serif;color:#0f172a}
.lk-in{max-width:520px;margin:0 auto;padding:44px 20px 40px;text-align:center}
.lk-logo{display:block;margin:0 auto;width:84px;height:84px;border-radius:18px;object-fit:cover;border:3px solid #fff;box-shadow:0 8px 30px rgba(37,99,235,.25)}
.lk h1{font-size:1.45rem;font-weight:700;letter-spacing:-.025em;margin:16px 0 4px}
.lk-sub{color:#475569;font-size:.92rem;line-height:1.55;margin:0 auto 26px;max-width:380px}
.lk-lista{display:flex;flex-direction:column;gap:12px}
.lk-b{display:flex;align-items:center;gap:14px;padding:15px 16px;text-align:left;text-decoration:none;color:#0f172a;background:#fff;border:1px solid #e2e8f0;border-radius:10px;box-shadow:0 2px 10px rgba(15,23,42,.05);transition:transform .18s,box-shadow .18s,border-color .18s}
.lk-b:hover{transform:translateY(-2px);box-shadow:0 10px 26px rgba(37,99,235,.18);border-color:#93c5fd}
.lk-i{flex:none;display:flex;width:42px;height:42px;align-items:center;justify-content:center;border-radius:8px;background:#eff6ff;color:#2563eb}
.lk-b strong{display:block;font-size:.98rem;font-weight:600;letter-spacing:-.01em}
.lk-b small{display:block;margin-top:2px;font-size:.78rem;color:#64748b;line-height:1.4}
.lk-f{margin-left:auto;flex:none;color:#94a3b8}
.lk-b.on{background:linear-gradient(135deg,#1d4ed8,#2563eb 60%,#3b82f6);border-color:transparent;color:#fff;box-shadow:0 10px 28px rgba(37,99,235,.4)}
.lk-b.on .lk-i{background:rgba(255,255,255,.18);color:#fff}
.lk-b.on small{color:rgba(255,255,255,.85)}
.lk-b.on .lk-f{color:rgba(255,255,255,.8)}
@keyframes lk-sube{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes lk-brillo{0%{transform:translateX(-120%) skewX(-20deg)}60%,100%{transform:translateX(260%) skewX(-20deg)}}
@keyframes lk-pulso{0%,100%{box-shadow:0 10px 28px rgba(37,99,235,.4)}50%{box-shadow:0 12px 36px rgba(37,99,235,.62)}}
.lk-logo,.lk h1,.lk-sub,.lk-chips,.lk-b,.lk-redes,.lk-pie{animation:lk-sube .6s cubic-bezier(.22,1,.36,1) both}
.lk h1{animation-delay:.06s}.lk-sub{animation-delay:.1s}.lk-chips{animation-delay:.14s}
.lk-b:nth-child(1){animation-delay:.18s}.lk-b:nth-child(2){animation-delay:.24s}.lk-b:nth-child(3){animation-delay:.3s}.lk-b:nth-child(4){animation-delay:.36s}.lk-b:nth-child(5){animation-delay:.42s}.lk-b:nth-child(6){animation-delay:.48s}
.lk-redes{animation-delay:.54s}.lk-pie{animation-delay:.6s}
.lk-b{position:relative;overflow:hidden}
.lk-b.on{animation:lk-sube .6s cubic-bezier(.22,1,.36,1) .18s both,lk-pulso 3s ease-in-out 1s infinite}
.lk-b.on::after{content:"";position:absolute;top:0;left:0;width:40%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent);animation:lk-brillo 3.8s ease-in-out 1.2s infinite}
.lk-b:active{transform:scale(.985)}
.lk-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 0 22px}
.lk-chips span{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;font-size:.74rem;font-weight:500;color:#1e40af;background:#fff;border:1px solid #dbeafe;border-radius:8px}
.lk-redes{display:flex;justify-content:center;gap:12px;margin-top:26px}
.lk-redes a{display:flex;width:44px;height:44px;align-items:center;justify-content:center;border-radius:10px;background:#fff;border:1px solid #e2e8f0;color:#2563eb;transition:transform .18s,background .18s,color .18s}
.lk-redes a:hover{transform:translateY(-2px);background:#2563eb;color:#fff}
@media (prefers-reduced-motion:reduce){.lk *{animation:none!important;transition:none!important}.lk-b.on::after{display:none}}
.lk-pie{margin-top:26px;font-size:.78rem;color:#94a3b8}
`;

export default function LinksPage() {
  return (
    <div className="lk">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="lk-in">
        <img className="lk-logo" src="/logogeneral.png" alt="n8nlabs" />
        <h1>N8n Labs</h1>
        <p className="lk-sub">Automatizamos tu negocio con Inteligencia Artificial. Elige lo que te interesa:</p>
        <div className="lk-chips">
          <span><Brain size={13} /> IA propia</span>
          <span><ShieldCheck size={13} /> Sin compromiso</span>
          <span><MapPin size={13} /> Madrid</span>
        </div>
        <div className="lk-lista">
          {ENLACES.map(({ icono: I, t, s, href, destacado, externo }) => (
            <a key={t} href={href} className={`lk-b${destacado ? " on" : ""}`} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className="lk-i"><I size={20} /></span>
              <span><strong>{t}</strong><small>{s}</small></span>
              <ArrowUpRight className="lk-f" size={18} />
            </a>
          ))}
        </div>
        <div className="lk-redes">
          <a href="https://www.instagram.com/n8nlabs" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
          <a href="tel:+34910054012" aria-label="Llamar"><Phone size={19} /></a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={19} /></a>
        </div>
        <p className="lk-pie">automatizacionesn8n.com · Madrid</p>
      </div>
    </div>
  );
}
