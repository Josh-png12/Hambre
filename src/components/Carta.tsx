"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import ArepaArt from "./Arepa";
import { useCart } from "./CartProvider";
import { arepas, type Arepa } from "@/lib/menu";
import { cop } from "@/lib/order";

function Sheet({ a, onClose }: { a: Arepa; onClose: () => void }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const ref = useRef<HTMLButtonElement>(null);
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
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-labelledby="sheet-t">
      <motion.button
        tabIndex={-1}
        aria-label="Cerrar"
        className="absolute inset-0 bg-black/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="grano relative max-h-[94dvh] w-full overflow-y-auto rounded-t-2xl border-t-4 border-mostaza bg-carbon px-5 pb-6 pt-3 md:max-w-lg md:rounded-2xl md:border-4"
      >
        <button ref={ref} onClick={onClose} aria-label="Cerrar" className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center text-3xl text-humo hover:text-hueso">
          ×
        </button>
        <motion.div initial={{ scale: 0.7, rotate: -8 }} animate={{ scale: 1, rotate: -3 }} transition={{ type: "spring", damping: 12 }}>
          <ArepaArt id={a.id} toppings={a.toppings} steam className="mx-auto w-[88%]" />
        </motion.div>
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
      </motion.div>
    </div>
  );
}

function Row({ a, onOpen, onHover }: { a: Arepa; onOpen: () => void; onHover: () => void }) {
  const { add } = useCart();
  const [ok, setOk] = useState(false);
  return (
    <li onMouseEnter={onHover} onFocus={onHover} className="flex items-center gap-3 border-b-2 border-dashed border-mostaza/25 py-4 md:gap-5">
      <button onClick={onOpen} className="w-20 shrink-0 md:hidden" aria-label={`Ver ${a.name}`} tabIndex={-1}>
        <ArepaArt id={a.id} toppings={a.toppings} className="w-full" />
      </button>
      <span aria-hidden="true" className="hidden w-12 shrink-0 brocha text-[2.6rem] text-mostaza md:block">
        {a.n}.
      </span>
      <button onClick={onOpen} className="group min-w-0 flex-1 text-left" aria-haspopup="dialog">
        <span className="flex items-baseline gap-2">
          <span className="brocha text-[1.75rem] uppercase text-mostaza group-hover:text-hueso md:text-[2.3rem]">{a.name}</span>
          <span className="puntos-mostaza hidden md:block" aria-hidden="true" />
        </span>
        <span className="mt-0.5 block text-[0.98rem] leading-snug text-hueso/80 md:text-lg">{a.desc}</span>
      </button>
      <span className="pincelada shrink-0 brocha text-[1.6rem] text-mostaza md:text-[2.2rem]">{cop(a.price)}</span>
      <button
        onClick={() => {
          add({ itemId: a.id });
          setOk(true);
          setTimeout(() => setOk(false), 1200);
        }}
        aria-label={`Agregar ${a.name} a la comanda`}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg border-[3px] font-rotulo text-xl transition-colors ${
          ok ? "border-aji bg-aji text-hueso" : "border-mostaza text-mostaza hover:bg-mostaza hover:text-asfalto"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={ok ? "ok" : "mas"} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}>
            {ok ? "✓" : "+"}
          </motion.span>
        </AnimatePresence>
      </button>
    </li>
  );
}

export default function Carta() {
  const [hover, setHover] = useState(arepas[0]);
  const [open, setOpen] = useState<Arepa | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="carta" aria-labelledby="carta-t" className="grano relative border-t-4 border-aji bg-asfalto">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
        <h2 id="carta-t" className="font-rotulo text-[3.2rem] leading-none text-hueso md:text-[5rem]">
          La carta
        </h2>
        <p className="mt-3 max-w-[46ch] text-lg text-humo">Toca una arepa para verla de cerca, o el + para echarla de una a la comanda.</p>

        <div className="mt-8 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
          {/* Vitrina caliente: la arepa que estás mirando */}
          <div className="hidden md:block">
            <div className="sticky top-24">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={hover.id}
                  initial={{ y: -40, rotate: -12, opacity: 0 }}
                  animate={{ y: 0, rotate: -4, opacity: 1 }}
                  exit={{ y: 30, rotate: 6, opacity: 0 }}
                  transition={{ type: "spring", damping: 14, stiffness: 200 }}
                >
                  <ArepaArt id={hover.id} toppings={hover.toppings} steam className="w-full" title={`${hover.name}: ${hover.desc}`} />
                </motion.div>
              </AnimatePresence>
              <p className="mt-2 text-center brocha text-[2rem] uppercase text-mostaza">
                #{hover.n} {hover.name}
              </p>
            </div>
          </div>

          <ol className="list-none">
            {arepas.map((a) => (
              <Row key={a.id} a={a} onOpen={() => setOpen(a)} onHover={() => setHover(a)} />
            ))}
          </ol>
        </div>
      </div>
      <AnimatePresence>{open && <Sheet key={open.id} a={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
