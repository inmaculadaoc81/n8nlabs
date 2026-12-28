"use client";

import { useState, useRef, useEffect, useCallback, ReactNode } from "react";
import { getCalApi } from "@calcom/embed-react";
import { Sparkles } from "lucide-react";
import { RESENAS } from "@/lib/resenas";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
// @ts-ignore
import landTopo from "world-atlas/countries-110m.json";

function ScrollReveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(26px)", transition: `opacity 0.75s ease ${delay}s, transform 0.75s cubic-bezier(0.22,1,0.36,1) ${delay}s` }}>
      {children}
    </div>
  );
}

const FAQS = [
  { q: "¿Cuánto tarda una automatización?",   a: "Un flujo sencillo, de 1 a 2 semanas. Un proyecto completo, con varias integraciones y pruebas, de 3 a 6 semanas. Te damos un plazo cerrado antes de empezar." },
  { q: "¿Cuánto cuesta?",                     a: "Depende del alcance. Tras la asesoría gratuita te damos un presupuesto cerrado, sin sorpresas y sin permanencia." },
  { q: "¿Con qué herramientas trabajáis?",    a: "n8n como base, más IA, APIs y bases de datos. Si n8n no encaja en algún punto, programamos a medida." },
  { q: "¿Se conecta con lo que ya uso?",      a: "Sí: HubSpot, Salesforce, WhatsApp, Gmail, Google Sheets, Notion, Airtable, tu ERP o tu facturación. Si usa API, lo conectamos." },
  { q: "¿Qué pasa si algo falla?",            a: "Monitorizamos cada flujo y te avisamos de cualquier fallo. Hay planes de soporte mensuales opcionales para resolverlo y seguir mejorando." },
  { q: "¿Mis datos están seguros?",           a: "Firmamos un acuerdo de confidencialidad, usamos accesos mínimos y credenciales cifradas, y cumplimos el RGPD." },
];

function FaqSection() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section style={{ background:"#f5f7fb", padding:"9rem 1.5rem 8rem", contentVisibility:"auto", containIntrinsicSize:"0 600px", position:"relative", overflow:"hidden" }}>
      {/* Subtle radial glow top-center */}
      <div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:700, height:320, background:"radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.10) 0%, transparent 70%)", pointerEvents:"none" }} />

      <div className="faq-grid" style={{ maxWidth:1050, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:"5rem", alignItems:"start", position:"relative", zIndex:1 }}>

        {/* Left col */}
        <div className="faq-sticky" style={{ position:"sticky", top:120 }}>
          <div style={{ fontSize:"0.68rem", fontWeight:600, color:"#2563eb", letterSpacing:"0.18em", textTransform:"uppercase" as const, marginBottom:"1rem", fontFamily:"var(--font-poppins)" }}>Soporte</div>
          <h2 style={{ fontWeight:600, fontSize:"clamp(2rem,3vw,2.8rem)", color:"#0f0f0f", letterSpacing:"-0.035em", lineHeight:1.1, margin:"0 0 1.2rem" }}>
            Preguntas<br/>
            <em style={{ fontFamily:"Times New Roman, Georgia, serif", fontStyle:"italic", fontWeight:400, color:"#2563eb" }}>frecuentes.</em>
          </h2>
          <p style={{ fontSize:"0.85rem", color:"#5b6270", lineHeight:1.75, margin:"0 0 2rem", fontFamily:"var(--font-poppins)", maxWidth:260 }}>
            Plazos, precios, seguridad y cómo trabajamos. Si tu duda no está aquí, la resolvemos en una llamada de 30 minutos.
          </p>
          <a href="#agendar" style={{ display:"inline-flex", alignItems:"center", gap:"0.4rem", fontSize:"0.82rem", fontWeight:600, color:"#2563eb", textDecoration:"none", fontFamily:"var(--font-poppins)", borderBottom:"1px solid rgba(37,99,235,0.35)", paddingBottom:"0.1rem" }}
            onMouseEnter={e => (e.currentTarget.style.color="#0f0f0f")}
            onMouseLeave={e => (e.currentTarget.style.color="#2563eb")}
          >
            ¿Más preguntas? Agenda una llamada
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
        </div>

        {/* Right col — accordion */}
        <div style={{ display:"flex", flexDirection:"column" }}>
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderTop: i === 0 ? "1px solid rgba(0,0,0,0.09)" : "none" }}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  style={{
                    width:"100%", display:"flex", alignItems:"center", justifyContent:"space-between", gap:"1rem",
                    background:"transparent", border:"none", borderBottom:"1px solid rgba(0,0,0,0.09)",
                    padding:"1.4rem 0", cursor:"pointer", textAlign:"left",
                  }}
                >
                  <span style={{ fontSize:"0.93rem", fontWeight:500, color: isOpen ? "#0f0f0f" : "#2b303b", fontFamily:"var(--font-poppins)", lineHeight:1.4, transition:"color 0.2s" }}>
                    {faq.q}
                  </span>
                  <span style={{
                    width:26, height:26, borderRadius:"50%", flexShrink:0,
                    border:"1px solid rgba(0,0,0,0.15)",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    background: isOpen ? "rgba(37,99,235,0.15)" : "transparent",
                    transition:"background 0.2s, transform 0.3s",
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </span>
                </button>
                <div style={{ maxHeight: isOpen ? 260 : 0, overflow:"hidden", transition:"max-height 0.35s cubic-bezier(0.4,0,0.2,1)" }}>
                  <p style={{ padding:"1rem 2.5rem 1.5rem 0", fontSize:"0.86rem", color:"#5b6270", lineHeight:1.8, margin:0, fontFamily:"var(--font-poppins)" }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}



function Estrellas({ n, tam = 15 }: { n: number; tam?: number }) {
  return (
    <span aria-label={`${n} de 5 estrellas`} style={{ display:"inline-flex", gap:2 }}>
      {[1, 2, 3, 4, 5].map((k) => (
        <svg key={k} width={tam} height={tam} viewBox="0 0 24 24" fill={k <= n ? "#f5a623" : "#e3e6ef"}><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" /></svg>
      ))}
    </span>
  );
}

function Resena_Video({ r }: { r: (typeof RESENAS)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);
  const [error, setError] = useState(false);
  return (
    <div style={{ position:"relative", width:"100%", height:"100%", minHeight:250, borderRadius:16, overflow:"hidden", background:`#0b1437 url(${r.imagen}) center/cover no-repeat` }}>
      {!error && r.video && (
        <video ref={ref} src={r.video} poster={r.imagen} playsInline preload="none" controls={play}
          onEnded={() => setPlay(false)} onError={() => { setError(true); setPlay(false); }}
          style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", display: play ? "block" : "none" }} />
      )}
      {!play && (
        <>
          <div aria-hidden style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,rgba(8,14,40,0.15) 0%,rgba(8,14,40,0.75) 100%)" }} />
          <button onClick={() => { if (error) return; setPlay(true); setTimeout(() => ref.current?.play().catch(() => setError(true)), 30); }}
            aria-label={`Ver el vídeo de ${r.nombre}`}
            style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-60%)", width:62, height:62, borderRadius:"50%", border:"none", cursor: error ? "default" : "pointer", background:"rgba(255,255,255,0.95)", color:"#1d4ed8", display:"grid", placeItems:"center", boxShadow:"0 8px 30px rgba(0,0,0,0.35)" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
          </button>
          <div style={{ position:"absolute", left:16, right:16, bottom:14, color:"#fff", fontFamily:"var(--font-poppins)" }}>
            <div style={{ fontSize:"0.72rem", letterSpacing:"0.14em", textTransform:"uppercase" as const, opacity:0.8 }}>{error ? "Vídeo próximamente" : "Reseña en vídeo"}</div>
            <div style={{ fontSize:"1rem", fontWeight:500, marginTop:2 }}>{r.nombre}</div>
            <a href={`https://${r.empresa}`} target="_blank" rel="noopener noreferrer" className="rv-link" style={{ fontSize:"0.8rem", color:"#9db8ff", textDecoration:"none" }}>{r.empresa} ↗</a>
          </div>
        </>
      )}
    </div>
  );
}

function ResenasSection() {
  const POR_PAGINA = 3;
  const paginas = Math.ceil(RESENAS.length / POR_PAGINA);
  const [pg, setPg] = useState(0);
  const [dir, setDir] = useState(1);
  const [saliendo, setSaliendo] = useState(false);
  const ir = (d: number) => {
    if (saliendo) return;
    setDir(d); setSaliendo(true);
    setTimeout(() => { setPg((p) => (p + d + paginas) % paginas); setSaliendo(false); }, 280);
  };
  const grupo = RESENAS.slice(pg * POR_PAGINA, pg * POR_PAGINA + POR_PAGINA);
  // La tarjeta de imagen/vídeo de cada página: el vídeo si algún cliente del grupo lo tiene, y si no su foto.
  const conVideo = grupo.find((x) => x.video);
  const medio = conVideo ?? grupo[grupo.length - 1];
  const flecha = (activa: boolean) => ({ width:46, height:46, borderRadius:"50%", border:"1px solid rgba(255,255,255,0.55)", background: activa ? "transparent" : "transparent", color:"#fff", cursor:"pointer", display:"grid", placeItems:"center", fontSize:"1.05rem" } as const);
  const tarjeta = (x: (typeof RESENAS)[number], extra: React.CSSProperties = {}) => (
    <article key={x.nombre} className="rv-card" style={{ background:"#f3f6ff", borderRadius:16, padding:"22px 22px 20px", display:"flex", flexDirection:"column", minHeight:250, ...extra }}>
      <div aria-hidden style={{ fontFamily:"Times New Roman, Georgia, serif", fontSize:"2.6rem", lineHeight:0.6, color:"#2563eb", height:22 }}>“</div>
      <p style={{ margin:"10px 0 0", fontSize:"0.9rem", lineHeight:1.65, color:"#1c2547", fontFamily:"var(--font-poppins)", display:"-webkit-box", WebkitLineClamp:5, WebkitBoxOrient:"vertical" as const, overflow:"hidden" }}>{x.texto}</p>
      <div style={{ marginTop:10, fontSize:"0.66rem", fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase" as const, color:"#2563eb", fontFamily:"var(--font-poppins)" }}>{x.implementado}</div>
      <div style={{ marginTop:"auto", paddingTop:14, display:"flex", alignItems:"center", gap:11 }}>
        <img src={x.logo} alt="" style={{ width:42, height:42, borderRadius:"50%", objectFit:"contain", background:"#fff", border:"1px solid #dfe6fb", padding:4 }} />
        <div style={{ lineHeight:1.3, fontFamily:"var(--font-poppins)" }}>
          <div style={{ fontSize:"0.9rem", fontWeight:500, color:"#0f1b4d" }}>{x.nombre}</div>
          <div style={{ fontSize:"0.78rem", color:"#4b5a8a", display:"flex", alignItems:"center", gap:4 }}><span style={{ color:"#f59e0b" }}>★</span>{x.estrellas.toFixed(1)}/5</div>
          <a href={`https://${x.empresa}`} target="_blank" rel="noopener noreferrer" className="rv-link" style={{ fontSize:"0.76rem", color:"#2563eb", textDecoration:"none", display:"inline-flex", alignItems:"center", gap:4, maxWidth:170, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{x.empresa} <span aria-hidden>↗</span></a>
        </div>
      </div>
    </article>
  );
  return (
    <section id="resenas" style={{ background:"radial-gradient(ellipse 80% 70% at 15% 0%, #1b3a9e 0%, #0e1f63 45%, #091440 100%)", padding:"6rem 2rem", position:"relative", overflow:"hidden" }}>
      <style>{`@keyframes rvIn{from{opacity:0;transform:translateX(calc(var(--d,1)*46px)) scale(.96);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes rvOut{from{opacity:1;transform:none;filter:none}to{opacity:0;transform:translateX(calc(var(--d,1)*-46px)) scale(.97);filter:blur(5px)}}
@keyframes rvTag{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rv-cards>*{animation:rvIn .6s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--i,0)*90ms)}
.rv-cards.rv-sale>*{animation:rvOut .28s cubic-bezier(.4,0,1,1) both;animation-delay:calc(var(--i,0)*35ms)}
.rv-card{transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s}
.rv-card:hover{transform:translateY(-5px);box-shadow:0 18px 40px rgba(0,10,50,.45)}
.rv-link:hover{text-decoration:underline !important}
.rv-arrow{transition:transform .25s,background .25s,opacity .25s}.rv-arrow:hover{transform:scale(1.1);opacity:1 !important}.rv-arrow:active{transform:scale(.94)}
.rv-dot{height:6px;border-radius:6px;background:rgba(255,255,255,.3);transition:width .4s cubic-bezier(.22,1,.36,1),background .4s}
.rv-wrap{display:grid;grid-template-columns:minmax(260px,1fr) 2.1fr;gap:3rem;align-items:start}
.rv-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media (max-width:1000px){.rv-wrap{grid-template-columns:1fr;gap:2rem}}
@media (max-width:700px){.rv-cards{grid-template-columns:1fr}.rv-cards>*{grid-column:auto !important;grid-row:auto !important}}`}</style>
      <div aria-hidden style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1.2px)", backgroundSize:"26px 26px", maskImage:"linear-gradient(180deg,transparent,#000 25%,#000 75%,transparent)", WebkitMaskImage:"linear-gradient(180deg,transparent,#000 25%,#000 75%,transparent)", pointerEvents:"none" }} />
      <div className="rv-wrap" style={{ maxWidth:1250, margin:"0 auto", position:"relative", zIndex:1 }}>
        <div>
          <h2 style={{ margin:0, fontWeight:400, fontSize:"clamp(2.2rem,4vw,3.4rem)", letterSpacing:"-0.03em", lineHeight:1.08, color:"#fff", fontFamily:"Times New Roman, Georgia, serif" }}>
            Lo que dicen<br />las empresas <em style={{ color:"#9db8ff" }}>tras automatizar.</em>
          </h2>
          <p style={{ margin:"1.4rem 0 0", maxWidth:330, fontSize:"0.92rem", lineHeight:1.75, color:"rgba(255,255,255,0.72)", fontFamily:"var(--font-poppins)" }}>
            Opiniones de negocios que ya trabajan con automatizaciones e IA: menos tareas repetidas, respuestas más rápidas y más tiempo para lo importante.
          </p>
          <div style={{ display:"flex", alignItems:"center", marginTop:"1.8rem" }}>
            {RESENAS.slice(0, 3).map((x, k) => (
              <img key={x.nombre} src={x.logo} alt={x.nombre} style={{ width:46, height:46, borderRadius:"50%", objectFit:"contain", background:"#fff", border:"2px solid #0e1f63", padding:5, marginLeft: k ? -12 : 0 }} />
            ))}
            <span style={{ width:46, height:46, borderRadius:"50%", background:"#2563eb", color:"#fff", display:"grid", placeItems:"center", fontSize:"0.78rem", fontWeight:600, marginLeft:-12, border:"2px solid #0e1f63", fontFamily:"var(--font-poppins)" }}>{RESENAS.length}+</span>
          </div>
        </div>
        <div className={"rv-cards" + (saliendo ? " rv-sale" : "")} key={pg + (saliendo ? "s" : "")} style={{ ["--d" as string]: dir } as React.CSSProperties}>
          {grupo[0] && tarjeta(grupo[0], { gridColumn:2, gridRow:1, ["--i" as string]: 0 } as React.CSSProperties)}
          {grupo[1] && tarjeta(grupo[1], { gridColumn:3, gridRow:1, ["--i" as string]: 1 } as React.CSSProperties)}
          {grupo[2] && tarjeta(grupo[2], { gridColumn:1, gridRow:2, ["--i" as string]: 2 } as React.CSSProperties)}
          <div style={{ gridColumn:2, gridRow:2, minHeight:250, position:"relative", ["--i" as string]: 3 } as React.CSSProperties}>
            {medio.video
              ? <Resena_Video r={medio} />
              : (
                <div role="img" aria-label={`Imagen de lo implementado para ${medio.nombre}`} style={{ width:"100%", height:"100%", minHeight:250, borderRadius:16, background:`url(${medio.foto}) center/cover no-repeat`, position:"relative", overflow:"hidden" }}>
                  <div aria-hidden style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,rgba(8,14,40,0) 35%,rgba(8,14,40,0.85) 100%)" }} />
                  <div style={{ position:"absolute", left:16, right:16, bottom:14, color:"#fff", fontFamily:"var(--font-poppins)" }}>
                    <div style={{ fontSize:"0.72rem", letterSpacing:"0.14em", textTransform:"uppercase" as const, opacity:0.8 }}>Caso real</div>
                    <div style={{ fontSize:"1rem", fontWeight:500, marginTop:2 }}>{medio.nombre}</div>
                    <a href={`https://${medio.empresa}`} target="_blank" rel="noopener noreferrer" className="rv-link" style={{ fontSize:"0.8rem", color:"#9db8ff", textDecoration:"none" }}>{medio.empresa} ↗</a>
                  </div>
                </div>
              )}
          </div>
          <div style={{ gridColumn:3, gridRow:2, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18, ["--i" as string]: 4 } as React.CSSProperties}>
            <div style={{ display:"flex", gap:14 }}>
              <button className="rv-arrow" onClick={() => ir(-1)} aria-label="Reseñas anteriores" style={{ ...flecha(false), opacity:0.8 }}>←</button>
              <button className="rv-arrow" onClick={() => ir(1)} aria-label="Reseñas siguientes" style={{ ...flecha(true), background:"#fff", color:"#0e1f63", border:"none" }}>→</button>
            </div>
            <div aria-hidden style={{ display:"flex", gap:6, alignItems:"center" }}>
              {Array.from({ length: paginas }).map((_, k) => <span key={k} className="rv-dot" style={{ width: k === pg ? 24 : 6, background: k === pg ? "#fff" : undefined }} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BeforeAfterSlider() {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const rafId = useRef<number>(0);

  const updatePos = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const { left, width } = el.getBoundingClientRect();
    setPos(Math.min(Math.max(((clientX - left) / width) * 100, 5), 95));
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => updatePos(e.clientX));
    };
    const onUp = () => { isDragging.current = false; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(rafId.current);
    };
  }, [updatePos]);

  return (
    <section style={{ padding: "6rem 1.5rem 7rem", background: "#fff", contentVisibility:"auto", containIntrinsicSize:"0 700px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 style={{ fontWeight: 500, fontSize: "clamp(1.8rem,3vw,2.8rem)", letterSpacing: "-0.03em", lineHeight: 1.15, color: "#0f0f0f", margin: 0 }}>
            De trabajo manual a<br/>
            <em style={{ fontFamily: "Times New Roman, Georgia, serif", fontStyle: "italic", fontWeight: 400, color: "#2563eb" }}>automatización inteligente.</em>
          </h2>
          <p style={{ marginTop: "1rem", fontSize: "0.95rem", color: "#888", maxWidth: 420, margin: "1rem auto 0", lineHeight: 1.7 }}>
            Arrastra para ver cómo la IA transforma procesos repetitivos en flujos automáticos escalables.
          </p>
        </div>
        <div
          ref={containerRef}
          style={{ position: "relative", height: 460, borderRadius: 24, overflow: "hidden", cursor: "ew-resize", userSelect: "none", border: "1px solid #e8eaed", boxShadow: "0 8px 48px rgba(0,0,0,0.07)" }}
          onMouseDown={(e) => { isDragging.current = true; updatePos(e.clientX); }}
          onTouchStart={(e) => updatePos(e.touches[0].clientX)}
          onTouchMove={(e) => { e.preventDefault(); updatePos(e.touches[0].clientX); }}
        >
          {/* ── BEFORE ── */}
          <div style={{ position: "absolute", inset: 0, background: "#fafaf9", clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
              <div style={{ width: "100%", maxWidth: 340 }}>
                <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 16, padding: "1.2rem 1.4rem", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
                  <div style={{ marginBottom: "0.9rem" }}>
                    <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>Sin automatización</span>
                  </div>
                  {[
                    { text: "Seguimientos olvidados",        sub: "3 leads sin respuesta · hace 5 días" },
                    { text: "Leads en hojas de cálculo",     sub: "Excel · actualizado hace 2 días" },
                    { text: "Respuestas lentas",             sub: "Tiempo medio de respuesta: 4.2h" },
                    { text: "Tareas manuales repetitivas",   sub: "2h/día copiando datos entre apps" },
                    { text: "47 emails sin enviar",          sub: "Acumulados esta semana" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", padding: "0.5rem 0", borderBottom: i < 4 ? "1px solid #f3f4f6" : "none" }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: i % 2 === 0 ? "#ef4444" : "#f97316", flexShrink: 0, marginTop: 6, display: "block" }} />
                      <div>
                        <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#374151" }}>{item.text}</div>
                        <div style={{ fontSize: "0.68rem", color: "#9ca3af", marginTop: "0.1rem" }}>{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "0.7rem", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, padding: "0.6rem 0.85rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.85rem" }}>⚠️</span>
                  <span style={{ fontSize: "0.72rem", color: "#b91c1c", fontWeight: 500 }}>Pérdida estimada: ~12 leads/semana</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── AFTER ── */}
          <div style={{ position: "absolute", inset: 0, background: "#f8fbff", clipPath: `inset(0 0 0 ${pos}%)` }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
              <div style={{ width: "100%", maxWidth: 340 }}>
                <div style={{ background: "#fff", border: "1px solid #dbeafe", borderRadius: 16, padding: "1.2rem 1.4rem", boxShadow: "0 4px 28px rgba(37,99,235,0.09)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.85rem" }}>
                    <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "#2563eb", textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>Con N8n + IA</span>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "block" }} />
                      <span style={{ fontSize: "0.65rem", color: "#22c55e", fontWeight: 500 }}>En vivo</span>
                    </div>
                  </div>
                  <div style={{ marginBottom: "0.9rem", paddingBottom: "0.9rem", borderBottom: "1px solid #f0f4ff" }}>
                    <div style={{ fontSize: "0.68rem", color: "#9ca3af" }}>Leads procesados · este mes</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "0.45rem", marginTop: "0.2rem" }}>
                      <span style={{ fontSize: "1.6rem", fontWeight: 700, color: "#0f0f0f", lineHeight: 1 }}>847</span>
                      <span style={{ fontSize: "0.7rem", background: "#dcfce7", color: "#16a34a", fontWeight: 600, padding: "0.1rem 0.45rem", borderRadius: 999 }}>↑ 24%</span>
                    </div>
                  </div>
                  {[
                    { text: "IA responde al instante",                  sub: "Tiempo medio: 3 segundos" },
                    { text: "Flujos automatizados",                     sub: "1,247 ejecuciones · 0 errores" },
                    { text: "CRM actualizado automáticamente",          sub: "Notion + HubSpot sincronizados" },
                    { text: "Leads organizados y calificados",          sub: "Scoring automático con GPT-4" },
                    { text: "Seguimientos y reportes automáticos",      sub: "Cada lunes a las 9:00 AM" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", padding: "0.5rem 0", borderBottom: i < 4 ? "1px solid #f0f4ff" : "none" }}>
                      <span style={{ fontSize: "0.8rem", color: "#22c55e", flexShrink: 0, marginTop: 1 }}>✓</span>
                      <div>
                        <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#374151" }}>{item.text}</div>
                        <div style={{ fontSize: "0.68rem", color: "#9ca3af", marginTop: "0.1rem" }}>{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Labels */}
          <div style={{ position: "absolute", top: 18, left: 18, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", border: "1px solid #e5e7eb", borderRadius: 999, padding: "0.28rem 0.7rem", fontSize: "0.7rem", fontWeight: 700, color: "#6b7280", letterSpacing: "0.05em", opacity: pos > 12 ? 1 : 0, transition: "opacity 0.3s", zIndex: 10, userSelect: "none" as const }}>ANTES</div>
          <div style={{ position: "absolute", top: 18, right: 18, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", border: "1px solid #dbeafe", borderRadius: 999, padding: "0.28rem 0.7rem", fontSize: "0.7rem", fontWeight: 700, color: "#2563eb", letterSpacing: "0.05em", opacity: pos < 88 ? 1 : 0, transition: "opacity 0.3s", zIndex: 10, userSelect: "none" as const }}>DESPUÉS</div>

          {/* Divider line */}
          <div style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, transform: "translateX(-50%)", width: 3, background: "linear-gradient(to bottom, #ec4899, #8b5cf6, #3b82f6)", boxShadow: "0 0 18px rgba(139,92,246,0.7), 0 0 36px rgba(139,92,246,0.25)", zIndex: 20, pointerEvents: "none" }} />

          {/* Handle */}
          <div
            style={{ position: "absolute", top: "50%", left: `${pos}%`, transform: "translate(-50%, -50%)", width: 46, height: 46, borderRadius: "50%", background: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.14), 0 0 0 3px rgba(139,92,246,0.18)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 21, cursor: "ew-resize" }}
            onMouseDown={(e) => { e.stopPropagation(); isDragging.current = true; }}
          >
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
              <path d="M6 1L1 6L6 11M14 1L19 6L14 11" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

const CELL = 130;
const COLS = 19;
const ROWS = 9;

type Pattern = "empty" | "diag" | "rdiag" | "cross";
function h(n: number) { return ((n * 2654435761) >>> 0); }
function pat(c: number, r: number): Pattern {
  const v = h(c * 100 + r) % 10;
  if (v < 4) return "empty";
  if (v < 7) return "diag";
  if (v < 9) return "rdiag";
  return "cross";
}
const PATS: Record<Pattern, string> = {
  empty: "",
  diag:  "repeating-linear-gradient(45deg,  rgba(0,0,0,0.055) 0px,rgba(0,0,0,0.055) 1px,transparent 1px,transparent 13px)",
  rdiag: "repeating-linear-gradient(-45deg, rgba(0,0,0,0.055) 0px,rgba(0,0,0,0.055) 1px,transparent 1px,transparent 13px)",
  cross: "repeating-linear-gradient(45deg,  rgba(0,0,0,0.04)  0px,rgba(0,0,0,0.04)  1px,transparent 1px,transparent 13px),repeating-linear-gradient(-45deg,rgba(0,0,0,0.04) 0px,rgba(0,0,0,0.04) 1px,transparent 1px,transparent 13px)",
};

// Precomputed globe dots via orthographic projection (center 20°E, 0°N)
const GLOBE_DOTS = (() => {
  function pip(poly: [number,number][], ln: number, lt: number): boolean {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi,yi] = poly[i], [xj,yj] = poly[j];
      if (((yi>lt)!==(yj>lt)) && ln<(xj-xi)*(lt-yi)/(yj-yi)+xi) inside = !inside;
    }
    return inside;
  }
  const polys: [number,number][][] = [
    // Africa — high detail
    [[-17.5,14.7],[-17,13],[-16,12],[-15,10],[-15,8],[-14,7],[-11,5],[-8,5],[-5,5],[0,5],[2,5],[4,5],[6,4],[8,4],[9,3],[10,1],[11,0],[11,-2],[12,-4],[12,-5],[12,-8],[12,-10],[12,-14],[12,-17],[13,-19],[14,-22],[15,-26],[16,-29],[16,-31],[17,-32],[18,-34],[18,-35],[19,-35],[20,-35],[22,-34],[24,-34],[26,-34],[27,-35],[28,-33],[30,-31],[32,-29],[35,-25],[36,-22],[38,-18],[39,-15],[40,-11],[41,-8],[41,-5],[42,-2],[42,1],[43,5],[44,8],[44,10],[45,10],[48,11],[51,12],[46,12],[43,11],[42,12],[40,14],[38,18],[37,22],[37,26],[37,28],[37,31],[34,31],[32,31],[30,31],[28,32],[25,32],[22,37],[20,37],[16,37],[14,37],[11,37],[9,37],[7,37],[3,37],[0,36],[-5,36],[-8,36],[-9,33],[-10,30],[-13,24],[-17,21],[-17.5,14.7]],
    // Europe — high detail
    [[-9,36],[-6,36],[0,36],[3,36],[6,36],[10,38],[12,38],[14,38],[15,38],[16,38],[18,40],[20,38],[22,37],[24,38],[26,38],[28,41],[29,42],[30,42],[32,41],[34,41],[36,41],[36,42],[34,44],[32,44],[30,46],[28,48],[26,50],[24,54],[22,55],[20,55],[18,58],[15,58],[12,58],[10,58],[8,58],[6,57],[5,58],[2,56],[0,54],[0,52],[-2,51],[-3,48],[-5,48],[-8,44],[-9,44],[-9,36]],
    // Scandinavia
    [[5,58],[8,58],[10,58],[14,58],[18,60],[24,66],[28,70],[18,70],[10,63],[5,62],[5,58]],
    // Central Asia / Turkey / Iran
    [[36,42],[45,38],[58,38],[65,32],[80,28],[80,45],[65,52],[45,48],[36,42]],
    // Russia
    [[30,48],[45,48],[65,52],[80,55],[100,60],[80,70],[55,70],[30,65],[25,57]],
    // Arabia
    [[37,30],[37,22],[42,12],[51,12],[58,23],[56,24],[55,26],[47,23],[43,18],[42,16],[36,22],[32,29]],
    // India
    [[67,23],[72,22],[75,28],[80,28],[88,22],[92,22],[87,20],[85,18],[82,14],[80,8],[76,8],[72,13]],
    // South America eastern bulge
    [[-35,5],[-35,-3],[-34,-8],[-35,-14],[-38,-18],[-43,-23],[-48,-28],[-51,-32],[-53,-34],[-55,-38],[-65,-55],[-68,-42],[-70,-20],[-75,-8],[-75,5],[-67,1],[-60,5],[-50,5],[-44,3]],
    // Britain + Ireland hint
    [[-5,50],[-5,58],[0,58],[2,56],[0,52],[-2,51],[-5,50]],
    // Greenland — large island, polar crown left side
    [[-44,60],[-42,58],[-38,56],[-30,58],[-24,60],[-20,62],[-18,65],[-18,70],[-20,76],[-25,80],[-35,83],[-45,83],[-52,80],[-57,76],[-58,72],[-57,68],[-54,65],[-52,62],[-48,60],[-44,60]],
    // Iceland
    [[-24,63],[-22,63],[-18,63],[-14,64],[-13,65],[-14,66],[-18,66],[-22,65],[-24,64],[-24,63]],
    // Norway north / Svalbard hint
    [[15,70],[20,70],[28,72],[30,74],[28,76],[20,76],[14,74],[12,72],[15,70]],
    // Canada east + Hudson Bay region
    [[-80,60],[-75,58],[-65,58],[-60,60],[-58,65],[-60,70],[-65,72],[-70,70],[-75,65],[-78,62],[-80,60]],
    // Canada west (BC + Yukon + NWT)
    [[-140,48],[-125,48],[-120,50],[-110,52],[-100,56],[-90,58],[-80,58],[-75,60],[-70,68],[-80,70],[-95,72],[-110,70],[-120,68],[-130,64],[-138,60],[-140,56],[-140,48]],
    // Alaska
    [[-168,54],[-158,54],[-150,58],[-142,60],[-138,60],[-130,56],[-130,54],[-138,52],[-148,52],[-158,52],[-164,54],[-168,54]],
  ];
  const isLand = (ln: number, lt: number) => polys.some(p => pip(p, ln, lt));
  // original: tilted view for Section 2 grid globe (untouched)
  const CX=265, CY=220, R=165, cL=18*Math.PI/180, cT=28*Math.PI/180;
  const S=2.2;
  const nbrs8 = (ln:number,lt:number) => [
    isLand(ln,lt+S),isLand(ln,lt-S),isLand(ln+S,lt),isLand(ln-S,lt),
    isLand(ln+S,lt+S),isLand(ln-S,lt+S),isLand(ln+S,lt-S),isLand(ln-S,lt-S),
  ];
  const out: {x:number;y:number;r:number;land:boolean}[] = [];
  for (let lt=-84; lt<=84; lt+=S) {
    for (let ln=-180; ln<180; ln+=S) {
      const la=lt*Math.PI/180, lo=ln*Math.PI/180;
      const c=Math.sin(cT)*Math.sin(la)+Math.cos(cT)*Math.cos(la)*Math.cos(lo-cL);
      if (c<=0.02) continue;
      const land = isLand(ln, lt);
      const n = nbrs8(ln, lt);
      const landFrac = n.filter(Boolean).length / 8;
      let baseR: number;
      if (land) { baseR = 0.85 * (0.30 + 0.70 * landFrac); }
      else { baseR = 0.38 + 0.44 * landFrac; }
      out.push({
        x: Math.round((CX+R*Math.cos(la)*Math.sin(lo-cL))*2)/2,
        y: Math.round((CY-R*(Math.cos(cT)*Math.sin(la)-Math.sin(cT)*Math.cos(la)*Math.cos(lo-cL)))*2)/2,
        r: Math.round(baseR*Math.pow(c,0.55)*10)/10,
        land,
      });
    }
  }
  return out;
})();

const TIKTOK_URL = "https://www.tiktok.com/@n8nlabs";

function ExploraSection() {
  const items = [
    { t: "CRM, agenda e integraciones empresariales",         href: "/servicios" },
    { t: "Agentes de inteligencia artificial y Retell AI",    href: "/sobre-nosotros" },
    { t: "Atención al cliente con IA",                        href: "/probar" },
    { t: "Marketing",                                         href: "/recursos" },
    { t: "Email y gestión de correos",                        href: "/demo" },
    { t: "Telefonía, respaldo y automatización operativa",    href: "/como-trabajamos" },
    { t: "Google Business Profile",                           href: "/resenas" },
    { t: "Software a tu medida",                              href: "/casos-de-exito" },
  ];
  return (
    <section style={{ background:"#fff", padding:"6.5rem 1.5rem" }}>
      <div style={{ maxWidth:1080, margin:"0 auto" }}>
        <h2 style={{ margin:"0 0 2.4rem", maxWidth:620, fontSize:"clamp(1.7rem,3.4vw,2.6rem)", fontWeight:500, letterSpacing:"-0.03em", lineHeight:1.15, color:"#0f0f0f" }}>
          Explora todo lo que podemos{" "}
          <em style={{ fontFamily:"Times New Roman, Georgia, serif", fontStyle:"italic", fontWeight:400, color:"#2563eb" }}>hacer</em>
        </h2>
        <div className="explora-grid" style={{ display:"grid", gridTemplateColumns:"1.3fr 1fr", gap:"3rem", alignItems:"start" }}>
          <div style={{ display:"flex", flexDirection:"column" }}>
            {items.map((it, i) => (
              <a key={it.t} href={it.href}
                style={{ display:"flex", alignItems:"center", gap:"1rem", padding:"1.05rem 0", borderTop: i === 0 ? "1px solid #e2e8f0" : "none", borderBottom:"1px solid #e2e8f0", textDecoration:"none", color:"#0f0f0f", fontFamily:"var(--font-poppins)", transition:"color 0.15s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#2563eb"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#0f0f0f"; }}
              >
                <span style={{ fontSize:"0.78rem", fontWeight:700, color:"#2563eb", width:28, flexShrink:0 }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontSize:"0.95rem", fontWeight:500, flex:1 }}>{it.t}</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            ))}
          </div>
          <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" style={{ display:"block", position:"relative", borderRadius:16, overflow:"hidden", background:"#0b1437", minHeight:260, textDecoration:"none", boxShadow:"0 10px 40px rgba(15,23,42,0.12)" }}>
            <div aria-hidden style={{ position:"absolute", inset:0, background:"radial-gradient(circle at 30% 20%, rgba(37,99,235,0.35), transparent 60%)" }} />
            <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:62, height:62, borderRadius:"50%", background:"rgba(255,255,255,0.95)", display:"grid", placeItems:"center", color:"#1d4ed8" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/></svg>
            </div>
            <div style={{ position:"absolute", left:18, right:18, bottom:16, color:"#fff", fontFamily:"var(--font-poppins)" }}>
              <div style={{ fontSize:"0.72rem", letterSpacing:"0.14em", textTransform:"uppercase" as const, opacity:0.75 }}>Síguenos en TikTok</div>
              <div style={{ fontSize:"1.05rem", fontWeight:600, marginTop:2 }}>Así trabaja tu empresa sola</div>
            </div>
          </a>
        </div>
      </div>
      <style>{`@media (max-width:760px){.explora-grid{grid-template-columns:1fr !important}}`}</style>
    </section>
  );
}

function ConfianzaSection() {
  const logos = [...RESENAS, ...RESENAS];
  return (
    <section style={{ background:"#f5f7fb", padding:"3.2rem 0", borderTop:"1px solid #e9edf3", borderBottom:"1px solid #e9edf3", overflow:"hidden" }}>
      <p style={{ textAlign:"center", margin:"0 0 1.8rem", fontSize:"0.72rem", fontWeight:600, letterSpacing:"0.14em", textTransform:"uppercase" as const, color:"#64748b", fontFamily:"var(--font-poppins)" }}>
        Estas empresas ya confiaron en nosotros
      </p>
      <div className="confianza-track-wrap" style={{ maskImage:"linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)", WebkitMaskImage:"linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)" }}>
        <div className="confianza-track">
          {logos.map((r, i) => (
            <img key={r.nombre + i} src={r.logo} alt={r.nombre} title={r.nombre}
              style={{ height:36, width:"auto", maxWidth:120, objectFit:"contain", filter:"grayscale(1)", opacity:0.65 }}
            />
          ))}
        </div>
      </div>
      <style>{`
        .confianza-track{display:flex;align-items:center;gap:2.6rem;width:max-content;animation:confianza-scroll 32s linear infinite}
        .confianza-track-wrap:hover .confianza-track{animation-play-state:paused}
        @keyframes confianza-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @media (prefers-reduced-motion: reduce){.confianza-track{animation:none}}
      `}</style>
    </section>
  );
}

function ReservaSection() {
  const hoy = new Date();
  const mesTxt = hoy.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
  const mes = mesTxt.charAt(0).toUpperCase() + mesTxt.slice(1);
  const primerHueco = (new Date(hoy.getFullYear(), hoy.getMonth(), 1).getDay() + 6) % 7; // lunes = 0
  const diasEnMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
  const celdas: (number | null)[] = [...Array(primerHueco).fill(null), ...Array.from({ length: diasEnMes }, (_, i) => i + 1)];
  const diaSeleccionado = hoy.getDate();
  const horas = ["10:00", "12:30", "16:00", "18:30"];
  const horaSeleccionada = horas[1];
  const calProps = { "data-cal-namespace": "30min", "data-cal-link": "n8n-automatizaciones/30min", "data-cal-config": '{"layout":"month_view"}' };

  return (
    <section id="agendar" style={{ padding: "5rem 1.5rem", background: "#f5f7fb" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div className="reserva-grid" style={{ background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 55%, #1e3a8a 100%)", borderRadius: 28, padding: "3rem", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "3rem", alignItems: "center", position: "relative", overflow: "hidden" }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1.2px)", backgroundSize: "22px 22px", pointerEvents: "none" }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{ margin: "0 0 1rem", fontSize: "clamp(1.8rem,3.2vw,2.6rem)", fontWeight: 700, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.15 }}>
              ¿Listo para automatizar<br />tu negocio con <span style={{ color: "#bfdbfe" }}>IA</span>?
            </h2>
            <p style={{ margin: "0 0 1.8rem", color: "rgba(255,255,255,0.85)", fontSize: "0.95rem", lineHeight: 1.7, maxWidth: 360, fontFamily: "var(--font-poppins)" }}>
              30 minutos, gratis y sin compromiso. Elige día y hora.
            </p>
            <button {...calProps} type="button" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#fff", color: "#1d4ed8", fontWeight: 700, fontSize: "0.82rem", letterSpacing: "0.04em", padding: "0.9rem 1.8rem", borderRadius: 999, border: "none", cursor: "pointer", textTransform: "uppercase" as const, fontFamily: "var(--font-poppins)" }}>
              Agenda una asesoría gratuita
            </button>
          </div>

          <button {...calProps} type="button" style={{ position: "relative", zIndex: 1, background: "#fff", borderRadius: 20, padding: "1.4rem 1.5rem", boxShadow: "0 24px 60px rgba(0,0,0,0.25)", border: "none", cursor: "pointer", textAlign: "left", width: "100%", fontFamily: "var(--font-poppins)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1rem" }}>
              <span style={{ fontWeight: 700, fontSize: "1rem", color: "#0f0f0f" }}>{mes}</span>
              <span style={{ fontSize: "0.72rem", color: "#94a3b8" }}>Asesoría · 30 min</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, marginBottom: 6 }}>
              {["L", "M", "X", "J", "V", "S", "D"].map(d => <div key={d} style={{ textAlign: "center", fontSize: "0.68rem", color: "#94a3b8", fontWeight: 600 }}>{d}</div>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, marginBottom: "1.1rem" }}>
              {celdas.map((d, i) => (
                <div key={i} style={{ aspectRatio: "1", display: "grid", placeItems: "center", fontSize: "0.78rem", borderRadius: 7, color: d === diaSeleccionado ? "#fff" : d ? "#334155" : "transparent", background: d === diaSeleccionado ? "#2563eb" : "transparent", fontWeight: d === diaSeleccionado ? 700 : 500 }}>
                  {d ?? ""}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {horas.map(h => (
                <span key={h} style={{ fontSize: "0.74rem", fontWeight: 600, padding: "0.45rem 0.7rem", borderRadius: 8, background: h === horaSeleccionada ? "#2563eb" : "#f1f5f9", color: h === horaSeleccionada ? "#fff" : "#475569" }}>{h}</span>
              ))}
            </div>
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", maxWidth: 640, margin: "1.6rem auto 0", flexWrap: "wrap", gap: "0.6rem" }}>
          {["Día 1", "Día 2", "Días 3 a 5", "Después"].map(l => (
            <span key={l} style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#94a3b8", fontFamily: "var(--font-poppins)" }}>{l}</span>
          ))}
        </div>
      </div>
      <style>{`@media (max-width:760px){.reserva-grid{grid-template-columns:1fr !important}}`}</style>
    </section>
  );
}

export default function Home() {
  const gridRef = useRef<HTMLElement>(null);
  const [gridVisible, setGridVisible] = useState(false);
  const globeCanvasRef = useRef<HTMLCanvasElement>(null);
  const globe2Ref = useRef<HTMLElement>(null);
  const [globe2Visible, setGlobe2Visible] = useState(false);
  const globeCanvas2Ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setGridVisible(true); obs.disconnect(); }
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!gridVisible) return;
    const canvas = globeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 450, 400);
    GLOBE_DOTS.forEach(d => {
      const op = d.land ? Math.min(0.68, 0.38 + d.r * 0.13) : Math.min(0.40, 0.18 + d.r * 0.14);
      ctx.fillStyle = `rgba(37,99,235,${op})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, Math.max(0.3, d.r), 0, Math.PI * 2);
      ctx.fill();
    });
  }, [gridVisible]);

  useEffect(() => {
    const el = globe2Ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setGlobe2Visible(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!globe2Visible) return;
    const canvas = globeCanvas2Ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let cancelado = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 1400, H = 580;           // lienzo lógico
    const LAT_MAX = 87, LAT_MIN = -58; // recorte: sin Antártida
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const px = (ln: number) => ((ln + 180) / 360) * W;
    const py = (lt: number) => ((LAT_MAX - lt) / (LAT_MAX - LAT_MIN)) * H;

    (async () => {
      const topo: any = (await import("world-atlas/land-50m.json")).default;
      if (cancelado) return;
      const land = feature(topo as Topology, topo.objects.land) as any;

      // 1) máscara de tierra en un lienzo auxiliar (equirectangular)
      const SC = 2;
      const mask = document.createElement("canvas");
      mask.width = W * SC; mask.height = H * SC;
      const mctx = mask.getContext("2d", { willReadFrequently: true })!;
      mctx.fillStyle = "#000";
      const geoms = land.type === "FeatureCollection" ? land.features.map((f: any) => f.geometry) : [land.geometry ?? land];
      for (const g of geoms) {
        const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
        for (const poly of polys) {
          for (const off of [-360, 0, 360]) {
            mctx.beginPath();
            for (const ring of poly as number[][][]) {
              let prev = 0;
              ring.forEach(([ln0, lt]: number[], i: number) => {
                let ln = ln0;
                if (i) { while (ln - prev > 180) ln -= 360; while (ln - prev < -180) ln += 360; }
                prev = ln;
                const x = px(ln + off) * SC, y = py(lt) * SC;
                i ? mctx.lineTo(x, y) : mctx.moveTo(x, y);
              });
              mctx.closePath();
            }
            mctx.fill("evenodd");
          }
        }
      }
      const datos = mctx.getImageData(0, 0, mask.width, mask.height).data;
      const esTierra = (x: number, y: number) => {
        const xi = Math.min(mask.width - 1, Math.max(0, Math.round(x * SC)));
        const yi = Math.min(mask.height - 1, Math.max(0, Math.round(y * SC)));
        return datos[(yi * mask.width + xi) * 4 + 3] > 100;
      };

      // 2) rejilla de puntos
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const PASO = 3.6;
      for (let y = PASO / 2; y < H; y += PASO) {
        for (let x = PASO / 2; x < W; x += PASO) {
          if (esTierra(x, y)) {
            // borde de costa: puntos algo más claros; interior más sólidos
            const borde = !esTierra(x + PASO, y) || !esTierra(x - PASO, y) || !esTierra(x, y + PASO) || !esTierra(x, y - PASO);
            ctx.fillStyle = borde ? "rgba(10,10,10,0.9)" : "rgba(10,10,10,0.7)";
            ctx.beginPath(); ctx.arc(x, y, borde ? 1.0 : 0.9, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.fillStyle = "rgba(10,10,10,0.09)";
            ctx.beginPath(); ctx.arc(x, y, 0.5, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // 3) arcos entre ciudades (curvas hacia arriba)
      const C: Record<string, [number, number]> = {
        Madrid: [-3.7, 40.4], Londres: [-0.1, 51.5], Berlín: [13.4, 52.5], Lagos: [3.4, 6.5],
        Dubái: [55.3, 25.2], Riad: [46.7, 24.7], NuevaYork: [-74, 40.7], México: [-99.1, 19.4],
        SaoPaulo: [-46.6, -23.5], Bogotá: [-74.1, 4.7], Singapur: [103.8, 1.35], Mumbai: [72.9, 19.1],
      };
      const ARCOS: [string, string][] = [
        ["Madrid","NuevaYork"],["Madrid","Lagos"],["Madrid","Berlín"],["Londres","Dubái"],["Berlín","Riad"],
        ["Dubái","Singapur"],["Dubái","Mumbai"],["NuevaYork","México"],["NuevaYork","SaoPaulo"],["Madrid","Bogotá"],["Madrid","SaoPaulo"],
      ];
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(10,10,10,0.35)";
      ctx.setLineDash([4, 4]);
      for (const [a, b] of ARCOS) {
        const [x1, y1] = [px(C[a][0]), py(C[a][1])], [x2, y2] = [px(C[b][0]), py(C[b][1])];
        const alto = Math.hypot(x2 - x1, y2 - y1) * 0.28;
        ctx.beginPath(); ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - alto, x2, y2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // 4) ciudades
      for (const k of Object.keys(C)) {
        const x = px(C[k][0]), y = py(C[k][1]);
        ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fillStyle = "rgba(10,10,10,0.12)"; ctx.fill();
        ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fillStyle = "#0a0a0a"; ctx.fill();
        ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
      }
    })();
    return () => { cancelado = true; };
  }, [globe2Visible]);

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: "30min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <main>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden" style={{ paddingTop: 100 }}>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes badge-pulse {
            0%,72%,100% { transform: scale(1); }
            80%         { transform: scale(1.13); }
            88%         { transform: scale(1); }
          }
          @keyframes badge-ripple {
            0%,72%  { transform: scale(1); opacity: 0; }
            73%     { opacity: 0.45; }
            100%    { transform: scale(2.1); opacity: 0; }
          }
          @keyframes ring-spark {
            from { stroke-dashoffset: 2639px; }
            to   { stroke-dashoffset: 0px; }
          }
          @keyframes ring2-cw { from { stroke-dashoffset:3330px; } to { stroke-dashoffset:0; } }
          @keyframes ring4-cw { from { stroke-dashoffset:4712px; } to { stroke-dashoffset:0; } }
          @keyframes ring5-cw { from { stroke-dashoffset:5403px; } to { stroke-dashoffset:0; } }
          @keyframes ring-enter {
            0%   { opacity:0; transform:scale(0.65); }
            60%  { opacity:1; transform:scale(1.04); }
            100% { transform:scale(1); }
          }
          @keyframes badge-enter {
            0%   { opacity:0; }
            100% { opacity:1; }
          }
          @keyframes hero-fade-in { from { opacity:0; } to { opacity:1; } }
          @keyframes hero-rise { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
          @keyframes card-float-a { 0%,100%{ transform:translateY(0px); } 50%{ transform:translateY(-6px); } }
          @keyframes card-float-b { 0%,100%{ transform:translateY(-3px); } 50%{ transform:translateY(4px); } }
          @keyframes card-float-c { 0%,100%{ transform:translateY(-5px); } 50%{ transform:translateY(2px); } }
          @keyframes conn-draw { from { stroke-dashoffset: 240; } to { stroke-dashoffset: 0; } }
          @keyframes badge-pop { 0%{opacity:0;transform:scale(0.3);} 70%{transform:scale(1.1);} 100%{opacity:1;transform:scale(1);} }
          @keyframes neuron-tl { 0%{stroke-dashoffset:115;} 70%{stroke-dashoffset:-8;} 100%{stroke-dashoffset:-8;} }
          @keyframes neuron-br { 0%{stroke-dashoffset:115;} 70%{stroke-dashoffset:-8;} 100%{stroke-dashoffset:-8;} }
          @keyframes border-trace {
            0%   { stroke-dashoffset: 200; opacity: 0; }
            6%   { opacity: 1; }
            45%  { stroke-dashoffset: 0;   opacity: 1; }
            58%  { stroke-dashoffset:-200; opacity: 0; }
            100% { stroke-dashoffset:-200; opacity: 0; }
          }
          @keyframes dot-reveal-l { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0% 0 0); } }
          @keyframes dot-reveal-r { from { clip-path: inset(0 0 0 100%); } to { clip-path: inset(0 0 0 0%); } }
          @keyframes dot-travel { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -505; } }
          [style*="card-float-a"],[style*="card-float-b"],[style*="card-float-c"] { will-change: transform; }
          [style*="badge-pulse"] { will-change: transform; }
          [style*="badge-ripple"] { will-change: transform, opacity; }
          [style*="ring-spark"],[style*="ring2-cw"],[style*="ring4-cw"],[style*="ring5-cw"] { will-change: stroke-dashoffset; }
          @keyframes globe-base-in {
            from { transform: scale(0.04); opacity: 0; }
            60%  { opacity: 1; }
            to   { transform: scale(1); opacity: 1; }
          }
          @keyframes globe-dots-in {
            from { transform: scale(0.05); opacity: 0; }
            25%  { opacity: 1; }
            to   { transform: scale(1); opacity: 1; }
          }
          @keyframes line-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
          @keyframes comet-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes node-pop {
            from { transform: scale(0); opacity: 0; }
            65%  { transform: scale(1.18); opacity: 1; }
            to   { transform: scale(1); opacity: 1; }
          }
          @media (max-width: 640px) {
            .hero-badge-label { display: none; }
            .hero-content { padding: 0 1.25rem !important; margin-top: 2rem !important; }
            .hero-cards { margin-top: 2.5rem !important; }
            .hero-card-1 { width: min(320px, calc(100vw - 2.5rem)) !important; }
            .hero-card-2 { width: min(300px, calc(100vw - 3.5rem)) !important; }
            .hero-card-3 { width: min(280px, calc(100vw - 4.5rem)) !important; }
            .hero-ctas { margin-top: 1.6rem !important; gap: 0.5rem !important; }
            .hero-ctas a { font-size: 0.84rem !important; padding: 0.72rem 1.4rem !important; }
            .hero-address { display: flex !important; }
          }
        `}} />

        {/* Rings */}
        <div className="absolute pointer-events-none" style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)", animation: "hero-fade-in 1.8s ease both", zIndex: 4, willChange: "transform" }}>
          <svg width={2200} height={2200} viewBox="0 0 2200 2200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="spark-glow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="ring-glow-6" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="16" />
              </filter>
              <linearGradient id="ring-grad-6" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="rgba(37,99,235,0.0)" />
                <stop offset="25%"  stopColor="rgba(37,99,235,0.75)" />
                <stop offset="55%"  stopColor="rgba(56,189,248,0.85)" />
                <stop offset="80%"  stopColor="rgba(99,102,241,0.9)" />
                <stop offset="100%" stopColor="rgba(147,197,253,0.0)" />
              </linearGradient>
            </defs>

            {/* ── Static rings (tighter: 110px gap, radii 420/530/640/750/860) */}
            <circle cx={1100} cy={1100} r={420} stroke="rgba(0,0,0,0.08)" strokeWidth="1" style={{ transformOrigin:"1100px 1100px", animation:"ring-enter 1.2s cubic-bezier(0.34,1.56,0.64,1) 0.3s both", filter:"drop-shadow(0 0 6px rgba(0,0,0,0.08))" }} />
            <circle cx={1100} cy={1100} r={530} stroke="rgba(37,99,235,0.28)" strokeWidth="1.5" style={{ transformOrigin:"1100px 1100px", animation:"ring-enter 1.2s cubic-bezier(0.34,1.56,0.64,1) 0.5s both", filter:"drop-shadow(0 0 8px rgba(37,99,235,0.18))" }} />
            <circle cx={1100} cy={1100} r={640} stroke="rgba(0,0,0,0.05)" strokeWidth="1" style={{ transformOrigin:"1100px 1100px", animation:"ring-enter 1.2s cubic-bezier(0.34,1.56,0.64,1) 0.7s both", filter:"drop-shadow(0 0 6px rgba(0,0,0,0.06))" }} />
            <circle cx={1100} cy={1100} r={750} stroke="rgba(37,99,235,0.18)" strokeWidth="2" style={{ transformOrigin:"1100px 1100px", animation:"ring-enter 1.2s cubic-bezier(0.34,1.56,0.64,1) 0.9s both", filter:"drop-shadow(0 0 10px rgba(37,99,235,0.14))" }} />
            <circle cx={1100} cy={1100} r={860} stroke="rgba(0,0,0,0.03)" strokeWidth="1" style={{ transformOrigin:"1100px 1100px", animation:"ring-enter 1.2s cubic-bezier(0.34,1.56,0.64,1) 1.1s both", filter:"drop-shadow(0 0 6px rgba(0,0,0,0.05))" }} />
            {/* ── Ring 6 — gradient glow (r=980) */}
            <circle cx={1100} cy={1100} r={980} fill="none" stroke="url(#ring-grad-6)" strokeWidth="14" style={{ transformOrigin:"1100px 1100px", animation:"ring-enter 1.2s cubic-bezier(0.34,1.56,0.64,1) 1.3s both" }} />
            <circle cx={1100} cy={1100} r={980} fill="none" stroke="url(#ring-grad-6)" strokeWidth="1" style={{ transformOrigin:"1100px 1100px", animation:"ring-enter 1.2s cubic-bezier(0.34,1.56,0.64,1) 1.3s both" }} />

            {/* ── Comet sparks — static arcs + rotate() = compositor-only, zero repaint ── */}

            {/* Ring 1 (r=420, 11s) */}
            <g style={{ transformOrigin:"1100px 1100px", animation:"comet-spin 11s linear infinite", willChange:"transform" }}>
              <path d="M 1480.6 922.6 A 420 420 0 0 1 1520 1100" fill="none" stroke="rgba(99,153,230,0.18)" strokeWidth="1.4" strokeLinecap="round"/>
              <path d="M 1505.7 991.3 A 420 420 0 0 1 1520 1100" fill="none" stroke="rgba(99,153,230,0.55)" strokeWidth="2.2" strokeLinecap="round"/>
              <circle cx={1520} cy={1100} r={3} fill="white" style={{ filter:"drop-shadow(0 0 3px #fff) drop-shadow(0 0 7px #60a5fa) drop-shadow(0 0 14px rgba(37,99,235,0.9))" }}/>
            </g>

            {/* Ring 2 (r=530, 14s) */}
            <g style={{ transformOrigin:"1100px 1100px", animation:"comet-spin 14s linear infinite", willChange:"transform" }}>
              <path d="M 1580.3 876.1 A 530 530 0 0 1 1630 1100" fill="none" stroke="rgba(99,153,230,0.18)" strokeWidth="1.3" strokeLinecap="round"/>
              <path d="M 1611.9 962.8 A 530 530 0 0 1 1630 1100" fill="none" stroke="rgba(99,153,230,0.55)" strokeWidth="2"   strokeLinecap="round"/>
              <circle cx={1630} cy={1100} r={3} fill="white" style={{ filter:"drop-shadow(0 0 3px #fff) drop-shadow(0 0 7px #60a5fa) drop-shadow(0 0 14px rgba(37,99,235,0.9))" }}/>
            </g>

            {/* Ring 4 (r=750, 20s) */}
            <g style={{ transformOrigin:"1100px 1100px", animation:"comet-spin 20s linear infinite", willChange:"transform" }}>
              <path d="M 1779.7 783.0 A 750 750 0 0 1 1850 1100" fill="none" stroke="rgba(99,153,230,0.15)" strokeWidth="1.2" strokeLinecap="round"/>
              <path d="M 1824.4 905.9 A 750 750 0 0 1 1850 1100" fill="none" stroke="rgba(99,153,230,0.50)" strokeWidth="1.8" strokeLinecap="round"/>
              <circle cx={1850} cy={1100} r={2.8} fill="white" style={{ filter:"drop-shadow(0 0 3px #fff) drop-shadow(0 0 6px #60a5fa) drop-shadow(0 0 12px rgba(37,99,235,0.8))" }}/>
            </g>

            {/* Ring 5 (r=860, 26s) */}
            <g style={{ transformOrigin:"1100px 1100px", animation:"comet-spin 26s linear infinite", willChange:"transform" }}>
              <path d="M 1879.4 736.6 A 860 860 0 0 1 1960 1100" fill="none" stroke="rgba(99,153,230,0.14)" strokeWidth="1.1" strokeLinecap="round"/>
              <path d="M 1930.7 877.4 A 860 860 0 0 1 1960 1100" fill="none" stroke="rgba(99,153,230,0.48)" strokeWidth="1.7" strokeLinecap="round"/>
              <circle cx={1960} cy={1100} r={2.8} fill="white" style={{ filter:"drop-shadow(0 0 3px #fff) drop-shadow(0 0 6px #60a5fa) drop-shadow(0 0 12px rgba(37,99,235,0.8))" }}/>
            </g>

            {/* ── Badges — static with pulse/ripple + entrance ──────────────── */}
            {/* Ring 1 */}
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 1.3s both" }}>
              <circle cx={680} cy={1100} r={28} fill="none" stroke="rgba(37,99,235,0.35)" strokeWidth="1.2" style={{ transformOrigin:"680px 1100px", animation:"badge-ripple 7s ease-out 0s infinite" }} />
              <g style={{ transformOrigin:"680px 1100px", animation:"badge-pulse 7s ease-in-out 0s infinite" }}>
                <circle cx={680} cy={1100} r={28} fill="white" stroke="rgba(0,0,0,0.10)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.13))" }} />
                <image href="/icons/n8n-icon.webp" x={666} y={1086} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 1.45s both" }}>
              <circle cx={1464} cy={890} r={28} fill="none" stroke="rgba(37,99,235,0.35)" strokeWidth="1.2" style={{ transformOrigin:"1464px 890px", animation:"badge-ripple 7s ease-out 1.1s infinite" }} />
              <g style={{ transformOrigin:"1464px 890px", animation:"badge-pulse 7s ease-in-out 1.1s infinite" }}>
                <circle cx={1464} cy={890} r={28} fill="white" stroke="rgba(0,0,0,0.10)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.13))" }} />
                <image href="/icons/googlesheetslogo.png" x={1450} y={876} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 1.6s both" }}>
              <circle cx={1310} cy={1464} r={28} fill="none" stroke="rgba(37,99,235,0.35)" strokeWidth="1.2" style={{ transformOrigin:"1310px 1464px", animation:"badge-ripple 7s ease-out 2.2s infinite" }} />
              <g style={{ transformOrigin:"1310px 1464px", animation:"badge-pulse 7s ease-in-out 2.2s infinite" }}>
                <circle cx={1310} cy={1464} r={28} fill="white" stroke="rgba(0,0,0,0.10)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.13))" }} />
                <image href="/icons/Zapier-logo.png" x={1296} y={1450} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>

            {/* Ring 2 */}
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 1.75s both" }}>
              <circle cx={641} cy={835} r={28} fill="none" stroke="rgba(37,99,235,0.30)" strokeWidth="1.2" style={{ transformOrigin:"641px 835px", animation:"badge-ripple 7s ease-out 3.3s infinite" }} />
              <g style={{ transformOrigin:"641px 835px", animation:"badge-pulse 7s ease-in-out 3.3s infinite" }}>
                <circle cx={641} cy={835} r={28} fill="white" stroke="rgba(0,0,0,0.08)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.12))" }} />
                <image href="/icons/ChatGPT-Logo.svg.png" x={627} y={821} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 1.9s both" }}>
              <circle cx={620} cy={1324} r={28} fill="none" stroke="rgba(37,99,235,0.30)" strokeWidth="1.2" style={{ transformOrigin:"620px 1324px", animation:"badge-ripple 7s ease-out 4.4s infinite" }} />
              <g style={{ transformOrigin:"620px 1324px", animation:"badge-pulse 7s ease-in-out 4.4s infinite" }}>
                <circle cx={620} cy={1324} r={28} fill="white" stroke="rgba(0,0,0,0.08)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.12))" }} />
                <image href="/icons/Google_Drive_icon_(2020).svg.png" x={606} y={1310} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 2.05s both" }}>
              <circle cx={1580} cy={1324} r={28} fill="none" stroke="rgba(37,99,235,0.30)" strokeWidth="1.2" style={{ transformOrigin:"1580px 1324px", animation:"badge-ripple 7s ease-out 5.5s infinite" }} />
              <g style={{ transformOrigin:"1580px 1324px", animation:"badge-pulse 7s ease-in-out 5.5s infinite" }}>
                <circle cx={1580} cy={1324} r={28} fill="white" stroke="rgba(0,0,0,0.08)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.12))" }} />
                <image href="/icons/claude-logo.png" x={1566} y={1310} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 2.2s both" }}>
              <circle cx={1622} cy={1008} r={28} fill="none" stroke="rgba(37,99,235,0.30)" strokeWidth="1.2" style={{ transformOrigin:"1622px 1008px", animation:"badge-ripple 7s ease-out 0.5s infinite" }} />
              <g style={{ transformOrigin:"1622px 1008px", animation:"badge-pulse 7s ease-in-out 0.5s infinite" }}>
                <circle cx={1622} cy={1008} r={28} fill="white" stroke="rgba(0,0,0,0.08)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.12))" }} />
                <image href="/icons/Telegram_2019_Logo.svg.png" x={1608} y={994} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>

            {/* Ring 3 */}
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 2.35s both" }}>
              <circle cx={1654} cy={780} r={28} fill="none" stroke="rgba(37,99,235,0.25)" strokeWidth="1.2" style={{ transformOrigin:"1654px 780px", animation:"badge-ripple 7s ease-out 1.6s infinite" }} />
              <g style={{ transformOrigin:"1654px 780px", animation:"badge-pulse 7s ease-in-out 1.6s infinite" }}>
                <circle cx={1654} cy={780} r={28} fill="white" stroke="rgba(0,0,0,0.07)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.11))" }} />
                <image href="/icons/Notion-logo.svg.png" x={1640} y={766} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 2.5s both" }}>
              <circle cx={499} cy={881} r={28} fill="none" stroke="rgba(37,99,235,0.25)" strokeWidth="1.2" style={{ transformOrigin:"499px 881px", animation:"badge-ripple 7s ease-out 2.7s infinite" }} />
              <a href="https://wa.me/34696660598" target="_blank" rel="noopener noreferrer" style={{ cursor:"pointer" }}>
                <g style={{ transformOrigin:"499px 881px", animation:"badge-pulse 7s ease-in-out 2.7s infinite" }}>
                  <circle cx={499} cy={881} r={28} fill="white" stroke="rgba(0,0,0,0.07)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.11))" }} />
                  <image href="/icons/WhatsApp_Logo_green.svg.png" x={485} y={867} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
                </g>
              </a>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 2.65s both" }}>
              <circle cx={1730} cy={1211} r={28} fill="none" stroke="rgba(37,99,235,0.25)" strokeWidth="1.2" style={{ transformOrigin:"1730px 1211px", animation:"badge-ripple 7s ease-out 3.8s infinite" }} />
              <g style={{ transformOrigin:"1730px 1211px", animation:"badge-pulse 7s ease-in-out 3.8s infinite" }}>
                <circle cx={1730} cy={1211} r={28} fill="white" stroke="rgba(0,0,0,0.07)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.11))" }} />
                <image href="/icons/shopifylogo.webp" x={1716} y={1197} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 2.8s both" }}>
              <circle cx={470} cy={1211} r={28} fill="none" stroke="rgba(37,99,235,0.25)" strokeWidth="1.2" style={{ transformOrigin:"470px 1211px", animation:"badge-ripple 7s ease-out 4.9s infinite" }} />
              <g style={{ transformOrigin:"470px 1211px", animation:"badge-pulse 7s ease-in-out 4.9s infinite" }}>
                <circle cx={470} cy={1211} r={28} fill="white" stroke="rgba(0,0,0,0.07)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.11))" }} />
                <image href="/icons/clickuplogo.png" x={456} y={1197} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>

            {/* Ring 4 */}
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 2.95s both" }}>
              <circle cx={350} cy={1100} r={28} fill="none" stroke="rgba(37,99,235,0.20)" strokeWidth="1.2" style={{ transformOrigin:"350px 1100px", animation:"badge-ripple 7s ease-out 0.8s infinite" }} />
              <g style={{ transformOrigin:"350px 1100px", animation:"badge-pulse 7s ease-in-out 0.8s infinite" }}>
                <clipPath id="stripe-clip"><circle cx={350} cy={1100} r={27} /></clipPath>
                <circle cx={350} cy={1100} r={28} fill="white" stroke="rgba(0,0,0,0.06)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.10))" }} />
                <image href="/icons/stripelogo.png" x={322} y={1072} width={56} height={56} preserveAspectRatio="xMidYMid meet" clipPath="url(#stripe-clip)" />
              </g>
            </g>
            <g style={{ animation:"badge-enter 0.6s cubic-bezier(0.22,1,0.36,1) 3.1s both" }}>
              <circle cx={1850} cy={1100} r={28} fill="none" stroke="rgba(37,99,235,0.20)" strokeWidth="1.2" style={{ transformOrigin:"1850px 1100px", animation:"badge-ripple 7s ease-out 1.9s infinite" }} />
              <g style={{ transformOrigin:"1850px 1100px", animation:"badge-pulse 7s ease-in-out 1.9s infinite" }}>
                <circle cx={1850} cy={1100} r={28} fill="white" stroke="rgba(0,0,0,0.06)" strokeWidth="1" style={{ filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.10))" }} />
                <image href="/icons/metalogo.jpg" x={1836} y={1086} width={28} height={28} preserveAspectRatio="xMidYMid meet" />
              </g>
            </g>
          </svg>
        </div>


        {/* Glow behind content */}

        {/* Content */}
        <div
          className="relative z-10 flex flex-col items-center text-center hero-content"
          style={{ padding: "0 1.5rem", marginTop: "10px" }}
        >
          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(255,255,255,0.75)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "999px", padding: "0.32rem 1rem 0.32rem 0.38rem", marginBottom: "1.1rem", boxShadow: "0 2px 12px rgba(0,0,0,0.07), 0 1px 0 rgba(255,255,255,0.9) inset", animation: "hero-rise 0.8s cubic-bezier(0.22,1,0.36,1) 0.15s both" }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(180deg, #3b82f6 0%, #2563eb 100%)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 2px 8px rgba(37,99,235,0.4)" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M12 2 C12 2 13.2 8.8 16 12 C13.2 15.2 12 22 12 22 C12 22 10.8 15.2 8 12 C10.8 8.8 12 2 12 2Z" fill="white"/><path d="M2 12 C2 12 8.8 10.8 12 8 C15.2 10.8 22 12 22 12 C22 12 15.2 13.2 12 16 C8.8 13.2 2 12 2 12Z" fill="white"/></svg>
            </div>
            <span style={{ fontSize: "0.79rem", color: "#374151", fontWeight: 500, fontFamily: "var(--font-poppins)", letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>Automatiza tu negocio con IA</span>
          </div>

          {/* Heading */}
          <h1 style={{
            fontWeight: 500,
            letterSpacing: "-0.035em",
            lineHeight: 1.1,
            color: "#0f0f0f",
            margin: 0,
            fontSize: "clamp(1.75rem, 3.4vw, 3.2rem)",
            maxWidth: "780px",
            fontFamily: "var(--font-poppins)",
            animation: "hero-rise 0.9s cubic-bezier(0.22,1,0.36,1) 0.35s both",
          }}>
            Si se repite,<br />
            <em style={{ fontFamily: "Times New Roman, Georgia, serif", fontStyle: "italic", fontWeight: 400, color: "#2563eb" }}>
              se automatiza.
            </em>
          </h1>

          {/* Subtitle */}
          <p style={{
            marginTop: "1.6rem",
            fontSize: "1rem",
            color: "#888",
            lineHeight: 1.7,
            maxWidth: "460px",
            fontWeight: 400,
            letterSpacing: "-0.01em",
            fontFamily: "var(--font-poppins)",
            animation: "hero-rise 0.9s cubic-bezier(0.22,1,0.36,1) 0.55s both",
          }}>
            Diseñamos e implementamos automatizaciones para que tu empresa trabaje sola.
          </p>

          {/* CTAs */}
          <div className="hero-ctas" style={{ display: "flex", gap: "0.65rem", marginTop: "1.6rem", flexWrap: "wrap", justifyContent: "center", animation: "hero-rise 0.9s cubic-bezier(0.22,1,0.36,1) 0.75s both" }}>
            <a
              href="https://wa.me/34696660598"
              target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", background: "rgba(255,255,255,0.92)", color: "#0f0f0f", fontWeight: 600, fontSize: "0.88rem", padding: "0.82rem 1.5rem", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.6)", textDecoration: "none", letterSpacing: "-0.01em", fontFamily: "var(--font-poppins)", boxShadow: "0 2px 12px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)", backdropFilter: "blur(12px)", transition: "transform 0.15s, box-shadow 0.15s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.9)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)"; }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span style={{ position:"relative", display:"inline-flex", alignItems:"center", justifyContent:"center", width:8, height:8, marginRight:2 }}>
                <span style={{ position:"absolute", width:14, height:14, borderRadius:"50%", background:"rgba(34,197,94,0.25)", animation:"ping 1.5s cubic-bezier(0,0,0.2,1) infinite" }} />
                <span style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", display:"inline-block" }} />
              </span>
              +34 696 66 05 98
            </a>
            <a
              href="tel:+34910054012"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(255,255,255,0.92)", color: "#0f0f0f", fontWeight: 600, fontSize: "0.88rem", padding: "0.82rem 1.5rem", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.6)", textDecoration: "none", letterSpacing: "-0.01em", fontFamily: "var(--font-poppins)", boxShadow: "0 2px 12px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)", backdropFilter: "blur(12px)", transition: "transform 0.15s, box-shadow 0.15s", whiteSpace:"nowrap" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.9)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)"; }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              +34 910 05 40 12
            </a>
          </div>
          {/* Address button */}
          <div className="hero-address" style={{ marginTop:"1rem", display:"flex", justifyContent:"center", animation:"hero-rise 0.9s cubic-bezier(0.22,1,0.36,1) 0.75s both" }}>
            <a href="#ubicacion" onClick={e => { e.preventDefault(); document.getElementById("ubicacion")?.scrollIntoView({ behavior:"smooth" }); }}
              style={{ display:"inline-flex", alignItems:"center", gap:"0.55rem", fontSize:"0.84rem", color:"#0f0f0f", textDecoration:"none", fontFamily:"var(--font-poppins)", cursor:"pointer", background:"#fff", padding:"0.82rem 1.2rem", borderRadius:999, border:"1px solid rgba(0,0,0,0.1)", boxShadow:"0 2px 12px rgba(0,0,0,0.12)", transition:"box-shadow 0.15s", whiteSpace:"nowrap" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow="0 4px 18px rgba(0,0,0,0.16)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow="0 2px 12px rgba(0,0,0,0.12)"; }}>
              {/* Maps circle + pin */}
              <div style={{ width:28, height:28, borderRadius:"50%", background:"#e8f0e8", border:"1.5px solid #c8d8c8", flexShrink:0, position:"relative", display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
                {/* Simplified map lines */}
                <svg width="28" height="28" viewBox="0 0 28 28" style={{ position:"absolute", inset:0 }}>
                  <rect width="28" height="28" fill="#eaf1ea"/>
                  <line x1="0" y1="14" x2="28" y2="14" stroke="#c5d8c5" strokeWidth="2.5"/>
                  <line x1="14" y1="0" x2="14" y2="28" stroke="#c5d8c5" strokeWidth="1.5"/>
                  <rect x="4" y="6" width="8" height="5" rx="1" fill="#d4e5d4"/>
                  <rect x="16" y="17" width="7" height="5" rx="1" fill="#d4e5d4"/>
                  <rect x="17" y="7" width="6" height="4" rx="1" fill="#d4e5d4"/>
                </svg>
                {/* Pin */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ position:"relative", zIndex:1, marginBottom:2 }}>
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#EA4335"/>
                  <circle cx="12" cy="9" r="2.5" fill="#fff"/>
                </svg>
              </div>
              <span style={{ letterSpacing:"-0.01em", fontWeight:500 }}>Calle Blasco de Garay 63, Local 2 · Madrid</span>
            </a>
          </div>

          {/* Floating activity cards */}
          <div className="hero-cards" style={{ marginTop: "3.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0", animation: "hero-rise 1s cubic-bezier(0.22,1,0.36,1) 1s both" }}>

            {/* Card 1 */}
            <div className="hero-card-1" style={{ background: "rgba(255,255,255,0.92)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "14px", padding: "0.75rem 1rem", width: "320px", boxShadow: "0 8px 32px rgba(0,0,0,0.09), 0 1px 0 rgba(255,255,255,0.9) inset", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", gap: "0.75rem", zIndex: 3, position: "relative", animation: "card-float-a 4s ease-in-out infinite", willChange: "transform" }}>
              <div style={{ width: 36, height: 36, borderRadius: "12px", background: "#fff", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <img src="/icons/n8n-icon.webp" alt="n8n" width={22} height={22} style={{ objectFit: "contain" }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#0f0f0f", fontFamily: "var(--font-poppins)", letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  Flujo ejecutado <span style={{ fontWeight: 400, color: "#6b7280" }}>· 847 leads procesados</span>
                </div>
                <div style={{ fontSize: "0.7rem", color: "#9ca3af", marginTop: "0.15rem", fontFamily: "var(--font-poppins)" }}>hace 30s · HubSpot → Notion</div>
              </div>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 0 2px rgba(34,197,94,0.2)", flexShrink: 0 }} />
            </div>

            {/* Card 2 */}
            <div className="hero-card-2" style={{ background: "rgba(255,255,255,0.88)", border: "1px solid rgba(0,0,0,0.065)", borderRadius: "14px", padding: "0.75rem 1rem", width: "300px", boxShadow: "0 6px 24px rgba(0,0,0,0.07), 0 1px 0 rgba(255,255,255,0.9) inset", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", gap: "0.75rem", zIndex: 2, position: "relative", marginTop: "-8px", animation: "card-float-b 5s ease-in-out 0.6s infinite", willChange: "transform" }}>
              <div style={{ width: 36, height: 36, borderRadius: "12px", background: "#fff", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <img src="/icons/ChatGPT-Logo.svg.png" alt="ChatGPT" width={22} height={22} style={{ objectFit: "contain" }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#0f0f0f", fontFamily: "var(--font-poppins)", letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  GPT-4 <span style={{ fontWeight: 400, color: "#6b7280" }}>· Correo generado y enviado</span>
                </div>
                <div style={{ fontSize: "0.7rem", color: "#9ca3af", marginTop: "0.15rem", fontFamily: "var(--font-poppins)" }}>hace 2 min · cliente@empresa.com</div>
              </div>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 0 2px rgba(34,197,94,0.2)", flexShrink: 0 }} />
            </div>

            {/* Card 3 */}
            <div className="hero-card-3" style={{ background: "rgba(255,255,255,0.82)", border: "1px solid rgba(0,0,0,0.055)", borderRadius: "14px", padding: "0.75rem 1rem", width: "280px", boxShadow: "0 4px 16px rgba(0,0,0,0.05), 0 1px 0 rgba(255,255,255,0.9) inset", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", gap: "0.75rem", zIndex: 1, position: "relative", marginTop: "-8px", animation: "card-float-c 4.5s ease-in-out 1.2s infinite", willChange: "transform" }}>
              <div style={{ width: 36, height: 36, borderRadius: "12px", background: "#fff", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <img src="/icons/Google_Drive_icon_(2020).svg.png" alt="Google Drive" width={20} height={20} style={{ objectFit: "contain" }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#0f0f0f", fontFamily: "var(--font-poppins)", letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  Sync <span style={{ fontWeight: 400, color: "#6b7280" }}>· 4.201 filas actualizadas</span>
                </div>
                <div style={{ fontSize: "0.7rem", color: "#9ca3af", marginTop: "0.15rem", fontFamily: "var(--font-poppins)" }}>hace 5 min · Sheets → Airtable</div>
              </div>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#f59e0b", boxShadow: "0 0 0 2px rgba(245,158,11,0.2)", flexShrink: 0 }} />
            </div>

          </div>
        </div>
        {/* Fade bottom → second section */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: "240px", background: "linear-gradient(to bottom, transparent 0%, transparent 30%, rgba(255,255,255,0.9) 70%, white 100%)", borderRadius: "50% 50% 0 0 / 36px 36px 0 0", zIndex: 20 }} />
      </section>

      <ScrollReveal delay={0.05}><ExploraSection /></ScrollReveal>

      <ConfianzaSection />

      <ScrollReveal delay={0.05}><ResenasSection /></ScrollReveal>

      <ScrollReveal delay={0.05}><FaqSection /></ScrollReveal>

      <ScrollReveal delay={0.05}><ReservaSection /></ScrollReveal>

      {/* ── FOOTER ── */}
      <footer style={{ position:"relative", overflow:"hidden", contentVisibility:"auto", containIntrinsicSize:"0 420px" }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom, #f5f7fb 0, #0a0c14 220px, #0a0c14 100%)", zIndex:0 }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 50% at 50% 0%, rgba(37,99,235,0.14) 0%, transparent 65%)", zIndex:0 }} />

        <ScrollReveal delay={0.05}><div style={{ maxWidth:1100, margin:"0 auto", padding:"9rem 2rem 2.5rem", position:"relative", zIndex:1 }}>

          {/* CTA hero */}
          <div className="footer-cta-row" style={{ marginBottom:"4rem", display:"flex", alignItems:"center", justifyContent:"space-between", gap:"3rem", flexWrap:"wrap" }}>
            <div style={{ flex:"1 1 520px" }}>
              <h2 style={{ fontWeight:700, fontSize:"clamp(2.2rem,4.5vw,3.8rem)", color:"#fff", letterSpacing:"-0.04em", lineHeight:1.08, margin:"0 0 2rem", maxWidth:620 }}>
                ¿Listo para automatizar<br/>
                <em style={{ fontFamily:"Times New Roman, Georgia, serif", fontStyle:"italic", fontWeight:400, color:"rgba(196,210,255,0.9)" }}>tu negocio con IA?</em>
              </h2>
              <a
                href="https://cal.com/n8n-automatizaciones/30min"
                style={{ display:"inline-flex", alignItems:"center", gap:"0.5rem", background:"#fff", color:"#1e1b4b", fontWeight:700, fontSize:"0.88rem", padding:"0.75rem 1.6rem", borderRadius:999, textDecoration:"none", letterSpacing:"-0.01em", transition:"background 0.15s, color 0.15s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background="rgba(255,255,255,0.88)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background="#fff"; }}
              >
                Agendar llamada
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </div>

            {/* Social icons — right side of CTA */}
            <div style={{ display:"flex", flexDirection:"column", gap:"1.2rem", alignItems:"flex-start" }}>
              <div style={{ fontSize:"0.67rem", fontWeight:600, color:"rgba(196,210,255,0.5)", letterSpacing:"0.14em", textTransform:"uppercase" as const, fontFamily:"var(--font-poppins)" }}>Síguenos</div>
              <div style={{ display:"flex", gap:"0.65rem", flexWrap:"wrap" }}>
                {([
                  { label:"Facebook",  href:"https://www.facebook.com/profile.php?id=61595181420430&sk=reels_tab", color:"#1877F2",
                    icon:<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
                  { label:"Instagram", href:"https://www.instagram.com/n8nlabs/reels/",                     color:"#E1306C",
                    icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg> },
                  { label:"TikTok",    href:"https://www.tiktok.com/@n8nlabs",                             color:"#69C9D0",
                    icon:<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/></svg> },
                  { label:"LinkedIn",  href:"https://www.linkedin.com/company/n8nlabs/home/",               color:"#0A66C2",
                    icon:<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg> },
                  { label:"YouTube",   href:"https://www.youtube.com/channel/UChkh-NWbhS4ngrOhCSspGMQ",     color:"#FF0000",
                    icon:<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg> },
                ] as const).map(({ label, href, color, icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label}
                    style={{ width:38, height:38, borderRadius:10, border:"1px solid rgba(255,255,255,0.1)", background:"rgba(255,255,255,0.05)", display:"flex", alignItems:"center", justifyContent:"center", color, textDecoration:"none", transition:"background 0.15s, transform 0.15s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background="rgba(255,255,255,0.12)"; (e.currentTarget as HTMLElement).style.transform="translateY(-2px)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background="rgba(255,255,255,0.05)"; (e.currentTarget as HTMLElement).style.transform="translateY(0)"; }}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Proceso — 4 pasos */}
          <div className="footer-pasos" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1.6rem", paddingTop:"2.2rem", paddingBottom:"0.5rem", borderTop:"1px solid rgba(255,255,255,0.12)" }}>
            {[
              { t:"Asesoría gratuita", d:"30 minutos para ver qué te quita más tiempo." },
              { t:"Demo y presupuesto", d:"La automatización funcionando con tu caso y un precio cerrado." },
              { t:"Integración", d:"Lo conectamos con tus herramientas y lo probamos contigo." },
              { t:"Seguimiento", d:"Monitorizamos y ajustamos para que siga funcionando." },
            ].map(({ t, d }) => (
              <div key={t}>
                <div style={{ fontSize:"0.92rem", fontWeight:600, color:"#fff", fontFamily:"var(--font-poppins)", marginBottom:"0.4rem" }}>{t}</div>
                <p style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.5)", lineHeight:1.6, margin:0, fontFamily:"var(--font-poppins)" }}>{d}</p>
              </div>
            ))}
          </div>

          {/* Links row */}
          <div className="footer-links-grid" style={{ display:"grid", gridTemplateColumns:"1.8fr 1fr 1fr 1.4fr 1.3fr", gap:"2rem", paddingTop:"2.5rem", borderTop:"1px solid rgba(255,255,255,0.12)", marginBottom:"2.5rem" }}>


            {/* Brand */}
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", marginBottom:"0.9rem" }}>
                <div style={{ width:32, height:32, borderRadius:"50%", background:"rgba(255,255,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <svg width="17" height="17" viewBox="0 0 34 34" fill="none">
                    <polygon points="17,2 30,9.5 30,24.5 17,32 4,24.5 4,9.5" stroke="rgba(196,210,255,0.9)" strokeWidth="1.8" fill="rgba(255,255,255,0.07)"/>
                    <circle cx="17" cy="17" r="2.4" fill="rgba(196,210,255,0.9)"/>
                    <line x1="17" y1="8" x2="17" y2="14.4" stroke="rgba(196,210,255,0.7)" strokeWidth="1.1"/>
                    <line x1="17" y1="19.6" x2="17" y2="26" stroke="rgba(196,210,255,0.7)" strokeWidth="1.1"/>
                    <line x1="9" y1="12.8" x2="14.6" y2="15.6" stroke="rgba(196,210,255,0.7)" strokeWidth="1.1"/>
                    <line x1="19.4" y1="18.4" x2="25" y2="21.2" stroke="rgba(196,210,255,0.7)" strokeWidth="1.1"/>
                    <line x1="9" y1="21.2" x2="14.6" y2="18.4" stroke="rgba(196,210,255,0.7)" strokeWidth="1.1"/>
                    <line x1="19.4" y1="15.6" x2="25" y2="12.8" stroke="rgba(196,210,255,0.7)" strokeWidth="1.1"/>
                  </svg>
                </div>
                <span style={{ fontWeight:700, fontSize:"0.95rem", color:"#fff", letterSpacing:"-0.02em", fontFamily:"var(--font-poppins)" }}>N8n Labs</span>
              </div>
              <p style={{ fontSize:"0.8rem", color:"rgba(255,255,255,0.45)", lineHeight:1.7, maxWidth:220, margin:0, fontFamily:"var(--font-poppins)" }}>
                Automatizamos procesos con n8n e IA: menos tareas manuales, más tiempo para tu negocio.
              </p>
            </div>

            {/* Servicios */}
            <div>
              <div style={{ fontSize:"0.67rem", fontWeight:600, color:"rgba(196,210,255,0.6)", letterSpacing:"0.14em", textTransform:"uppercase" as const, marginBottom:"1rem", fontFamily:"var(--font-poppins)" }}>Servicios</div>
              {[["Integraciones API","#servicios"],["Automatización CRM","#servicios"],["Dashboards","#servicios"],["Flujos con IA","#servicios"]].map(([item,href]) => (
                <a key={item} href={href} style={{ display:"block", fontSize:"0.81rem", color:"rgba(255,255,255,0.5)", textDecoration:"none", marginBottom:"0.55rem", fontFamily:"var(--font-poppins)", transition:"color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.color="#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color="rgba(255,255,255,0.5)")}>{item}</a>
              ))}
            </div>

            {/* Empresa */}
            <div>
              <div style={{ fontSize:"0.67rem", fontWeight:600, color:"rgba(196,210,255,0.6)", letterSpacing:"0.14em", textTransform:"uppercase" as const, marginBottom:"1rem", fontFamily:"var(--font-poppins)" }}>Empresa</div>
              {[["Opiniones","#resenas"],["Dónde estamos","#ubicacion"],["Agendar llamada","#agendar"],["Diagnóstico gratuito","/diagnostico"]].map(([item,href]) => (
                <a key={item} href={href} style={{ display:"block", fontSize:"0.81rem", color:"rgba(255,255,255,0.5)", textDecoration:"none", marginBottom:"0.55rem", fontFamily:"var(--font-poppins)", transition:"color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.color="#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color="rgba(255,255,255,0.5)")}>{item}</a>
              ))}
            </div>

            {/* Contacto */}
            <div>
              <div style={{ fontSize:"0.67rem", fontWeight:600, color:"rgba(196,210,255,0.6)", letterSpacing:"0.14em", textTransform:"uppercase" as const, marginBottom:"1rem", fontFamily:"var(--font-poppins)" }}>Contacto</div>
              <a href="mailto:soporte@automatizacionesn8n.com" style={{ display:"block", fontSize:"0.81rem", color:"rgba(255,255,255,0.5)", textDecoration:"none", marginBottom:"0.55rem", fontFamily:"var(--font-poppins)", transition:"color 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.color="#fff")}
                onMouseLeave={e => (e.currentTarget.style.color="rgba(255,255,255,0.5)")}>soporte@automatizacionesn8n.com</a>
              <a href="tel:+34910054012" style={{ display:"block", fontSize:"0.81rem", color:"rgba(255,255,255,0.5)", textDecoration:"none", marginBottom:"0.55rem", fontFamily:"var(--font-poppins)", transition:"color 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.color="#fff")}
                onMouseLeave={e => (e.currentTarget.style.color="rgba(255,255,255,0.5)")}>+34 910 05 40 12</a>
              <div style={{ fontSize:"0.78rem", color:"rgba(255,255,255,0.35)", lineHeight:1.6, marginBottom:"0.3rem", fontFamily:"var(--font-poppins)" }}>
                Calle Blasco de Garay 63, Local 2<br/>Chamberí · 28015 Madrid
              </div>
              <div style={{ display:"flex", gap:"0.5rem", marginTop:"1rem", flexWrap:"wrap" }}>
                {[
                  { label:"Facebook", href:"https://www.facebook.com/profile.php?id=61595181420430&sk=reels_tab", icon:<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg> },
                  { label:"Instagram", href:"https://www.instagram.com/n8nlabs/reels/", icon:<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/></svg> },
                  { label:"TikTok", href:"https://www.tiktok.com/@n8nlabs", icon:<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/></svg> },
                  { label:"LinkedIn", href:"https://www.linkedin.com/company/n8nlabs/home/", icon:<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/></svg> },
                  { label:"YouTube", href:"https://www.youtube.com/channel/UChkh-NWbhS4ngrOhCSspGMQ", icon:<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg> },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                    style={{ width:30, height:30, borderRadius:"50%", border:"1px solid rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.45)", textDecoration:"none", transition:"border-color 0.15s, color 0.15s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,0.6)"; (e.currentTarget as HTMLElement).style.color="#fff"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,0.15)"; (e.currentTarget as HTMLElement).style.color="rgba(255,255,255,0.45)"; }}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Legal */}
            <div>
              <div style={{ fontSize:"0.67rem", fontWeight:600, color:"rgba(196,210,255,0.6)", letterSpacing:"0.14em", textTransform:"uppercase" as const, marginBottom:"1rem", fontFamily:"var(--font-poppins)" }}>Legal</div>
              {[
                { label:"Política de privacidad", href:"/politica-de-privacidad" },
                { label:"Términos y condiciones", href:"/terminos" },
                { label:"Eliminación de datos",   href:"/eliminacion-de-datos" },
              ].map(({ label, href }) => (
                <a key={href} href={href} style={{ display:"block", fontSize:"0.81rem", color:"rgba(255,255,255,0.5)", textDecoration:"none", marginBottom:"0.55rem", fontFamily:"var(--font-poppins)", transition:"color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.color="#fff")}
                  onMouseLeave={e => (e.currentTarget.style.color="rgba(255,255,255,0.5)")}>{label}</a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div style={{ textAlign:"center" }}>
            <span style={{ fontSize:"0.75rem", color:"rgba(255,255,255,0.3)", fontFamily:"var(--font-poppins)" }}>© 2026 N8n Labs · Affirma Technology Group S.L. · NIF B72990443. Todos los derechos reservados.</span>
          </div>

        </div></ScrollReveal>
      </footer>

      {/* Cal FAB */}
      <a
        href="https://cal.com/n8n-automatizaciones/30min"
        aria-label="Agendar llamada"
        style={{
          position:"fixed", bottom:96, right:28, zIndex:200,
          width:56, height:56, borderRadius:"50%",
          background:"linear-gradient(145deg, #60a5fa 0%, #2563eb 60%, #1d4ed8 100%)",
          display:"flex", alignItems:"center", justifyContent:"center",
          boxShadow:"0 4px 24px rgba(37,99,235,0.55), 0 0 0 1px rgba(255,255,255,0.25) inset, 0 1px 0 rgba(255,255,255,0.4) inset",
          textDecoration:"none",
          transition:"transform 0.2s, box-shadow 0.2s",
          willChange:"transform",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform="scale(1.1)"; (e.currentTarget as HTMLElement).style.boxShadow="0 6px 28px rgba(37,99,235,0.6), 0 2px 10px rgba(0,0,0,0.18)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform="scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow="0 4px 20px rgba(37,99,235,0.45), 0 2px 8px rgba(0,0,0,0.15)"; }}
      >
        <Sparkles size={22} color="white" strokeWidth={2} />
      </a>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/34696660598"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        style={{
          position:"fixed", bottom:28, right:28, zIndex:200,
          width:56, height:56, borderRadius:"50%",
          background:"#25d366",
          display:"flex", alignItems:"center", justifyContent:"center",
          boxShadow:"0 4px 20px rgba(37,211,102,0.45), 0 2px 8px rgba(0,0,0,0.15)",
          textDecoration:"none",
          transition:"transform 0.2s, box-shadow 0.2s",
          willChange:"transform",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform="scale(1.1)"; (e.currentTarget as HTMLElement).style.boxShadow="0 6px 28px rgba(37,211,102,0.6), 0 2px 10px rgba(0,0,0,0.18)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform="scale(1)"; (e.currentTarget as HTMLElement).style.boxShadow="0 4px 20px rgba(37,211,102,0.45), 0 2px 8px rgba(0,0,0,0.15)"; }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </main>
  );
}
