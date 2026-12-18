"use client";
import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle, Bot, Brain, Building2, CalendarCheck, Camera, CheckCircle2, Clock, FileText, Inbox, Info, LoaderCircle,
  MessageCircle, CheckCheck, Phone, PhoneCall, Receipt, RotateCcw, Send, Sparkles, Stethoscope, Timer, TrendingUp, Upload, Workflow, Wrench, Zap, ArrowRight, MessageSquare, type LucideIcon,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ACCIONES, FACTURA_EJEMPLO, NEGOCIOS, type Negocio } from "@/lib/demos";
import { CITA_URL, WHATSAPP_URL } from "@/lib/recursos";

type Tarjeta = { titulo: string; icono: LucideIcon; lineas: string[]; pie: string };
type Msg = { de: "bot" | "yo"; t: string; tarjeta?: Tarjeta; botones?: string[]; hora?: string };
const ahora = () => new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
type Paso = { icono: LucideIcon; t: string; ms?: number; ok?: boolean };

const ICONO_NEGOCIO: Record<string, LucideIcon> = { clinica: Stethoscope, inmobiliaria: Building2, taller: Wrench };
const TITULO_ACCION: Record<string, string> = { cita: "Cita confirmada", visita: "Visita agendada", presupuesto: "Presupuesto solicitado", urgencia: "Urgencia derivada", captacion: "Propietario captado" };
const ICONO_ACCION: Record<string, LucideIcon> = { cita: CalendarCheck, visita: CalendarCheck, presupuesto: Receipt, urgencia: AlertTriangle, captacion: Sparkles };

async function llamar(tipo: "chat" | "facturas", cuerpo: unknown) {
  const t0 = performance.now();
  try {
    const r = await fetch(`/api/probar/${tipo}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
    const j = await r.json().catch(() => ({ ok: false, error: "Respuesta no válida" }));
    return { j, ms: Math.round(performance.now() - t0) };
  } catch {
    return { j: { ok: false, error: "No hay conexión. Inténtalo de nuevo." }, ms: Math.round(performance.now() - t0) };
  }
}

function Traza({ pasos, pendiente, vacio, nota }: { pasos: Paso[]; pendiente?: string; vacio: string; nota: string }) {
  return (
    <Card className="h-fit rounded-2xl shadow-lg shadow-blue-900/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5 text-base">
          <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-sm"><Workflow className="size-4" /></span>
          Lo que hace n8n por detrás
        </CardTitle>
        <CardDescription>Los pasos reales de la automatización, en directo.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {pasos.length === 0 && !pendiente && (
          <div className="rounded-xl border border-dashed bg-muted/30 p-5 text-center text-sm text-muted-foreground">{vacio}</div>
        )}
        <ol className="relative space-y-3 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-border">
          {pasos.map((p, i) => (
            <li key={i} className="relative flex items-start gap-3 animate-in fade-in slide-in-from-left-2">
              <span className={`relative z-10 grid size-8 shrink-0 place-items-center rounded-full ring-4 ring-card ${p.ok === false ? "bg-destructive text-white" : "bg-primary text-primary-foreground"}`}>
                <p.icono className="size-4" />
              </span>
              <div className="flex flex-1 items-start justify-between gap-2 rounded-xl border bg-muted/40 px-3.5 py-2.5">
                <span className="text-sm leading-snug">{p.t}</span>
                {p.ms ? <Badge variant="secondary" className="shrink-0 rounded-lg font-mono"><Clock className="size-3" />{(p.ms / 1000).toFixed(1)} s</Badge> : null}
              </div>
            </li>
          ))}
          {pendiente && (
            <li className="relative flex items-start gap-3">
              <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-primary/15 ring-4 ring-card"><LoaderCircle className="size-4 animate-spin text-primary" /></span>
              <div className="flex-1 space-y-2 rounded-xl border border-primary/30 bg-primary/5 px-3.5 py-2.5"><span className="text-sm font-medium">{pendiente}</span><Skeleton className="h-2.5 w-2/3 rounded-full" /></div>
            </li>
          )}
        </ol>
        <p className="flex gap-2 rounded-xl bg-muted/50 p-3 text-xs leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-3.5 shrink-0 text-primary" />{nota}</p>
      </CardContent>
    </Card>
  );
}

function Kpis({ items }: { items: { icono: LucideIcon; valor: string; etiqueta: string }[] }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {items.map((k) => (
        <div key={k.etiqueta} className="rounded-2xl bg-card p-3.5 shadow-md shadow-blue-900/5 ring-1 ring-foreground/10">
          <k.icono className="mb-1.5 size-4 text-primary" />
          <p className="text-xl font-bold leading-none tracking-tight sm:text-2xl">{k.valor}</p>
          <p className="mt-1 text-[0.7rem] leading-tight text-muted-foreground sm:text-xs">{k.etiqueta}</p>
        </div>
      ))}
    </div>
  );
}

function Cta({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <Card className="relative overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl shadow-blue-900/25 animate-in fade-in slide-in-from-bottom-2">
      <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/10 blur-2xl" />
      <CardContent className="relative space-y-3 p-5">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-100"><Zap className="size-3.5" /> Esto lo ha hecho solo</p>
        <h3 className="text-xl font-bold leading-tight">{titulo}</h3>
        <p className="text-sm leading-relaxed text-blue-100">{texto}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button size="lg" nativeButton={false} className="h-11 rounded-xl bg-white px-5 text-blue-700 shadow-md hover:bg-blue-50" render={<a href={CITA_URL} target="_blank" rel="noopener noreferrer" />}>Agendar llamada gratuita <ArrowRight /></Button>
          <Button size="lg" variant="outline" nativeButton={false} className="h-11 rounded-xl border-white/40 bg-white/10 px-5 text-white hover:bg-white/20 hover:text-white" render={<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" />}><MessageSquare /> Escríbenos</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function Ahorro({ tarea, unidad, volumen, minutos }: { tarea: string; unidad: string; volumen: number; minutos: number }) {
  const [n, setN] = useState(volumen);
  const [m, setM] = useState(minutos);
  const horas = Math.round((n * m * 0.9) / 60);
  const euros = Math.round(horas * 12 * 18);
  return (
    <Card className="rounded-2xl shadow-lg shadow-blue-900/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2.5 text-base">
          <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm"><TrendingUp className="size-4" /></span>
          ¿Cuánto te ahorrarías en tu negocio?
        </CardTitle>
        <CardDescription>Mueve los deslizadores con tus números.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between text-sm"><span className="font-medium">{tarea} al mes</span><b className="text-lg text-primary">{n.toLocaleString("es-ES")}</b></div>
          <Slider value={[n]} min={20} max={2000} step={10} onValueChange={(v) => setN(Array.isArray(v) ? v[0] : v)} />
        </div>
        <div className="space-y-2">
          <div className="flex items-baseline justify-between text-sm"><span className="font-medium">Minutos que te lleva cada {unidad}</span><b className="text-lg text-primary">{m} min</b></div>
          <Slider value={[m]} min={1} max={30} step={1} onValueChange={(v) => setM(Array.isArray(v) ? v[0] : v)} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200"><p className="text-3xl font-extrabold tracking-tight text-emerald-700">{horas.toLocaleString("es-ES")} h</p><p className="text-xs text-emerald-900/70">libres cada mes</p></div>
          <div className="rounded-2xl bg-blue-50 p-4 ring-1 ring-blue-200"><p className="text-3xl font-extrabold tracking-tight text-blue-700">{euros.toLocaleString("es-ES")} €</p><p className="text-xs text-blue-900/70">al año (a 18 €/h)</p></div>
        </div>
        <p className="text-xs text-muted-foreground">Estimación orientativa: se automatiza alrededor del 90 % de la tarea.</p>
      </CardContent>
    </Card>
  );
}

function Chat({ neg }: { neg: Negocio }) {
  const Icono = ICONO_NEGOCIO[neg.id];
  const [msgs, setMsgs] = useState<Msg[]>([{ de: "bot", t: neg.saludo, hora: ahora() }]);
  const [pasos, setPasos] = useState<Paso[]>([]);
  const [texto, setTexto] = useState("");
  const [espera, setEspera] = useState(false);
  const [tiempos, setTiempos] = useState<number[]>([]);
  const [cerradas, setCerradas] = useState(0);
  const caja = useRef<HTMLDivElement>(null);
  const ultimo = msgs[msgs.length - 1];
  const chips = ultimo && ultimo.de === "bot" ? (ultimo.botones ?? (msgs.length === 1 ? neg.arranques : neg.menu)) : [];
  useEffect(() => { setMsgs([{ de: "bot", t: neg.saludo, hora: ahora() }]); setPasos([]); setTexto(""); setEspera(false); setTiempos([]); setCerradas(0); }, [neg.id, neg.saludo]);
  useEffect(() => { if (caja.current) caja.current.scrollTop = caja.current.scrollHeight; }, [msgs, espera]);

  async function enviar(t: string) {
    t = t.trim().slice(0, 250);
    if (!t || espera) return;
    const nuevos: Msg[] = [...msgs.map((m) => ({ ...m, botones: undefined })), { de: "yo", t, hora: ahora() }];
    setMsgs(nuevos); setTexto(""); setEspera(true);
    setPasos((x) => [...x, { icono: Inbox, t: "Mensaje recibido en el webhook de n8n" }]);
    const { j, ms } = await llamar("chat", { negocio: neg.id, mensajes: nuevos.map((m) => ({ de: m.de, t: m.tarjeta ? `[Gestión ya registrada: ${m.tarjeta.titulo} — ${m.tarjeta.lineas.join(", ")}]` : m.t })) });
    setEspera(false);
    if (!j.ok) { setMsgs((x) => [...x, { de: "bot", t: `⚠️ ${j.error || "Ha habido un problema."}` }]); setPasos((x) => [...x, { icono: AlertTriangle, t: j.error || "Error", ok: false }]); return; }
    const acc0 = j.accion && ACCIONES[j.accion] ? String(j.accion) : "";
    const yaHecha = msgs.some((m) => m.tarjeta && m.tarjeta.titulo === (TITULO_ACCION[acc0] ?? "Gestión completada") && m.tarjeta.lineas.join("|") === String(j.datos || "").split(/[,;]\s*/).filter(Boolean).slice(0, 6).join("|"));
    const acc = yaHecha ? "" : acc0;
    setTiempos((x) => [...x, ms]);
    setMsgs((x) => [...x, { de: "bot", t: j.respuesta, hora: ahora(), botones: Array.isArray(j.botones) && j.botones.length ? j.botones : undefined }, ...(acc ? [{ de: "bot" as const, t: "", tarjeta: {
      titulo: TITULO_ACCION[acc] ?? "Gestión completada", icono: ICONO_ACCION[acc] ?? CheckCircle2,
      lineas: String(j.datos || "").split(/[,;]\s*/).filter(Boolean).slice(0, 6), pie: "Registrada y avisado el equipo, sin que nadie haya tenido que hacer nada." } }] : [])]);
    if (acc) setCerradas((c) => c + 1);
    setPasos((x) => [...x, { icono: Brain, t: "La IA lee la conversación y redacta la respuesta", ms },
      ...(j.accion && ACCIONES[j.accion] ? [{ icono: ICONO_ACCION[j.accion] ?? CheckCircle2, t: ACCIONES[j.accion].replace(/^\S+\s/, "") + (j.datos ? ` — ${j.datos}` : "") }] : [])]);
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <Card className="h-[640px] gap-0 rounded-3xl py-0 lg:sticky lg:top-28 shadow-xl shadow-emerald-900/10 ring-2 ring-foreground/5">
        <div className="flex items-center gap-3 bg-gradient-to-r from-emerald-800 to-emerald-600 px-4 py-3.5 text-white">
          <Avatar className="size-11 bg-white ring-2 ring-white/40"><AvatarFallback className="bg-white text-emerald-700"><Icono className="size-5" /></AvatarFallback></Avatar>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{neg.negocio}</p><p className="text-xs text-emerald-100">{espera ? "escribiendo…" : "en línea"}</p></div>
          <Badge className="bg-white/15 text-white hover:bg-white/15"><Bot className="size-3" /> IA</Badge>
        </div>
        <div ref={caja} className="pb-fondo-chat flex-1 space-y-2.5 overflow-y-auto p-4">
          {msgs.map((m, i) => (
            m.tarjeta ? (
            <div key={i} className="max-w-[88%] overflow-hidden rounded-2xl border-l-4 border-emerald-500 bg-white shadow-md animate-in fade-in zoom-in-95 slide-in-from-bottom-1">
              <div className="flex items-center gap-2 bg-emerald-50 px-3.5 py-2 text-sm font-semibold text-emerald-800"><m.tarjeta.icono className="size-4" />{m.tarjeta.titulo}<CheckCircle2 className="ml-auto size-4 text-emerald-600" /></div>
              <ul className="space-y-1 px-3.5 py-2.5 text-[0.85rem]">{m.tarjeta.lineas.map((l) => <li key={l} className="flex gap-2"><span className="text-emerald-600">•</span>{l}</li>)}</ul>
              <p className="border-t bg-muted/40 px-3.5 py-2 text-[0.72rem] leading-snug text-muted-foreground">{m.tarjeta.pie}</p>
            </div>
          ) : (
          <div key={i} className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-[0.93rem] leading-snug shadow-sm animate-in fade-in zoom-in-95 slide-in-from-bottom-1 ${m.de === "yo" ? "ml-auto rounded-tr-sm bg-[#d9fdd3]" : "rounded-tl-sm bg-white"}`}>{m.t}
              <span className="float-right ml-3 mt-1.5 flex items-center gap-0.5 text-[0.65rem] text-muted-foreground/80">{m.hora}{m.de === "yo" && <CheckCheck className="size-3.5 text-sky-500" />}</span>
            </div>
          )))}
          {!espera && chips.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1 animate-in fade-in slide-in-from-bottom-1">
              {chips.map((c) => <button key={c} onClick={() => enviar(c)} className="rounded-full border border-primary/30 bg-white px-3.5 py-1.5 text-left text-[0.85rem] font-medium text-primary shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground">{c}</button>)}
            </div>
          )}
          {espera && <div className="flex w-16 gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">{[0, 1, 2].map((k) => <span key={k} className="size-2 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: `${k * 0.15}s` }} />)}</div>}
        </div>
        <div className="space-y-2.5 border-t bg-white/80 p-3 backdrop-blur">
          <form onSubmit={(e) => { e.preventDefault(); enviar(texto); }} className="flex gap-2">
            <Input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe un mensaje…" maxLength={250} disabled={espera} className="h-11 rounded-full bg-background px-4 shadow-sm" />
            <Button type="submit" size="icon" disabled={espera || !texto.trim()} className="size-11 rounded-full shadow-md shadow-primary/30" aria-label="Enviar"><Send className="size-4" /></Button>
          </form>
        </div>
      </Card>
      <div className="space-y-4">
        <Kpis items={[
          { icono: Timer, valor: tiempos.length ? `${(tiempos.reduce((a, b) => a + b, 0) / tiempos.length / 1000).toFixed(1)} s` : "—", etiqueta: "Respuesta media (una persona tarda horas)" },
          { icono: MessageCircle, valor: String(tiempos.length), etiqueta: "Mensajes atendidos sin ti" },
          { icono: CheckCircle2, valor: String(cerradas), etiqueta: "Gestiones cerradas solas" },
        ]} />
        {cerradas > 0 && <Cta titulo="Imagina esto en tu negocio, las 24 horas" texto="Cada cliente atendido al instante, con la cita o el dato ya registrado. Te enseñamos cómo montarlo en tu caso, sin compromiso." />}
        <Traza pasos={pasos} pendiente={espera ? "n8n está preguntando a la IA…" : undefined} vacio="Escribe al bot y aquí verás qué hace n8n con cada mensaje."
          nota="Es real: cada mensaje pasa por un flujo de n8n y lo contesta una IA que corre en nuestros propios servidores. El negocio es de ejemplo; en el tuyo se conecta a tu WhatsApp, calendario y CRM." />
        <Button variant="outline" size="lg" className="h-10 rounded-xl bg-white" onClick={() => { setMsgs([{ de: "bot", t: neg.saludo, hora: ahora() }]); setPasos([]); }}><RotateCcw /> Empezar de nuevo</Button>
        <Ahorro tarea="Consultas de clientes" unidad="consulta" volumen={400} minutos={4} />
      </div>
    </div>
  );
}

type Datos = { proveedor: string | null; nif_proveedor: string | null; numero_factura: string | null; fecha: string | null; base_imponible: number | null; iva_porcentaje: number | null; iva_importe: number | null; total: number | null; moneda: string; concepto_resumen: string | null };
const eur = (n: number | null, m: string) => (n == null ? "—" : n.toLocaleString("es-ES", { style: "currency", currency: m || "EUR" }));

function Facturas() {
  const [texto, setTexto] = useState("");
  const [pdf, setPdf] = useState<{ nombre: string; b64: string } | null>(null);
  const [cargando, setCargando] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<{ datos: Datos; cuadra: boolean | null } | null>(null);
  const [pasos, setPasos] = useState<Paso[]>([]);

  function elegir(f: File | undefined) {
    setErr(""); if (!f) return;
    if (f.type !== "application/pdf") { setErr("Sube un PDF (o pega el texto de la factura)."); return; }
    if (f.size > 3 * 1024 * 1024) { setErr("El PDF pesa más de 3 MB."); return; }
    const r = new FileReader();
    r.onload = () => { setPdf({ nombre: f.name, b64: String(r.result).split(",")[1] || "" }); setTexto(""); };
    r.readAsDataURL(f);
  }
  async function extraer() {
    setErr(""); setRes(null); setPasos([]);
    if (!pdf && !texto.trim()) { setErr("Sube un PDF o pega el texto de una factura."); return; }
    setCargando(true);
    setPasos([{ icono: pdf ? FileText : Inbox, t: pdf ? "PDF recibido en el webhook de n8n" : "Texto recibido en el webhook de n8n" }]);
    const { j, ms } = await llamar("facturas", pdf ? { pdf_b64: pdf.b64 } : { texto });
    setCargando(false);
    if (!j.ok) { setErr(j.error || "No se pudo leer la factura."); return; }
    setRes({ datos: j.datos, cuadra: j.cuadra });
    setPasos([
      { icono: pdf ? FileText : Inbox, t: pdf ? "PDF recibido y texto extraído" : "Texto recibido" },
      { icono: Brain, t: "La IA identifica proveedor, fecha e importes", ms },
      j.cuadra === null ? { icono: AlertTriangle, t: "Faltan datos para validar el total", ok: false } : j.cuadra ? { icono: CheckCircle2, t: "Validación: base + IVA = total" } : { icono: AlertTriangle, t: "Los importes NO cuadran → se marcaría para revisión", ok: false },
      { icono: FileText, t: "En tu empresa, aquí se añade la fila a tu hoja de cálculo o contabilidad" },
    ]);
  }
  const d = res?.datos;
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <Card className="rounded-2xl shadow-lg shadow-blue-900/5">
        <CardHeader>
          <CardTitle className="text-lg">Sube una factura y mira cómo la lee la IA</CardTitle>
          <CardDescription>PDF con texto (no escaneado) o texto pegado. No se guarda nada.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-2 border-dashed bg-gradient-to-b from-blue-50/70 to-transparent p-7 text-center transition-all hover:border-primary hover:shadow-md ${pdf ? "border-primary bg-primary/5" : "border-blue-200"}`}>
            <input type="file" accept="application/pdf" className="sr-only" onChange={(e) => elegir(e.target.files?.[0])} />
            <span className="mb-1 grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">{pdf ? <FileText className="size-6" /> : <Upload className="size-6" />}</span>
            <span className="text-sm font-medium">{pdf ? pdf.nombre : "Elegir un PDF"}</span>
            <span className="text-xs text-muted-foreground">Máximo 3 MB</span>
          </label>
          <div className="flex items-center gap-3 text-xs text-muted-foreground"><Separator className="flex-1" />o pega el texto<Separator className="flex-1" /></div>
          <Textarea value={texto} onChange={(e) => { setTexto(e.target.value); if (e.target.value) setPdf(null); }} placeholder="Pega aquí el texto de la factura" rows={7} maxLength={6000} className="rounded-xl font-mono text-xs" />
          <div className="flex flex-wrap gap-2">
            <Button onClick={extraer} disabled={cargando} size="lg" className="h-11 rounded-xl px-6 shadow-md shadow-primary/30">{cargando ? <LoaderCircle className="animate-spin" /> : <Sparkles />}{cargando ? "Leyendo…" : "Extraer datos"}</Button>
            <Button variant="outline" size="lg" className="h-11 rounded-xl" onClick={() => { setTexto(FACTURA_EJEMPLO); setPdf(null); setRes(null); setErr(""); }}><FileText /> Usar factura de ejemplo</Button>
          </div>
          {err && <Alert variant="destructive" className="rounded-xl"><AlertTriangle /><AlertTitle>No se pudo leer</AlertTitle><AlertDescription>{err}</AlertDescription></Alert>}
          {d && (
            <div className="overflow-hidden rounded-2xl border shadow-sm animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center justify-between bg-muted/60 px-4 py-2.5">
                <span className="text-sm font-semibold">Datos extraídos</span>
                {res?.cuadra === true && <Badge className="bg-emerald-600 text-white"><CheckCircle2 /> Los importes cuadran</Badge>}
                {res?.cuadra === false && <Badge variant="destructive"><AlertTriangle /> No cuadran</Badge>}
              </div>
              <Table><TableBody>
                {([["Proveedor", d.proveedor], ["NIF/CIF", d.nif_proveedor], ["Nº de factura", d.numero_factura], ["Fecha", d.fecha],
                  ["Base imponible", eur(d.base_imponible, d.moneda)], [`IVA${d.iva_porcentaje != null ? ` (${d.iva_porcentaje} %)` : ""}`, eur(d.iva_importe, d.moneda)],
                  ["Total", eur(d.total, d.moneda)], ["Concepto", d.concepto_resumen]] as [string, string | null][]).map(([k, v]) => (
                  <TableRow key={k}><TableCell className="w-2/5 font-medium text-muted-foreground">{k}</TableCell><TableCell className={k === "Total" ? "font-bold" : ""}>{v ?? "—"}</TableCell></TableRow>
                ))}
              </TableBody></Table>
            </div>
          )}
        </CardContent>
      </Card>
      <div className="space-y-4">
      {d && <Cta titulo="Esa factura la leyó una IA en segundos" texto="Sin teclear nada y con los importes validados. Imagina lo mismo con todas las facturas, pedidos o albaranes de tu empresa." />}
      <Traza pasos={pasos} pendiente={cargando ? "n8n está leyendo la factura… (15-20 s)" : undefined} vacio="Sube una factura o usa la de ejemplo y verás los pasos reales del flujo."
        nota="Real: n8n extrae el texto del PDF, la IA local lo estructura y se comprueba que los importes cuadren." />
      <Ahorro tarea="Facturas a registrar" unidad="factura" volumen={150} minutos={4} />
      </div>
    </div>
  );
}

function Contacto({ icono: Icono, titulo, texto, boton, href, nota, insignia, puntos, externo }: { icono: LucideIcon; titulo: string; texto: string; boton: string; href: string; nota: string; insignia: string; puntos: string[]; externo?: boolean }) {
  return (
    <Card className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl shadow-xl shadow-blue-900/10">
      <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-400/25 to-transparent blur-2xl" />
      <CardContent className="relative flex flex-col items-center gap-4 px-6 py-12 text-center sm:px-14">
        <span className="relative grid size-20 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-3xl bg-primary/20" />
          <span className="relative grid size-20 place-items-center rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-primary/40"><Icono className="size-9" /></span>
        </span>
        <Badge variant="secondary" className="rounded-full px-3 py-1">{insignia}</Badge>
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{titulo}</h3>
        <p className="max-w-lg leading-relaxed text-muted-foreground">{texto}</p>
        <ul className="grid w-full max-w-md gap-2 text-left text-sm">
          {puntos.map((p) => <li key={p} className="flex items-center gap-2.5 rounded-xl bg-muted/50 px-3.5 py-2.5"><CheckCircle2 className="size-4 shrink-0 text-emerald-600" />{p}</li>)}
        </ul>
        <Button size="lg" nativeButton={false} className="mt-2 h-13 rounded-2xl px-8 text-base shadow-lg shadow-primary/30" render={<a href={href} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})} />}>{boton}</Button>
        <p className="text-xs text-muted-foreground">{nota}</p>
      </CardContent>
    </Card>
  );
}

export default function Demos() {
  const [modo, setModo] = useState("bot");
  const [neg, setNeg] = useState<string>(NEGOCIOS[0].id);
  const n = NEGOCIOS.find((x) => x.id === neg) ?? NEGOCIOS[0];
  return (
    <div className="pb-tema space-y-6">
      <Tabs value={modo} onValueChange={(v) => setModo(String(v))} className="gap-6">
        <TabsList className="!h-auto w-full grid-cols-2 gap-1.5 rounded-2xl bg-white p-1.5 shadow-md shadow-blue-900/5 ring-1 ring-foreground/10 max-sm:grid sm:w-fit">
          <TabsTrigger value="bot" className="!h-11 flex-none gap-2 rounded-xl px-5 text-sm font-semibold data-active:bg-primary data-active:text-primary-foreground data-active:shadow-md data-active:shadow-primary/30"><MessageCircle /> Bot con IA</TabsTrigger>
          <TabsTrigger value="facturas" className="!h-11 flex-none gap-2 rounded-xl px-5 text-sm font-semibold data-active:bg-primary data-active:text-primary-foreground data-active:shadow-md data-active:shadow-primary/30"><Receipt /> Facturas con IA</TabsTrigger>
          <TabsTrigger value="llamada" className="!h-11 flex-none gap-2 rounded-xl px-5 text-sm font-semibold data-active:bg-primary data-active:text-primary-foreground data-active:shadow-md data-active:shadow-primary/30"><Phone /> Llamada con IA</TabsTrigger>
          <TabsTrigger value="ig" className="!h-11 flex-none gap-2 rounded-xl px-5 text-sm font-semibold data-active:bg-primary data-active:text-primary-foreground data-active:shadow-md data-active:shadow-primary/30"><Camera /> Instagram</TabsTrigger>
        </TabsList>

        <TabsContent value="bot" className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {NEGOCIOS.map((x) => {
              const I = ICONO_NEGOCIO[x.id];
              return (
                <button key={x.id} onClick={() => setNeg(x.id)} aria-pressed={neg === x.id}
                  className={`group relative flex items-center gap-3.5 rounded-2xl bg-card p-4 text-left ring-1 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-900/10 ${neg === x.id ? "bg-gradient-to-br from-blue-50 to-card shadow-lg shadow-blue-900/10 ring-2 ring-primary" : "ring-foreground/10"}`}>
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl transition-colors ${neg === x.id ? "bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-md shadow-primary/30" : "bg-muted text-foreground group-hover:bg-primary/10 group-hover:text-primary"}`}><I className="size-5" /></span>
                  <span className="flex-1"><span className="block font-semibold">{x.nombre}</span><span className="block text-xs text-muted-foreground">{x.resumen}</span></span>{neg === x.id && <CheckCircle2 className="size-5 shrink-0 text-primary" />}
                </button>
              );
            })}
          </div>
          <Chat neg={n} />
        </TabsContent>
        <TabsContent value="facturas"><Facturas /></TabsContent>
        <TabsContent value="llamada">
          <Contacto icono={PhoneCall} insignia="Funciona 24 h" titulo="Habla con una IA de verdad"
            texto="Este número lo atiende un agente de voz con IA: contesta, entiende lo que le pides y puede agendarte una reunión o pasarte con una persona."
            puntos={["Contesta al momento, sin esperas", "Entiende lo que le pides y responde con voz natural", "Puede agendarte una reunión o pasarte con una persona"]} boton="Llamar al +34 910 05 40 12" href="tel:+34910054012" nota="Es una llamada normal a un número de Madrid." />
        </TabsContent>
        <TabsContent value="ig">
          <Contacto icono={Camera} insignia="Responde al instante" titulo="Recibe un mensaje automático en Instagram"
            texto="Escribe por mensaje directo a @n8nlabs la palabra PRUEBA y un bot te guiará paso a paso. También responde si comentas esa palabra en nuestros reels."
            puntos={["Escribes PRUEBA por mensaje directo", "El bot te guía paso a paso", "También responde a comentarios en los reels"]} boton="Abrir Instagram y escribir PRUEBA" href="https://ig.me/m/n8nlabs" externo nota="Lo contesta un flujo de n8n con IA, igual que el resto de demos." />
        </TabsContent>
      </Tabs>
    </div>
  );
}
