// Configuración de las demos de /probar (reales: hablan con flujos de n8n que usan IA).
export type Negocio = { id: "clinica" | "inmobiliaria" | "taller"; nombre: string; negocio: string; icono: string; resumen: string; saludo: string; arranques: string[]; menu: string[] };

export const NEGOCIOS: Negocio[] = [
  { id: "clinica", nombre: "Clínica dental", negocio: "Clínica Sonrisa (demo)", icono: "🦷", resumen: "Reserva citas y resuelve dudas.",
    saludo: "¡Hola! 👋 Soy el asistente de Clínica Sonrisa. ¿En qué te ayudo?", arranques: ["📅 Quiero una cita para una limpieza", "💶 ¿Cuánto cuesta la ortodoncia?", "😟 Me duele una muela"], menu: ["📅 Pedir cita", "💶 Precios", "📍 Dónde estáis"] },
  { id: "inmobiliaria", nombre: "Inmobiliaria", negocio: "Inmobiliaria Horizonte (demo)", icono: "🏠", resumen: "Cualifica al cliente y agenda visitas.",
    saludo: "¡Hola! 👋 Soy el asistente de Inmobiliaria Horizonte. ¿Qué estás buscando?", arranques: ["🏠 Busco un piso para comprar en el centro", "🔑 Quiero alquilar algo cerca del metro", "💰 Quiero vender mi vivienda"], menu: ["🏠 Comprar", "🔑 Alquilar", "💰 Vender"] },
  { id: "taller", nombre: "Taller mecánico", negocio: "Taller Motor (demo)", icono: "🔧", resumen: "Presupuestos orientativos y citas.",
    saludo: "¡Hola! 👋 Soy el asistente de Taller Motor. ¿Qué necesitas?", arranques: ["🛠️ Me suenan los frenos, ¿cuánto cuesta?", "🛢️ Quiero cambiar el aceite", "📅 Necesito cita para revisión"], menu: ["📅 Pedir cita", "💶 Tarifas", "🛠️ Otro problema"] },
];

export const FACTURA_EJEMPLO = `FACTURA Nº 2026/0457
Suministros Norte S.L. · CIF B12345678
C/ Mayor 12, 28001 Madrid
Fecha: 14/12/2026
Cliente: Taller Motor S.L.

Pastillas de freno  2 x 120,00 = 240,00 €
Filtros de aceite   4 x  43,00 = 172,00 €

Base imponible: 412,00 €
IVA 21 %: 86,52 €
TOTAL: 498,52 €`;

export const ACCIONES: Record<string, string> = {
  cita: "📅 Cita detectada → en tu empresa se crea en el calendario",
  visita: "🏠 Visita detectada → en tu empresa se agenda y se avisa al agente",
  presupuesto: "🧮 Presupuesto pedido → en tu empresa se registra y se avisa al mecánico",
  urgencia: "🚨 Urgencia detectada → en tu empresa se avisa al doctor de guardia",
  captacion: "🏷️ Propietario captado → en tu empresa se crea en el CRM",
};
