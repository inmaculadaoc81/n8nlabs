"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot, FileText, CalendarCheck, Handshake, ChevronDown,
  Stethoscope, Building2, Wrench, Store, Trophy, BookOpen, ClipboardCheck, Newspaper, Phone, PackageCheck,
} from "lucide-react";
import "./megamenu.css";

type Item = { icono: typeof Bot; t: string; d: string; href: string };
type Panel = {
  id: string;
  label: string;
  columnas: { titulo: string; items: Item[] }[];
};

// Misma estructura que la propuesta: Nosotros y Servicios son menús anchos de varias
// columnas; Recursos y Precios son desplegables cortos de una sola columna.
function paneles(showBlog: boolean): Panel[] {
  return [
    {
      id: "nosotros",
      label: "Nosotros",
      columnas: [
        {
          titulo: "N8n Labs",
          items: [
            { icono: Building2, t: "Sobre nosotros", d: "Quiénes somos, con qué IA trabajamos y dónde estamos", href: "/sobre-nosotros" },
          ],
        },
        {
          titulo: "Cómo trabajamos",
          items: [
            { icono: Handshake, t: "¿Cómo trabajamos contigo?", d: "Uno a uno: primero lo pruebas, después decides", href: "/como-trabajamos" },
          ],
        },
        {
          titulo: "Resultados",
          items: [
            { icono: Trophy, t: "Casos de éxito", d: "Lo que dicen las empresas que ya automatizaron", href: "/casos-de-exito" },
          ],
        },
      ],
    },
    {
      id: "servicios",
      label: "Servicios",
      columnas: [
        {
          titulo: "Qué automatizamos",
          items: [
            { icono: Bot, t: "Atención al cliente con IA", d: "Bot de WhatsApp que responde y reserva", href: "/probar" },
            { icono: FileText, t: "Facturas y documentos", d: "Lectura y registro automático", href: "/probar" },
            { icono: CalendarCheck, t: "Citas y reservas", d: "Agenda y recordatorios sin tocar nada", href: "/servicios" },
            { icono: Handshake, t: "Ventas y CRM", d: "Cada contacto, en su sitio y a tiempo", href: "/servicios" },
            { icono: Phone, t: "Llamadas con IA", d: "Atiende y filtra llamadas por ti", href: "/probar" },
          ],
        },
        {
          titulo: "Por tipo de negocio",
          items: [
            { icono: Stethoscope, t: "Clínicas y salud", d: "Citas, recordatorios y urgencias", href: "/probar" },
            { icono: Building2, t: "Inmobiliarias", d: "Captación y visitas automáticas", href: "/probar" },
            { icono: Wrench, t: "Talleres y servicios técnicos", d: "Presupuestos y seguimiento", href: "/probar" },
            { icono: Store, t: "Comercio y tiendas", d: "Pedidos, stock y atención", href: "/servicios" },
          ],
        },
      ],
    },
    {
      id: "recursos",
      label: "Recursos",
      columnas: [
        {
          titulo: "Recursos",
          items: [
            { icono: BookOpen, t: "Guías", d: "Lo que enseñamos en los reels, paso a paso", href: "/recursos" },
            ...(showBlog ? [{ icono: Newspaper, t: "Blog", d: "Novedades y casos de automatización", href: "/blog" }] : []),
          ],
        },
      ],
    },
    {
      id: "precios",
      label: "Precios",
      columnas: [
        {
          titulo: "Precios",
          items: [
            { icono: PackageCheck, t: "Paquetes", d: "Lo que cuesta cada automatización", href: "/paquetes" },
            { icono: ClipboardCheck, t: "¿Encaja tu negocio?", d: "5 preguntas y ves tu presupuesto al momento", href: "/diagnostico" },
          ],
        },
      ],
    },
  ];
}

export default function MegaMenu({ showBlog, onOpenChange }: { showBlog: boolean; onOpenChange?: (open: boolean) => void }) {
  const [abierto, setAbierto] = useState<string | null>(null);
  const ruta = usePathname();
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lista = paneles(showBlog);

  useEffect(() => { setAbierto(null); }, [ruta]);
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(null);
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, []);
  useEffect(() => { onOpenChange?.(abierto !== null); }, [abierto, onOpenChange]);

  const abrir = (id: string) => { if (temporizador.current) clearTimeout(temporizador.current); setAbierto(id); };
  const cerrarPronto = () => { temporizador.current = setTimeout(() => setAbierto(null), 140); };
  const panel = lista.find((p) => p.id === abierto);
  const ancho = panel ? panel.columnas.length : 0;

  return (
    <>
    <nav className="mm-nav" aria-label="Principal" onMouseLeave={cerrarPronto} onMouseEnter={() => temporizador.current && clearTimeout(temporizador.current)}>
      {lista.map((p) => (
        <button
          key={p.id}
          type="button"
          className={`mm-btn${abierto === p.id ? " on" : ""}`}
          aria-expanded={abierto === p.id}
          onMouseEnter={() => abrir(p.id)}
          onFocus={() => abrir(p.id)}
          onClick={() => abrir(p.id)}
        >
          {p.label} <ChevronDown size={14} />
        </button>
      ))}

      {panel && (
        <div className={`mm-panel${ancho <= 1 ? " mm-chico" : ""}`} role="region" aria-label={panel.label} onMouseEnter={() => abrir(panel.id)}>
          <div className="mm-in" style={{ maxWidth: ancho <= 1 ? 340 : Math.min(1170, ancho * 340) }}>
            <div className="mm-cols" style={{ gridTemplateColumns: `repeat(${ancho}, minmax(0,1fr))` }}>
              {panel.columnas.map((c) => (
                <div key={c.titulo} className="mm-col">
                  <p className="mm-tit">{c.titulo}</p>
                  {c.items.map(({ icono: I, t, d, href }) => (
                    <Link key={t} href={href} className="mm-item" onClick={() => setAbierto(null)}>
                      <span className="mm-ic"><I size={18} /></span>
                      <span><strong>{t}</strong><small>{d}</small></span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
    {panel && <div className="mm-velo" onMouseEnter={() => setAbierto(null)} onClick={() => setAbierto(null)} aria-hidden="true" />}
    </>
  );
}
