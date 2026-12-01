import { byId } from "./menu";
import type { Sede } from "./config";

export type Line = { key: string; itemId: string; qty: number; note?: string };

export const cop = (n: number) => "$" + Math.round(n).toLocaleString("es-CO").replace(/,/g, ".");

export const lineKey = (itemId: string, note?: string) => `${itemId}|${(note || "").trim().toLowerCase()}`;

export function totals(lines: Line[]) {
  return lines.reduce(
    (t, l) => ({ count: t.count + l.qty, total: t.total + (byId[l.itemId]?.price ?? 0) * l.qty }),
    { count: 0, total: 0 },
  );
}

export type Checkout = { name: string; sede: Sede; mode: "pickup" | "delivery"; address: string; notes: string };

export function orderMessage(lines: Line[], c: Checkout) {
  const { total } = totals(lines);
  const rows = lines.map((l) => {
    const a = byId[l.itemId];
    return `• ${l.qty} x #${a.n} ${a.name}${l.note ? ` (${l.note})` : ""} — ${cop(a.price * l.qty)}`;
  });
  return [
    `¡Quiubo, Hambre! 🔥 Pedido para ${c.sede.name}:`,
    ``,
    ...rows,
    ``,
    `TOTAL: ${cop(total)}`,
    ``,
    `A nombre de: ${c.name.trim()}`,
    c.mode === "pickup" ? `Paso a recogerlo` : `Domicilio a: ${c.address.trim()}`,
    c.notes.trim() ? `Nota: ${c.notes.trim()}` : "",
    ``,
    `(Pedido hecho desde la web)`,
  ]
    .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
    .join("\n");
}

export const waLink = (phone: string, text: string) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
