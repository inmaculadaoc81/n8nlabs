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
          mensaje: f.get("mensaje"),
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
        <strong>¡Consulta enviada!</strong>
        <span>Te respondemos por correo lo antes posible.</span>
      </div>
    );
  }

  return (
    // La hora de la primera interacción sirve para descartar envíos automáticos.
    <form className="fc" onSubmit={enviar} onFocus={() => setTs((t) => t || Date.now())}>
      <p className="fc-titulo">¿Tienes una pregunta? Escríbenos</p>
      <div className="fc-fila">
        <input name="nombre" placeholder="Tu nombre" aria-label="Tu nombre" autoComplete="name" maxLength={160} required />
        <input name="email" type="email" placeholder="Tu correo" aria-label="Tu correo" autoComplete="email" maxLength={180} required />
      </div>
      <textarea name="mensaje" placeholder="Tu pregunta o consulta" aria-label="Tu pregunta o consulta" rows={2} maxLength={4000} required />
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
        <button type="submit" disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : "Enviar consulta"}</button>
      </div>
      {error && <p className="fc-error" role="alert">{error}</p>}
    </form>
  );
}
