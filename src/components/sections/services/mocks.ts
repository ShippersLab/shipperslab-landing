export type Locale = "es" | "en";

type StatusRow = { label: string; status: string };
type SyncRow = { source: string; result: string };

type MockCopy = {
  systems: { title: string; rows: StatusRow[] };
  presence: { badge: string; day: string; time: string; action: string };
  bots: { question: string; answer: string; footer: string };
  integrations: { title: string; rows: SyncRow[] };
};

export const MOCKS: Record<Locale, MockCopy> = {
  es: {
    systems: {
      title: "Stock al día",
      rows: [
        { label: "Pedido #1042", status: "Listo para enviar" },
        { label: "Caja del día", status: "Cerrada" },
        { label: "Turno 16:30", status: "Confirmado" },
      ],
    },
    presence: {
      badge: "Reserva confirmada",
      day: "Jue 18",
      time: "18:30",
      action: "Agregar al calendario",
    },
    bots: {
      question: "¿Tienen turno mañana?",
      answer: "Sí, a las 10 o a las 16. ¿Cuál te reservo?",
      footer: "Respondido al instante",
    },
    integrations: {
      title: "Sincronizado",
      rows: [
        { source: "WhatsApp", result: "Pedido cargado" },
        { source: "Planilla", result: "Actualizada" },
        { source: "Factura", result: "Emitida" },
      ],
    },
  },
  en: {
    systems: {
      title: "Stock up to date",
      rows: [
        { label: "Order #1042", status: "Ready to ship" },
        { label: "Daily cash", status: "Closed" },
        { label: "Slot 4:30 PM", status: "Confirmed" },
      ],
    },
    presence: {
      badge: "Booking confirmed",
      day: "Thu 18",
      time: "6:30 PM",
      action: "Add to calendar",
    },
    bots: {
      question: "Do you have a slot tomorrow?",
      answer: "Yes, at 10 AM or 4 PM. Which one should I book?",
      footer: "Answered instantly",
    },
    integrations: {
      title: "Synced",
      rows: [
        { source: "WhatsApp", result: "Order created" },
        { source: "Spreadsheet", result: "Updated" },
        { source: "Invoice", result: "Issued" },
      ],
    },
  },
};

export const SERVICE_IMAGES: Record<string, string> = {
  systems: "/images/services/puerto-lines.webp",
  presence: "/images/services/carretera-lines.webp",
  bots: "/images/services/bandera-lines.webp",
  integrations: "/images/services/puente-lines.webp",
};
