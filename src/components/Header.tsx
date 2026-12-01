"use client";

import { useAnimationControls } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { cargarComanda } from "@/lib/cargar";
import { cop } from "@/lib/order";

export function ComandaButton({ floating = false }: { floating?: boolean }) {
  const { totals, setOpen, bump } = useCart();
  const ctl = useAnimationControls();
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  useEffect(() => {
    if (bump) ctl.start({ rotate: [0, -8, 6, -3, 0], scale: [1, 1.15, 1], transition: { duration: 0.45 } });
  }, [bump, ctl]);
  const n = montado ? totals.count : 0;

  if (floating) {
    if (!n) return null;
    return (
      <m.button
        animate={ctl}
        onClick={() => setOpen(true)}
        onPointerEnter={cargarComanda}
        onFocus={cargarComanda}
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-between rounded-xl border-[3px] border-asfalto bg-mostaza py-3 pl-4 pr-3 font-cond text-xl font-bold uppercase text-asfalto shadow-[5px_5px_0_var(--color-aji)] md:hidden"
      >
        <span>Ver comanda ({n})</span>
        <span className="rounded-md bg-asfalto px-3 py-1 text-mostaza">{cop(totals.total)}</span>
      </m.button>
    );
  }
  return (
    <m.button
      animate={ctl}
      onClick={() => setOpen(true)}
      onPointerEnter={cargarComanda}
      onFocus={cargarComanda}
      aria-label={`Abrir comanda, ${n} arepas`}
      className="flex items-center gap-2 rounded-lg border-2 border-mostaza px-3 py-1.5 font-cond text-lg font-bold uppercase tracking-wide text-mostaza transition-colors hover:bg-mostaza hover:text-asfalto"
    >
      Comanda
      {n > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-aji px-1.5 text-sm text-hueso">{n}</span>}
    </m.button>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-mostaza/20 bg-asfalto/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 md:px-8">
        <a href="#inicio" className="font-rotulo text-2xl text-mostaza sombra-aji" aria-label="Hambre, inicio">
          HAMBRE
        </a>
        <nav aria-label="Principal" className="hidden gap-7 font-cond text-lg font-semibold uppercase tracking-wide text-hueso/80 md:flex">
          <a href="#carta" className="hover:text-mostaza">La carta</a>
          <a href="#hambrometro" className="hover:text-mostaza">Hambrómetro</a>
          <a href="#sedes" className="hover:text-mostaza">Sedes</a>
        </nav>
        <ComandaButton />
      </div>
    </header>
  );
}
