"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import ArepaArt from "./Arepa";
import { useCart } from "./CartProvider";
import { arepas, type Arepa } from "@/lib/menu";
import { cop } from "@/lib/order";
import { cargarSheet } from "@/lib/cargar";

const Sheet = dynamic(cargarSheet, { ssr: false });

function Row({ a, onOpen, onHover }: { a: Arepa; onOpen: () => void; onHover: () => void }) {
  const { add } = useCart();
  const [ok, setOk] = useState(false);
  return (
    <li onMouseEnter={onHover} onFocus={onHover} onPointerEnter={cargarSheet} className="flex items-center gap-3 border-b-2 border-dashed border-mostaza/25 py-4 md:gap-5">
      <button onClick={onOpen} onPointerDown={cargarSheet} className="w-20 shrink-0 md:hidden" aria-label={`Ver ${a.name}`} tabIndex={-1}>
        <ArepaArt id={a.id} toppings={a.toppings} detail="low" className="w-full" />
      </button>
      <span aria-hidden="true" className="hidden w-12 shrink-0 brocha text-[2.6rem] text-mostaza md:block">
        {a.n}.
      </span>
      <button onClick={onOpen} onFocus={cargarSheet} className="group min-w-0 flex-1 text-left" aria-haspopup="dialog">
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
          <m.span key={ok ? "ok" : "mas"} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}>
            {ok ? "✓" : "+"}
          </m.span>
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
                <m.div
                  key={hover.id}
                  initial={{ y: -40, rotate: -12, opacity: 0 }}
                  animate={{ y: 0, rotate: -4, opacity: 1 }}
                  exit={{ y: 30, rotate: 6, opacity: 0 }}
                  transition={{ type: "spring", damping: 14, stiffness: 200 }}
                >
                  <ArepaArt id={hover.id} toppings={hover.toppings} steam className="w-full" title={`${hover.name}: ${hover.desc}`} />
                </m.div>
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
