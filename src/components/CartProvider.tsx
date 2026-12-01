"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { type Line, lineKey, totals } from "@/lib/order";

type Add = { itemId: string; qty?: number; note?: string };
type Ctx = {
  lines: Line[];
  add: (a: Add | Add[]) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  bump: number;
  totals: ReturnType<typeof totals>;
};

const C = createContext<Ctx | null>(null);
const KEY = "hambre:comanda:v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, ready]);

  const add = useCallback((a: Add | Add[]) => {
    const list = Array.isArray(a) ? a : [a];
    setLines((prev) => {
      const next = [...prev];
      for (const i of list) {
        const key = lineKey(i.itemId, i.note);
        const f = next.findIndex((l) => l.key === key);
        if (f >= 0) next[f] = { ...next[f], qty: next[f].qty + (i.qty || 1) };
        else next.push({ key, itemId: i.itemId, qty: i.qty || 1, note: i.note?.trim() || undefined });
      }
      return next;
    });
    setBump(Date.now());
  }, []);

  const setQty = useCallback(
    (key: string, qty: number) =>
      setLines((p) => (qty <= 0 ? p.filter((l) => l.key !== key) : p.map((l) => (l.key === key ? { ...l, qty } : l)))),
    [],
  );
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, add, setQty, clear, open, setOpen, bump, totals: totals(lines) }),
    [lines, add, setQty, clear, open, bump],
  );
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useCart() {
  const c = useContext(C);
  if (!c) throw new Error("useCart fuera de CartProvider");
  return c;
}
