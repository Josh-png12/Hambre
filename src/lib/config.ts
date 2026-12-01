/**
 * Datos de la marca. CAMBIAR LOS PLACEHOLDERS antes de publicar:
 * cada sede tiene su propio WhatsApp para que el pedido le llegue a la cocina correcta.
 */
export type Sede = {
  id: string;
  name: string;
  address: string;
  whatsapp: string; // formato internacional sin "+", ej: 573001234567
  mapsQuery?: string; // texto para buscar en Google Maps; si no hay, usa la dirección
};

export const brand = {
  name: "Hambre",
  description: "Arepas rellenas de la calle: cerdo, pollo, chivo y res, hechas al momento. Pide por WhatsApp a la sede más cercana.",
  city: "Riohacha", // PLACEHOLDER: confirmar ciudad
  instagram: "", // PLACEHOLDER: usuario de Instagram sin @ (vacío = no se muestra)
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://hambre.co",
  fulfillment: { pickup: true, delivery: true }, // confirmar si hacen domicilios
};

export const sedes: Sede[] = [
  { id: "sede-1", name: "Sede 1", address: "Dirección de la sede 1", whatsapp: "570000000000" },
  { id: "sede-2", name: "Sede 2", address: "Dirección de la sede 2", whatsapp: "570000000000" },
  { id: "sede-3", name: "Sede 3", address: "Dirección de la sede 3", whatsapp: "570000000000" },
];

export const credit = { name: "DeepSun Studio", url: "https://deepsunstudio.com" };
