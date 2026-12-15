export const SERVICES_UPDATED = "2026-12-15";

export const services = [
  { id: "sistemas-de-gestion", path: "/sistemas-de-gestion" },
  { id: "bots-con-ia", path: "/bots-con-ia" },
  { id: "webs-y-catalogos", path: "/webs-y-catalogos" },
  { id: "integraciones", path: "/integraciones" },
  { id: "productos-digitales", path: "/productos-digitales" },
] as const satisfies readonly { id: string; path: string }[];

type ServiceEntry = (typeof services)[number];

export type ServicePageId = ServiceEntry["id"];

export function getService(id: ServicePageId) {
  return services.find((service) => service.id === id) as ServiceEntry;
}
