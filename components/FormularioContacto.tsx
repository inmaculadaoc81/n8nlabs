"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import "./formulario-contacto.css";

export default function FormularioContacto() {
  const [estado, setEstado] = useState<"listo" | "enviando" | "enviado">("listo");
  const [error, setError] = useState("");
  const [ts, setTs] = useState(0);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setEstado("enviando");
    setError("");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: f.get("nombre"),
          email: f.get("email"),
          mensaje: "[Quiere AGENDAR UNA CITA con DEMO para su negocio]\nNegocio: " + String(f.get("negocio") || "—") + "\nQuiere automatizar: " + String(f.get("mensaje") || ""),
          website: f.get("website"),
          privacidad: f.get("privacidad") === "on",
          novedades: f.get("novedades") === "on",
          ts,
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw new Error(j.error || "No se pudo enviar. Inténtalo de nuevo.");
      setEstado("enviado");
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo enviar. Inténtalo de nuevo.");
      setEstado("listo");
    }
  }

  if (estado === "enviado") {
    return (
      <div className="fc fc-hecho" role="status">
        <strong>¡Cita solicitada!</strong>
        <span>Te respondemos por correo lo antes posible para dejarlo cerrado.</span>
      </div>
    );
  }

  return (
    // La hora de la primera interacción sirve para descartar envíos automáticos.
    <form className="fc" onSubmit={enviar} onFocus={() => setTs((t) => t || Date.now())}>
      <p className="fc-titulo">Agenda una cita y te enseñamos una demo para tu negocio</p>
      <p className="fc-sub">En 30 minutos vemos tu caso y te mostramos la automatización con los datos de tu negocio. Sin compromiso.</p>
      <div className="fc-fila">
        <input name="nombre" placeholder="Tu nombre" aria-label="Tu nombre" autoComplete="name" maxLength={160} required />
        <input name="email" type="email" placeholder="Tu correo" aria-label="Tu correo" autoComplete="email" maxLength={180} required />
      </div>
      <input name="negocio" placeholder="Tu tipo de negocio (clínica, tienda, taller…)" aria-label="Tu tipo de negocio" maxLength={120} required style={{ marginBottom: ".6rem" }} />
      <textarea name="mensaje" placeholder="¿Qué te gustaría automatizar? (opcional: día y hora que prefieres)" aria-label="Mensaje" rows={2} maxLength={4000} required />
      <input className="fc-trampa" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="fc-abajo">
        <div className="fc-casillas">
          <label>
            <input type="checkbox" name="privacidad" required />
            <span>Acepto la <Link href="/politica-de-privacidad">política de privacidad</Link></span>
          </label>
          <label>
            <input type="checkbox" name="novedades" />
            <span>Quiero recibir novedades por correo</span>
          </label>
        </div>
        <button type="submit" disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : "Agendar cita y demo"}</button>
      </div>
      <p className="fc-cal">¿Prefieres elegir tú el día y la hora? <a href="https://cal.com/n8n-automatizaciones/30min" target="_blank" rel="noopener noreferrer">Abre el calendario</a></p>
      {error && <p className="fc-error" role="alert">{error}</p>}
    </form>
  );
}
