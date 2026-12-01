"use client";

import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import ArepaArt from "./Arepa";
import { useCart } from "./CartProvider";
import type { Arepa } from "@/lib/menu";
import { cop } from "@/lib/order";
import { useDialogo } from "@/lib/useDialogo";

export default function Sheet({ a, onClose }: { a: Arepa; onClose: () => void }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const ref = useRef<HTMLButtonElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  useDialogo(caja, true);
  useEffect(() => {
    ref.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div ref={caja} className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-labelledby="sheet-t">
      <m.button
        tabIndex={-1}
        aria-label="Cerrar"
        className="absolute inset-0 bg-black/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <m.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="grano relative max-h-[94dvh] w-full overflow-y-auto rounded-t-2xl border-t-4 border-mostaza bg-carbon px-5 pb-6 pt-3 md:max-w-lg md:rounded-2xl md:border-4"
      >
        <button ref={ref} onClick={onClose} aria-label="Cerrar" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center text-3xl text-humo hover:text-hueso">
          ×
        </button>
        <m.div initial={{ scale: 0.7, rotate: -8 }} animate={{ scale: 1, rotate: -3 }} transition={{ type: "spring", damping: 12 }}>
          <ArepaArt id={a.id} toppings={a.toppings} steam className="mx-auto w-[88%]" />
        </m.div>
        <p className="font-cond text-lg font-bold text-aji">#{a.n}</p>
        <h3 id="sheet-t" className="brocha text-[2.6rem] uppercase text-mostaza">
          {a.name}
        </h3>
        <p className="mt-1 text-lg text-hueso/85">{a.desc}</p>

        <label className="mt-5 block">
          <span className="font-cond text-lg font-semibold uppercase tracking-wide">¿Alguna indicación?</span>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Sin cebolla, salsas aparte…"
            className="mt-1.5 w-full rounded-lg border-2 border-hueso/20 bg-asfalto px-4 py-3 placeholder:text-humo/60 focus:border-mostaza focus:outline-none"
          />
        </label>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex items-center rounded-lg border-2 border-hueso/25">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center text-2xl" aria-label="Quitar una">
              −
            </button>
            <span className="w-7 text-center font-rotulo text-xl" aria-live="polite">
              {qty}
            </span>
            <button onClick={() => setQty((q) => q + 1)} className="grid h-12 w-12 place-items-center text-2xl" aria-label="Agregar una">
              +
            </button>
          </div>
          <button
            onClick={() => {
              add({ itemId: a.id, qty, note });
              onClose();
            }}
            className="flex h-12 flex-1 items-center justify-between rounded-lg border-[3px] border-asfalto bg-mostaza px-4 font-cond text-xl font-bold uppercase text-asfalto shadow-[4px_4px_0_var(--color-aji)] active:translate-y-0.5"
          >
            <span>A la comanda</span>
            <span>{cop(a.price * qty)}</span>
          </button>
        </div>
      </m.div>
    </div>
  );
}
