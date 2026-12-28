"use client";

import { useState, useEffect, ReactElement } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MegaMenu from "./MegaMenu";
import { REDES } from "@/lib/site";

const SOCIAL_ICONS: Record<string, ReactElement> = {
  Facebook: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94"/></svg>,
  Instagram: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.91.56a5.87 5.87 0 00-2.12 1.38A5.87 5.87 0 00.64 4.13c-.3.76-.5 1.63-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12.66.66 1.33 1.07 2.12 1.38.76.3 1.63.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.87 5.87 0 002.12-1.38 5.87 5.87 0 001.38-2.12c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.87 5.87 0 00-1.38-2.12A5.87 5.87 0 0019.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1012 18.16 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1112 8a4 4 0 010 8zm6.41-10.4a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg>,
  TikTok: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82c-.97-1.03-1.5-2.33-1.5-3.68h-3.07v13.37c0 1.56-1.26 2.83-2.82 2.83a2.83 2.83 0 01-2.82-2.83 2.83 2.83 0 012.82-2.82c.28 0 .56.04.82.12V9.73a6.3 6.3 0 00-.82-.05A5.9 5.9 0 003.3 15.6a5.9 5.9 0 005.91 5.9 5.9 5.9 0 005.91-5.9V8.57a8.47 8.47 0 004.96 1.59V7.1a5.2 5.2 0 01-3.48-1.28"/></svg>,
  LinkedIn: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 110-4.13 2.07 2.07 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>,
  YouTube: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.55a3.02 3.02 0 002.12-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.6 15.6V8.4l6.4 3.6-6.4 3.6z"/></svg>,
};

function SocialIcons({ gap = 10, color = "#64748b" }: { gap?: number; color?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap }}>
      {REDES.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
          style={{ display: "inline-flex", color, transition: "color 0.15s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#2563eb"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = color; }}>
          {SOCIAL_ICONS[name]}
        </a>
      ))}
    </div>
  );
}

// Los anclajes llevan "/" delante para que también funcionen desde /blog y las páginas legales
const navLinksBase = [
  { label: "Inicio",               href: "/" },
  { label: "Servicios",            href: "/servicios" },
  { label: "Reseñas",              href: "/resenas" },
  { label: "Casos de éxito",       href: "/casos-de-exito" },
  { label: "Cómo trabajamos",      href: "/como-trabajamos" },
  { label: "Sobre nosotros",       href: "/sobre-nosotros" },
  { label: "Paquetes",             href: "/paquetes" },
  { label: "¿Dónde nos ubicamos?", href: "/#ubicacion" },
];

// showBlog: el enlace al blog solo aparece cuando ya hay artículos publicados
export default function Header({ showBlog = false }: { showBlog?: boolean }) {
  const conRecursos = [...navLinksBase, { label: "Probar demos", href: "/probar" }, { label: "Recursos", href: "/recursos" }, { label: "Demo para tu negocio", href: "/demo" }];
  const navLinks = showBlog ? [...conRecursos, { label: "Blog", href: "/blog" }] : conRecursos;
  // En la sección de recursos el botón de arriba dice «Agendar cita».
  const enRecursos = usePathname()?.startsWith("/recursos");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const fondoActivo = scrolled || megaOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── TOP INFO BAR ── */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 101,
        height: 36, background: "#fbfcfe",
        borderBottom: "1px solid #e9edf3",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "0 1rem",
      }}>
        <div style={{ width: "min(1170px, 100% - 1rem)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
          {/* Mensaje a la izquierda */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", minWidth: 0 }}>
            <span style={{ flexShrink: 0, display: "inline-flex", width: 24, height: 24, alignItems: "center", justifyContent: "center", borderRadius: 7, background: "#fff", border: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(15,23,42,0.1)", color: "#2563eb" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7L19 16z"/></svg>
            </span>
            <span style={{ fontSize: "0.78rem", fontFamily: "var(--font-poppins)", letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", color: "#64748b" }}>
              <strong style={{ color: "#0f172a", fontWeight: 600 }}>Demo gratis para tu negocio.</strong>
              <span className="hidden sm:inline"> Te enseñamos la automatización con tus datos, sin compromiso.</span>
            </span>
          </div>
          {/* Contacto a la derecha */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.9rem", flexShrink: 0 }}>
            <a href="https://wa.me/34696660598" target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex" style={{ alignItems: "center", gap: "0.4rem", fontSize: "0.76rem", fontWeight: 600, color: "#0f172a", textDecoration: "none", fontFamily: "var(--font-poppins)", whiteSpace: "nowrap" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              +34 696 66 05 98
            </a>
            <div className="hidden sm:flex" style={{ alignItems: "center", gap: "0.7rem", paddingRight: "0.7rem", borderRight: "1px solid #e2e8f0" }}>
              <SocialIcons />
            </div>
            <a href="https://wa.me/34696660598" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", padding: "0.22rem 0.85rem", fontSize: "0.76rem", fontWeight: 600, color: "#0f172a", background: "#fff", border: "1px solid #d5dae3", borderRadius: 7, textDecoration: "none", fontFamily: "var(--font-poppins)", whiteSpace: "nowrap" }}>
              Contactar
            </a>
          </div>
        </div>
      </div>

      {/* ── DESKTOP ── */}
      <header
        className="hidden md:flex"
        style={{
          position: "fixed",
          top: 36, left: 0, right: 0,
          zIndex: 100,
          height: 64,
          alignItems: "center",
          background: fondoActivo ? "rgba(255,255,255,0.95)" : "transparent",
          backdropFilter: fondoActivo ? "blur(20px)" : "none",
          WebkitBackdropFilter: fondoActivo ? "blur(20px)" : "none",
          borderBottom: fondoActivo ? "1px solid rgba(0,0,0,0.07)" : "1px solid transparent",
          boxShadow: fondoActivo ? "0 1px 12px rgba(0,0,0,0.06)" : "none",
          transition: "background 0.3s, box-shadow 0.3s, border-color 0.3s, backdrop-filter 0.3s",
          padding: "0 2rem",
        }}
      >
        {/* Inner container */}
        <div style={{ width: "100%", maxWidth: enRecursos ? 1280 : 1170, margin: "0 auto", display: "flex", alignItems: "center", gap: 2 }}>

        {/* Logo + wordmark */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.55rem", flexShrink: 0 }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", overflow: "hidden", border: "1px solid rgba(37,99,235,0.14)", flexShrink: 0 }}>
            <img src="/logogeneral.png" alt="n8nlabs" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
          <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#0f0f0f", letterSpacing: "-0.025em", fontFamily: "var(--font-poppins)" }}>n8nlabs</span>
        </Link>

        <MegaMenu showBlog={showBlog} onOpenChange={setMegaOpen} />

        {/* CTA */}
        <Link href="/probar" style={{ display: "inline-flex", alignItems: "center", padding: "0.48rem 1.05rem", marginRight: 8, fontSize: "0.85rem", fontWeight: 500, color: "#334155", background: "#fff", border: "1px solid #d5dae3", borderRadius: 8, textDecoration: "none", fontFamily: "var(--font-poppins)", whiteSpace: "nowrap", flexShrink: 0 }}>
          Probar demos
        </Link>
        <Link
          href="https://cal.com/n8n-automatizaciones/30min"
          style={{
            display: "inline-flex", alignItems: "center", gap: "0.35rem",
            background: "linear-gradient(180deg, #3b82f6 0%, #2563eb 100%)",
            color: "#fff",
            fontSize: "0.85rem", fontWeight: 600,
            padding: "0.5rem 1.15rem",
            borderRadius: 8,
            textDecoration: "none",
            fontFamily: "var(--font-poppins)",
            letterSpacing: "-0.01em",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 2px 10px rgba(37,99,235,0.3)",
            transition: "box-shadow 0.15s, transform 0.15s",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(37,99,235,0.45)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(37,99,235,0.3)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          {enRecursos ? "Agendar cita" : "Agendar cita y demo"}
        </Link>
        </div>
      </header>

      {/* ── MOBILE ── */}
      <header
        style={{
          position: "fixed",
          top: 36, left: 0, right: 0,
          zIndex: 100,
          background: scrolled || menuOpen ? "rgba(255,255,255,0.95)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled || menuOpen ? "blur(16px)" : "none",
          borderBottom: scrolled || menuOpen ? "1px solid rgba(0,0,0,0.07)" : "1px solid transparent",
          boxShadow: scrolled || menuOpen ? "0 1px 12px rgba(0,0,0,0.06)" : "none",
          transition: "background 0.3s, box-shadow 0.3s, border-color 0.3s",
        }}
        className="md:hidden"
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 58, padding: "0 1rem" }}>
          <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.45rem" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", overflow: "hidden", border: "1px solid rgba(37,99,235,0.14)", flexShrink: 0 }}>
              <img src="/logogeneral.png" alt="n8nlabs" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
            <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0f0f0f", letterSpacing: "-0.025em", fontFamily: "var(--font-poppins)" }}>n8nlabs</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Link href="https://cal.com/n8n-automatizaciones/30min" style={{
              display: "inline-flex", alignItems: "center", gap: "0.3rem",
              background: "linear-gradient(180deg, #3b82f6 0%, #2563eb 100%)",
              color: "#fff", fontSize: "0.8rem", fontWeight: 600,
              padding: "0.42rem 0.85rem", borderRadius: 999,
              textDecoration: "none", whiteSpace: "nowrap",
              boxShadow: "0 2px 8px rgba(37,99,235,0.3)",
              fontFamily: "var(--font-poppins)",
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              Agendar
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                width: 34, height: 34, borderRadius: 8,
                background: menuOpen ? "#f0f0f0" : "#f5f5f5",
                border: "1px solid rgba(0,0,0,0.08)",
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "background 0.15s",
              }}
              aria-label="Toggle menu"
            >
              {menuOpen
                ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" strokeWidth="2.4" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0f0f0f" strokeWidth="2.4" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              }
            </button>
          </div>
        </div>

        {/* Dropdown */}
        <div style={{ maxHeight: menuOpen ? "620px" : "0", overflow: "hidden", transition: "max-height 0.3s cubic-bezier(0.4,0,0.2,1)" }}>
          <nav style={{ padding: "6px 10px 12px", display: "flex", flexDirection: "column", gap: 2, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "flex", alignItems: "center", padding: "0.65rem 0.85rem",
                  fontSize: "0.88rem", fontWeight: 500, color: "#444",
                  textDecoration: "none", borderRadius: 8,
                  fontFamily: "var(--font-poppins)",
                  transition: "background 0.12s, color 0.12s",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#f5f5f5"; (e.currentTarget as HTMLElement).style.color = "#0f0f0f"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#444"; }}
              >
                {label}
              </Link>
            ))}
            <div style={{ display: "flex", justifyContent: "center", gap: "1.1rem", padding: "0.9rem 0.85rem 0.3rem", marginTop: 4, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
              <SocialIcons gap={18} />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
