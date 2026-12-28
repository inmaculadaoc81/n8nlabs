"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot, FileText, CalendarCheck, Handshake, MessageCircle, Phone, ChevronDown, ArrowRight,
  Stethoscope, Building2, Wrench, Store, Trophy, Layers, BookOpen, Sparkles, ClipboardCheck, Star, MapPin, Newspaper, FlaskConical, Rocket, PackageCheck,
} from "lucide-react";
import "./megamenu.css";

type Item = { icono: typeof Bot; t: string; d: string; href: string };
type Panel = {
  id: string;
  label: string;
  columnas: { titulo: string; items: Item[] }[];
  chips?: string[];
};

function paneles(showBlog: boolean): Panel[] {
  return [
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
        {
          titulo: "Empieza ya",
          items: [
            { icono: FlaskConical, t: "Prueba una automatización", d: "Bot, facturas y llamadas en vivo", href: "/probar" },
            { icono: Rocket, t: "Demo para tu negocio", d: "Con tus datos, en 30 minutos", href: "/demo" },
            { icono: ClipboardCheck, t: "¿Encaja tu negocio?", d: "5 preguntas y tu presupuesto", href: "/diagnostico" },
          ],
        },
      ],
      chips: ["WhatsApp", "Instagram", "Google Sheets", "Gmail", "HubSpot", "Notion", "Telegram", "Calendly", "Stripe", "Slack"],
    },
    {
      id: "recursos",
      label: "Recursos",
      columnas: [
        {
          titulo: "Aprende",
          items: [
            { icono: BookOpen, t: "Recursos gratis", d: "Guías y plantillas descargables", href: "/recursos" },
            { icono: Sparkles, t: "Guía MCP", d: "Conecta la IA con tus herramientas", href: "/recursos" },
            ...(showBlog ? [{ icono: Newspaper, t: "Blog", d: "Novedades y casos de automatización", href: "/blog" }] : []),
          ],
        },
        {
          titulo: "Descubre",
          items: [
            { icono: ClipboardCheck, t: "¿Encaja tu negocio?", d: "5 preguntas y ves tu presupuesto al momento", href: "/diagnostico" },
            { icono: FlaskConical, t: "Demos en vivo", d: "Automatizaciones reales funcionando", href: "/probar" },
          ],
        },
        {
          titulo: "Contacto",
          items: [
            { icono: CalendarCheck, t: "Agendar cita y demo", d: "30 minutos, sin compromiso", href: "/#agendar" },
            { icono: MessageCircle, t: "WhatsApp", d: "+34 696 66 05 98", href: "https://wa.me/34696660598" },
          ],
        },
      ],
    },
    {
      id: "precios",
      label: "Precios",
      columnas: [
        {
          titulo: "Planes",
          items: [
            { icono: PackageCheck, t: "Paquetes", d: "Lo que incluye cada plan de automatización", href: "/paquetes" },
          ],
        },
        {
          titulo: "¿Cuál me conviene?",
          items: [
            { icono: ClipboardCheck, t: "¿Encaja tu negocio?", d: "5 preguntas y ves tu presupuesto al momento", href: "/diagnostico" },
          ],
        },
        {
          titulo: "Contacto",
          items: [
            { icono: CalendarCheck, t: "Agendar cita y demo", d: "30 minutos, sin compromiso", href: "/#agendar" },
            { icono: MessageCircle, t: "WhatsApp", d: "+34 696 66 05 98", href: "https://wa.me/34696660598" },
          ],
        },
      ],
    },
    {
      id: "empresa",
      label: "Empresa",
      columnas: [
        {
          titulo: "N8n Labs",
          items: [
            { icono: Building2, t: "Sobre nosotros", d: "Quiénes somos y dónde estamos", href: "/sobre-nosotros" },
            { icono: Handshake, t: "Cómo trabajamos contigo, 1:1", d: "De la demo a la implementación", href: "/como-trabajamos" },
            { icono: MapPin, t: "¿Dónde nos ubicamos?", d: "Calle Blasco de Garay 63, Madrid", href: "/#ubicacion" },
          ],
        },
        {
          titulo: "Resultados",
          items: [
            { icono: Star, t: "Reseñas", d: "Lo que dicen nuestros clientes", href: "/resenas" },
            { icono: Trophy, t: "Casos de éxito", d: "Qué hicimos en cada negocio", href: "/casos-de-exito" },
            { icono: Layers, t: "Todos los servicios", d: "Qué podemos automatizar", href: "/servicios" },
          ],
        },
        {
          titulo: "Contacto",
          items: [
            { icono: CalendarCheck, t: "Agendar cita y demo", d: "30 minutos, sin compromiso", href: "/#agendar" },
            { icono: MessageCircle, t: "WhatsApp", d: "+34 696 66 05 98", href: "https://wa.me/34696660598" },
          ],
        },
      ],
    },
  ];
}

export default function MegaMenu({ showBlog }: { showBlog: boolean }) {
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

  const abrir = (id: string) => { if (temporizador.current) clearTimeout(temporizador.current); setAbierto(id); };
  const cerrarPronto = () => { temporizador.current = setTimeout(() => setAbierto(null), 140); };
  const panel = lista.find((p) => p.id === abierto);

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
      <Link href="/resenas" className="mm-enlace" onMouseEnter={() => setAbierto(null)}>Reseñas</Link>
      <Link href="https://cal.com/n8n-automatizaciones/30min" className="mm-enlace" onMouseEnter={() => setAbierto(null)}>Hablar con nosotros</Link>

      {panel && (
        <div className="mm-panel" role="region" aria-label={panel.label} onMouseEnter={() => abrir(panel.id)}>
          <div className="mm-in" style={{ maxWidth: ruta?.startsWith("/recursos") ? 1280 : 1170 }}>
            <div className="mm-cols">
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
            {panel.chips && (
              <div className="mm-chips">
                <p className="mm-tit">Se conecta con</p>
                <div>{panel.chips.map((c) => <span key={c}>{c}</span>)}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
    {panel && <div className="mm-velo" onMouseEnter={() => setAbierto(null)} onClick={() => setAbierto(null)} aria-hidden="true" />}
    </>
  );
}
