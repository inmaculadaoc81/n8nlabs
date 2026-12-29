"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { CATALOGO, CATEGORIAS, PACKS, POR_N, euros } from "@/lib/catalogo";
import "./precios.css";

const CITA = "https://cal.com/n8n-automatizaciones/30min";
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function Packs() {
  const [id, setId] = useState(PACKS[0].id);
  const p = PACKS.find((x) => x.id === id) ?? PACKS[0];
  const e = p.esencial, c = p.completo;
  return (
    <section className="cx-sec" id="packs">
      <p className="cx-eyebrow">Packs por sector</p>
      <h2 className="cx-h2">Un pack para cada tipo de negocio</h2>
      <p className="cx-lead">El Esencial trae lo imprescindible. El Completo suma más automatizaciones y una vista a medida: un panel donde ves lo importante. Salen más baratos que contratarlo todo por separado.</p>
      <div className="cx-chips" role="group" aria-label="Elige tu sector">
        {PACKS.map((x) => (
          <button key={x.id} type="button" className="cx-chip" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.sector}</button>
        ))}
      </div>
      <div className="cx-sector-cab"><h3>{p.sector}</h3><p>{p.para}</p></div>
      <div className="cx-niveles">
        <article className="cx-nivel">
          <div className="cx-nivel-cab"><div><h4>Pack Esencial</h4><p className="cx-sub">Lo imprescindible</p></div></div>
          <div className="cx-precio"><b>{euros(e.precio)}</b><s>{euros(e.separado)}</s></div>
          <span className="cx-ahorro">Ahorras {euros(e.separado - e.precio)}</span>
          <p className="cx-mant">Implantación, pago único · Mantenimiento {euros(e.mant)}/mes</p>
          <ul className="cx-lista">
            {e.items.map((n) => <li key={n}><span><small>{n}.</small>{POR_N.get(n)?.nombre}</span></li>)}
          </ul>
          <div className="cx-nivel-pie"><a className="cx-btn cx-claro cx-ancho" href={CITA} target="_blank" rel="noopener noreferrer"><CalendarCheck size={16} /> Quiero el Esencial</a></div>
        </article>
        <article className="cx-nivel cx-top">
          <div className="cx-nivel-cab"><div><h4>Pack Completo</h4><p className="cx-sub">Esencial + más + vista a medida</p></div><span className="cx-etq">Más completo</span></div>
          <div className="cx-precio"><b>{euros(c.precio)}</b><s>{euros(c.separado)}</s></div>
          <span className="cx-ahorro">Ahorras {euros(c.separado - c.precio)}</span>
          <p className="cx-mant">Implantación, pago único · Mantenimiento {euros(c.mant)}/mes</p>
          <p className="cx-mas" style={{ marginTop: 0 }}>Todo lo del Esencial, más:</p>
          <ul className="cx-lista">
            {c.extra.map((n) => <li key={n}><span><small>{n}.</small>{POR_N.get(n)?.nombre}</span></li>)}
          </ul>
          <div className="cx-vista"><b>Vista a medida:</b> {c.vista}</div>
          <div className="cx-nivel-pie"><a className="cx-btn cx-ancho" href={CITA} target="_blank" rel="noopener noreferrer"><CalendarCheck size={16} /> Quiero el Completo</a></div>
        </article>
      </div>
    </section>
  );
}

function Catalogo() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("");
  const [sel, setSel] = useState<Set<number>>(new Set());

  const filas = useMemo(() => {
    const t = norm(q.trim());
    return CATALOGO.filter((i) => (!cat || i.cat === cat) && (!t || norm(`${i.nombre} ${i.que}`).includes(t)));
  }, [q, cat]);
  const grupos = useMemo(() => CATEGORIAS.map((c) => ({ c, items: filas.filter((i) => i.cat === c) })).filter((g) => g.items.length), [filas]);

  const alternar = (n: number) => setSel((s) => { const x = new Set(s); if (x.has(n)) x.delete(n); else x.add(n); return x; });
  const elegidas = CATALOGO.filter((i) => sel.has(i.n));
  const totalImpl = elegidas.reduce((a, i) => a + i.precio, 0);
  const totalMant = elegidas.reduce((a, i) => a + i.mant, 0);

  return (
    <section className="cx-sec" id="catalogo">
      <p className="cx-eyebrow">Catálogo</p>
      <h2 className="cx-h2">146 automatizaciones, cada una con su precio</h2>
      <p className="cx-lead">Busca la que necesitas o filtra por área. Pulsa + en las que te interesen y verás el total de implantación y de mantenimiento al momento.</p>
      <div className="cx-barra">
        <input className="cx-buscar" type="search" placeholder="Busca: WhatsApp, facturas, citas, reseñas…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar automatización" />
        <span className="cx-cuenta">{filas.length} de {CATALOGO.length}</span>
      </div>
      <div className="cx-cat-chips" role="group" aria-label="Filtrar por área">
        <button type="button" className="cx-chip" aria-pressed={!cat} onClick={() => setCat("")}>Todas</button>
        {CATEGORIAS.map((c) => <button key={c} type="button" className="cx-chip" aria-pressed={cat === c} onClick={() => setCat(cat === c ? "" : c)}>{c}</button>)}
      </div>
      <div className="cx-tabla">
        <div className="cx-cabecera"><span>Nº</span><span>Automatización</span><span>Precio fijo</span><span>Mant./mes</span><span /></div>
        {grupos.length === 0 && <div className="cx-vacio">No hay ninguna con esa búsqueda. Prueba con otra palabra o <a href={CITA} target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", fontWeight: 700 }}>cuéntanos tu caso</a>.</div>}
        {grupos.map(({ c, items }) => (
          <div key={c}>
            <div className="cx-grupo">{c}</div>
            {items.map((i) => (
              <div key={i.n} className={`cx-fila${sel.has(i.n) ? " cx-sel" : ""}`}>
                <span className="cx-n">{i.n}</span>
                <div><div className="cx-t">{i.nombre}</div><div className="cx-d">{i.que}</div></div>
                <div className="cx-pm"><span className="cx-p">{euros(i.precio)}</span><span className="cx-m">{i.mant ? `${euros(i.mant)}/mes` : "—"}</span></div>
                <button type="button" className="cx-add" aria-pressed={sel.has(i.n)} aria-label={sel.has(i.n) ? `Quitar ${i.nombre}` : `Añadir ${i.nombre}`} onClick={() => alternar(i.n)}>{sel.has(i.n) ? "✓" : "+"}</button>
              </div>
            ))}
          </div>
        ))}
      </div>
      {elegidas.length > 0 && (
        <div className="cx-barra-sel" role="status">
          <div>
            <b>{euros(totalImpl)}</b> <span style={{ color: "#94a3b8" }}>implantación · pago único</span>
            <small>{elegidas.length} {elegidas.length === 1 ? "automatización" : "automatizaciones"} · mantenimiento {euros(totalMant)}/mes (opcional) · sin IVA</small>
          </div>
          <div className="cx-acc">
            <button type="button" className="cx-vaciar" onClick={() => setSel(new Set())}>Vaciar</button>
            <a className="cx-btn cx-claro" href={`https://wa.me/34696660598?text=${encodeURIComponent(`Hola, me interesan estas automatizaciones: ${elegidas.map((i) => `${i.n}. ${i.nombre}`).join("; ")}`)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> Pedir propuesta</a>
          </div>
        </div>
      )}
    </section>
  );
}

export default function Precios() {
  return (
    <div className="cx-in">
      <Packs />
      <Catalogo />
    </div>
  );
}
