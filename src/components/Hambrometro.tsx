"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import ArepaArt from "./Arepa";
import { useCart } from "./CartProvider";
import { byId, niveles } from "@/lib/menu";
import { cop } from "@/lib/order";

export default function Hambrometro() {
  const { add } = useCart();
  const [lvl, setLvl] = useState(2);
  const [ok, setOk] = useState(false);
  const n = niveles[lvl];
  const picks = n.pick.map((id) => byId[id]);
  const total = picks.reduce((s, a) => s + a.price, 0);

  return (
    <section id="hambrometro" aria-labelledby="hm-t" className="diferida relative overflow-hidden bg-aji-fondo text-asfalto [--alto:1100px] md:[--alto:720px]">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:gap-12 md:px-8 md:py-20">
        <div>
          <h2 id="hm-t" className="font-rotulo text-[2.8rem] leading-[0.95] md:text-[4.2rem]">
            ¿Cuánta hambre tienes?
          </h2>
          <p className="mt-3 max-w-[40ch] text-lg font-medium">Mueve la barra y te decimos qué pedir. Sin pensarlo mucho.</p>

          <div className="mt-8">
            <input
              type="range"
              min={0}
              max={niveles.length - 1}
              step={1}
              value={lvl}
              onChange={(e) => setLvl(+e.target.value)}
              aria-label="Nivel de hambre"
              aria-valuetext={n.label}
              className="hambre-range w-full"
            />
            <div className="mt-2 flex justify-between font-cond text-sm font-bold uppercase" aria-hidden="true">
              <span>Antojito</span>
              <span>Me como la calle</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <m.div key={lvl} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.18 }}>
              <p className="mt-8 brocha text-[3rem] uppercase text-mostaza [text-shadow:3px_3px_0_var(--color-asfalto)] md:text-[3.6rem]">{n.label}</p>
              <p className="text-lg font-medium">{n.line}</p>
              <ul className="mt-4 space-y-1 font-cond text-xl font-bold uppercase">
                {picks.map((a, i) => (
                  <li key={i}>
                    1 × #{a.n} {a.name} <span className="font-medium normal-case">({cop(a.price)})</span>
                  </li>
                ))}
              </ul>
            </m.div>
          </AnimatePresence>

          <button
            onClick={() => {
              add(picks.map((a) => ({ itemId: a.id })));
              setOk(true);
              setTimeout(() => setOk(false), 1400);
            }}
            className="mt-6 rounded-xl border-[3px] border-asfalto bg-mostaza px-6 py-3 font-cond text-xl font-bold uppercase shadow-[5px_5px_0_var(--color-asfalto)] active:translate-y-0.5 active:shadow-[2px_2px_0_var(--color-asfalto)]"
          >
            {ok ? "¡Listo, a la comanda!" : `Pedir esto, ${cop(total)}`}
          </button>
        </div>

        {/* Las arepas se apilan según el hambre */}
        <div className="relative flex min-h-[300px] items-end justify-center md:min-h-[420px]">
          <AnimatePresence>
            {picks.map((a, i) => (
              <m.div
                key={`${a.id}-${i}`}
                initial={{ y: -260, rotate: i % 2 ? 14 : -14, opacity: 0 }}
                animate={{ y: 0, rotate: [-5, 4, -3][i], opacity: 1 }}
                exit={{ y: 80, opacity: 0, transition: { duration: 0.2 } }}
                transition={{ type: "spring", damping: 13, stiffness: 160, delay: i * 0.08 }}
                className="absolute w-[78%] md:w-[82%]"
                style={{ bottom: `${i * 22}%`, zIndex: i, left: `${[11, 4, 16][i]}%` }}
              >
                <ArepaArt id={a.id} toppings={a.toppings} steam={i === picks.length - 1} className="w-full drop-shadow-[6px_6px_0_rgba(23,17,13,.35)]" />
              </m.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
