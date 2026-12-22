// Precios del configurador de «¿Encaja tu negocio?». Implantación = pago único, sin IVA. Mantenimiento = mensual y opcional (el primer mes va incluido).
// Están en el mismo catálogo interno de Kelatos; si se cambian allí, hay que cambiarlos aquí.

export interface Automatizacion { id: string; nombre: string; que: string; precio: number; mant: number; grupo: string }

export const GRUPOS = ["Atención y mensajes", "Ventas", "Facturación y cobros", "Control y reseñas"] as const;

export const AUTOMATIZACIONES: Automatizacion[] = [
  { id: "wa", grupo: GRUPOS[0], nombre: "Bot de WhatsApp 24 h", que: "Responde dudas, precios y horarios a cualquier hora y recoge los datos del cliente", precio: 750, mant: 50 },
  { id: "rrss", grupo: GRUPOS[0], nombre: "Respuesta en Instagram y Facebook", que: "Contesta mensajes y comentarios de tus redes", precio: 400, mant: 30 },
  { id: "chat", grupo: GRUPOS[0], nombre: "Chat con IA en tu web", que: "Atiende a los visitantes y capta sus datos", precio: 400, mant: 30 },
  { id: "voz", grupo: GRUPOS[0], nombre: "Agente de voz que atiende llamadas", que: "Coge el teléfono, resuelve o pasa a una persona", precio: 1500, mant: 90 },
  { id: "correo", grupo: GRUPOS[0], nombre: "Correos clasificados y respondidos con IA", que: "Ordena la bandeja y redacta respuestas con la información de tu negocio", precio: 750, mant: 50 },
  { id: "crm", grupo: GRUPOS[1], nombre: "Leads directos al CRM", que: "Cada formulario o mensaje crea su ficha de cliente solo", precio: 200, mant: 15 },
  { id: "cualif", grupo: GRUPOS[1], nombre: "Puntuación de leads", que: "Te dice quién está más interesado y a quién llamar primero", precio: 400, mant: 30 },
  { id: "presu", grupo: GRUPOS[1], nombre: "Presupuestos automáticos en PDF", que: "Genera y envía el presupuesto con tus precios", precio: 750, mant: 50 },
  { id: "segui", grupo: GRUPOS[1], nombre: "Seguimiento de presupuestos", que: "Recordatorios al cliente hasta que acepta o caduca", precio: 400, mant: 30 },
  { id: "reservas", grupo: GRUPOS[1], nombre: "Reservas y citas por WhatsApp o web", que: "El cliente elige hueco y queda en tu calendario", precio: 400, mant: 30 },
  { id: "recordcita", grupo: GRUPOS[1], nombre: "Recordatorios y confirmación de citas", que: "Avisa antes de la cita y pide confirmar", precio: 200, mant: 15 },
  { id: "react", grupo: GRUPOS[1], nombre: "Reactivación de clientes inactivos", que: "Escribe a quien lleva meses sin comprar", precio: 400, mant: 30 },
  { id: "factura", grupo: GRUPOS[2], nombre: "Facturas automáticas", que: "Se emiten y se envían solas al cerrar el servicio", precio: 750, mant: 50 },
  { id: "recpago", grupo: GRUPOS[2], nombre: "Recordatorios de pago", que: "Avisa al cliente con un enlace para pagar", precio: 200, mant: 15 },
  { id: "impagos", grupo: GRUPOS[2], nombre: "Seguimiento de impagos", que: "Escala los avisos hasta que cobras", precio: 400, mant: 30 },
  { id: "lectura", grupo: GRUPOS[2], nombre: "Lectura de facturas y tickets con IA", que: "Saca proveedor, importes e IVA de una foto o PDF", precio: 750, mant: 50 },
  { id: "gestoria", grupo: GRUPOS[2], nombre: "Envío de documentos a la gestoría", que: "Paquete mensual de facturas sin que lo prepares", precio: 200, mant: 15 },
  { id: "informe", grupo: GRUPOS[3], nombre: "Informe semanal automático", que: "Te llega cada lunes con las cifras clave", precio: 200, mant: 15 },
  { id: "panel", grupo: GRUPOS[3], nombre: "Panel de ventas y cobros", que: "Tu negocio de un vistazo, en tiempo real", precio: 750, mant: 50 },
  { id: "resenas", grupo: GRUPOS[3], nombre: "Petición de reseñas en Google", que: "Pide opinión tras cada servicio y avisa si es mala", precio: 200, mant: 15 },
];

/** Lo que se activa de entrada según lo que la persona dijo que quiere automatizar primero. */
export const PREACTIVADAS: Record<string, string[]> = {
  whatsapp: ["wa", "crm"],
  ventas: ["crm", "cualif", "presu", "segui"],
  facturacion: ["factura", "recpago"],
  otro: [],
};

export const ENTREGA = "7–14 días";
export const CAL = "https://cal.com/n8n-automatizaciones/30min";
