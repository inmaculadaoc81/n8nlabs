"use client";

import { useMemo, useState } from "react";
import { AUTOMATIZACIONES, CAL, ENTREGA, GRUPOS, PREACTIVADAS } from "@/lib/precios";
import { simboloMoneda } from "@/lib/paises";

const AZUL = "#2563eb";
const TINTA = "#0f172a";
const GRIS = "#64748b";
const LINEA = "#e2e8f0";
const font = "var(--font-poppins)";

const CSS = `
.pp-pill{transition:border-color .18s,background .18s,box-shadow .18s,transform .18s}
.pp-pill:hover{border-color:#94a3b8;transform:translateY(-1px)}
.pp-pill:active{transform:scale(.99)}
.pp-sw{transition:background .2s}
.pp-sw i{transition:transform .2s}
.pp-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:1.6rem;align-items:start}
.pp-card{position:sticky;top:116px}
@media (max-width:860px){.pp-grid{grid-template-columns:1fr}.pp-card{position:static}}
@media (prefers-reduced-motion:reduce){.pp-pill,.pp-sw,.pp-sw i{transition:none!important}}
`;

const eur = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const GARANTIAS: [string, string][] = [
  ["10 días de prueba", "La automatización funciona en tu negocio antes de la implantación completa."],
  ["Lista en " + ENTREGA, "Desde que empezamos hasta que la tienes funcionando."],
  ["1 mes de mantenimiento gratis", "Después de implantarla, para ajustar lo que haga falta."],
  ["1 año de garantía", "Si hay un error, lo corregimos sin coste."],
];

export default function Propuesta({ nombre, correo, whatsapp, pais, automatizar }: { nombre: string; correo: string; whatsapp: string; pais: string; automatizar: string }) {
  const [activas, setActivas] = useState<string[]>(PREACTIVADAS[automatizar] ?? []);
  // Orden fijo desde el principio: primero lo que corresponde a lo que pidió («Recomendado para ti») y luego el resto, empezando por su grupo.
  // No se reordena al activar o desactivar para que la lista no «salte».
  const [recomendadas] = useState<string[]>(PREACTIVADAS[automatizar] ?? []);
  const gruposOrden = useMemo(() => {
    const idGrupo = AUTOMATIZACIONES.find((a) => a.id === recomendadas[0])?.grupo;
    return idGrupo ? [idGrupo, ...GRUPOS.filter((g) => g !== idGrupo)] : [...GRUPOS];
  }, [recomendadas]);
  const moneda = simboloMoneda(pais);
  const elegidas = useMemo(() => AUTOMATIZACIONES.filter((a) => activas.includes(a.id)), [activas]);
  const total = elegidas.reduce((s, a) => s + a.precio, 0);
  const mant = elegidas.reduce((s, a) => s + a.mant, 0);
  const primero = nombre.trim().split(/\s+/)[0];

  function alternar(id: string) {
    setActivas((x) => (x.includes(id) ? x.filter((i) => i !== id) : [...x, id]));
  }

  const enlace = useMemo(() => {
    const q = new URLSearchParams({ name: nombre.trim(), email: correo.trim() });
    const lista = elegidas.map((a) => `- ${a.nombre} (${eur(a.precio)} ${moneda})`).join("\n");
    q.set("notes", `Quiero empezar la prueba de 10 días.\nWhatsApp: ${whatsapp}\n${elegidas.length ? `Automatizaciones elegidas:\n${lista}\nTotal implantación: ${eur(total)} ${moneda} (sin IVA)` : "Aún no he elegido automatizaciones; quiero que me orienten."}`);
    return `${CAL}?${q.toString()}`;
  }, [nombre, correo, whatsapp, elegidas, total, moneda]);

  return (
    <div className="nl-ade" style={{ maxWidth: 1060, margin: "0 auto" }}>
      <style>{CSS}</style>
      <h1 style={{ fontSize: "clamp(1.6rem,4vw,2.2rem)", fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.15, margin: "0 0 0.5rem", color: TINTA }}>
        {primero ? `${primero}, e` : "E"}ste es tu presupuesto
      </h1>
      <p style={{ color: GRIS, fontFamily: font, fontSize: "0.95rem", lineHeight: 1.7, margin: "0 0 1.8rem", maxWidth: 640 }}>
        Activa lo que necesitas y el precio se ajusta al momento. Es un pago único por la implantación, sin IVA. Te hemos marcado lo que pediste; quita o añade lo que quieras.
      </p>

      <div className="pp-grid">
        <div>
          {[{ titulo: "Recomendado para ti", lista: recomendadas.map((id) => AUTOMATIZACIONES.find((a) => a.id === id)!).filter(Boolean) },
            ...gruposOrden.map((g) => ({ titulo: recomendadas.length ? `Más: ${g}` : g, lista: AUTOMATIZACIONES.filter((a) => a.grupo === g && !recomendadas.includes(a.id)) }))]
            .filter((sec) => sec.lista.length > 0)
            .map((sec) => (
            <section key={sec.titulo} style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: font, fontSize: "0.72rem", letterSpacing: "0.1em", textTransform: "uppercase", color: sec.titulo === "Recomendado para ti" ? AZUL : "#94a3b8", fontWeight: 600, margin: "0 0 0.7rem" }}>{sec.titulo}</h2>
              <div style={{ display: "grid", gap: 8 }}>
                {sec.lista.map((a) => {
                  const on = activas.includes(a.id);
                  return (
                    <button key={a.id} type="button" role="switch" aria-checked={on} onClick={() => alternar(a.id)} className="pp-pill"
                      style={{ textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "0.8rem 1rem", borderRadius: 16, border: `1.5px solid ${on ? AZUL : LINEA}`, background: on ? "#eff6ff" : "#fff", boxShadow: on ? "0 0 0 4px rgba(37,99,235,.07)" : "none", fontFamily: font, color: TINTA }}>
                      <span className="pp-sw" style={{ width: 40, height: 23, borderRadius: 99, background: on ? AZUL : "#cbd5e1", flexShrink: 0, position: "relative", display: "block" }} aria-hidden>
                        <i style={{ position: "absolute", top: 3, left: 3, width: 17, height: 17, borderRadius: "50%", background: "#fff", transform: on ? "translateX(17px)" : "none", boxShadow: "0 1px 3px rgba(0,0,0,.25)" }} />
                      </span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: "block", fontSize: "0.93rem", fontWeight: 500 }}>{a.nombre}</span>
                        <span style={{ display: "block", fontSize: "0.78rem", color: GRIS, marginTop: 2, lineHeight: 1.45 }}>{a.que}</span>
                      </span>
                      <span style={{ fontSize: "0.92rem", fontWeight: 600, whiteSpace: "nowrap", color: on ? AZUL : "#475569" }}>{eur(a.precio)} {moneda}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
          <p style={{ color: "#94a3b8", fontFamily: font, fontSize: "0.76rem", lineHeight: 1.6 }}>
            ¿Necesitas algo que no aparece aquí? Resérvanos una llamada y te lo presupuestamos. El consumo de terceros (mensajes de WhatsApp, minutos de llamada o uso de IA) se factura aparte, a precio de coste.
          </p>
        </div>

        <aside className="pp-card">
          <div style={{ borderRadius: 24, padding: "1.5rem", background: "linear-gradient(145deg,#dbeafe 0%,#93c5fd 100%)", color: TINTA, fontFamily: font, boxShadow: "0 24px 50px -28px rgba(37,99,235,.55)" }}>
            <div style={{ fontSize: "0.7rem", letterSpacing: "0.14em", fontWeight: 600, color: "#1d4ed8" }}>TU AUTOMATIZACIÓN</div>
            <div style={{ fontSize: "clamp(2.2rem,5vw,2.9rem)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.1, margin: "0.35rem 0 0.1rem" }}>{eur(total)} {moneda}</div>
            <div style={{ fontSize: "0.8rem", color: "#1e3a8a" }}>pago único · sin IVA · {elegidas.length} {elegidas.length === 1 ? "automatización" : "automatizaciones"}</div>
            {mant > 0 && (
              <div style={{ marginTop: "0.9rem", background: "rgba(255,255,255,.6)", borderRadius: 14, padding: "0.65rem 0.9rem", fontSize: "0.82rem", lineHeight: 1.5 }}>
                <b>Primer mes de mantenimiento gratis.</b> Después, {eur(mant)} {moneda}/mes si quieres que lo vigilemos y lo ajustemos (opcional).
              </div>
            )}
          </div>

          <div style={{ marginTop: "1rem", border: `1px solid ${LINEA}`, borderRadius: 20, padding: "1.1rem 1.2rem", background: "#fff", fontFamily: font }}>
            <div style={{ display: "grid", gap: 11 }}>
              {GARANTIAS.map(([t, d]) => (
                <div key={t} style={{ display: "flex", gap: 10 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={AZUL} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden><polyline points="20 6 9 17 4 12" /></svg>
                  <div><div style={{ fontSize: "0.88rem", fontWeight: 600 }}>{t}</div><div style={{ fontSize: "0.78rem", color: GRIS, lineHeight: 1.5 }}>{d}</div></div>
                </div>
              ))}
            </div>
            <a href={enlace} target="_blank" rel="noreferrer" style={{ display: "block", textAlign: "center", marginTop: "1.1rem", background: AZUL, color: "#fff", borderRadius: 999, padding: "0.9rem 1.4rem", fontSize: "0.93rem", fontWeight: 600, textDecoration: "none" }}>
              Empezar mi prueba de 10 días
            </a>
            <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "0.74rem", margin: "0.6rem 0 0" }}>Reservas una llamada de 30 min y llevamos tu selección ya preparada.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
