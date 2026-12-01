"use client";

import * as m from "motion/react-m";
import { useCallback, useEffect, useState } from "react";
import ArepaArt from "./Arepa";
import { byId } from "@/lib/menu";

/**
 * Animación de inicio: "la arepa sale de la plancha". 2.2 s, una vez por sesión.
 * Es un overlay: la página se renderiza completa por debajo.
 * El script de layout.tsx lo apaga antes de pintar si ya se vio o si se pidió menos movimiento.
 */

const KEY = "hambre:splash";
const SALIDA = 1.7; // segundo en que sube la persiana
const arepa = byId["endiablada"];

const chispas = [
  { x: -90, y: -46, r: -50 },
  { x: 4, y: -78, r: 4 },
  { x: 92, y: -52, r: 55 },
];

export default function Splash() {
  const [fuera, setFuera] = useState(false);
  const [salto, setSalto] = useState(false);

  const terminar = useCallback(() => {
    document.documentElement.dataset.ready = "1";
    setFuera(true);
  }, []);
  const saltar = useCallback(() => setSalto(true), []);

  useEffect(() => {
    if (document.documentElement.dataset.splash === "off") return terminar();
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    // Si la parte diferida de motion no llega (red caída), no dejar la página tapada
    const respaldo = setTimeout(terminar, 6000);
    return () => clearTimeout(respaldo);
  }, [terminar]);

  useEffect(() => {
    if (fuera || document.documentElement.dataset.splash === "off") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && saltar();
    document.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", k);
    };
  }, [fuera, saltar]);

  if (fuera) return null;

  return (
    <m.div
      id="splash"
      className="fixed inset-0 z-[60]"
      onClick={saltar}
      initial={{ transform: "translateY(0%)" }}
      // -101% al saltar: un destino distinto obliga a reemplazar la animación con retraso
      animate={salto ? { transform: "translateY(-101%)" } : { transform: "translateY(-100%)" }}
      transition={salto ? { duration: 0.2, ease: "easeIn" } : { delay: SALIDA, duration: 0.5, ease: [0.6, 0, 0.8, 0.4] }}
      onAnimationComplete={terminar}
    >
      <div aria-hidden="true" className="grano absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-asfalto">
        <div className="relative w-[78vw] max-w-sm">
          {/* plancha caliente */}
          <m.div
            className="absolute -left-[6%] -right-[6%] top-[89%] h-4 rounded-md border-t-2 border-hueso/20 bg-black shadow-[0_10px_34px_6px_var(--color-aji)]"
            initial={{ opacity: 0, transform: "scaleX(0.6)" }}
            animate={{ opacity: 1, transform: "scaleX(1)" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
          {/* mitad de abajo, con rebote */}
          <m.div
            className="relative"
            initial={{ transform: "translateY(-70vh)", opacity: 0 }}
            animate={{ transform: ["translateY(-70vh)", "translateY(0vh)", "translateY(-2vh)", "translateY(0vh)"], opacity: 1 }}
            transition={{ transform: { delay: 0.4, duration: 0.42, times: [0, 0.62, 0.82, 1] }, opacity: { delay: 0.4, duration: 0.05 } }}
          >
            <ArepaArt id={arepa.id} toppings={arepa.toppings} part="base" className="w-full" />
          </m.div>
          {/* tapa, con squash al tocar */}
          <m.div
            className="absolute inset-0 origin-[50%_45%]"
            initial={{ transform: "translateY(-70vh) scale(1,1)", opacity: 0 }}
            animate={{
              transform: ["translateY(-70vh) scale(1,1)", "translateY(0vh) scale(1,1)", "translateY(0vh) scale(1.07,0.84)", "translateY(0vh) scale(1,1)"],
              opacity: 1,
            }}
            transition={{ transform: { delay: 0.72, duration: 0.42, times: [0, 0.62, 0.8, 1] }, opacity: { delay: 0.72, duration: 0.05 } }}
          >
            <ArepaArt id={arepa.id} toppings={arepa.toppings} part="tapa" className="w-full" />
          </m.div>

          {chispas.map((c, i) => (
            <m.span
              key={i}
              className="absolute left-1/2 top-[80%] -ml-1 h-6 w-2 rounded-full bg-mostaza"
              initial={{ opacity: 0, transform: `translate(${c.x * 0.5}px,0px) rotate(${c.r}deg)` }}
              animate={{ opacity: [0, 1, 0], transform: `translate(${c.x * 1.6}px,${c.y}px) rotate(${c.r}deg)` }}
              transition={{ delay: 0.98, duration: 0.4, ease: "easeOut" }}
            />
          ))}

          <m.svg
            viewBox="0 -30 240 226"
            className="absolute inset-0 h-full w-full overflow-visible [will-change:transform]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 1.1, duration: 0.3 }}
          >
            <g fill="none" stroke="#f3ebdd" strokeWidth="4" strokeLinecap="round">
              <path className="humo" d="M86 0c-10-10 10-14 0-26" pathLength={1} />
              <path className="humo" style={{ animationDelay: "-1s" }} d="M116 -6c-10-10 10-14 0-26" pathLength={1} />
              <path className="humo" style={{ animationDelay: "-2s" }} d="M146 -2c-10-10 10-14 0-26" pathLength={1} />
            </g>
          </m.svg>
        </div>

        {/* rótulo estampado */}
        <m.p
          className="mt-8"
          initial={{ opacity: 0, transform: "scale(1.4) rotate(-9deg)" }}
          animate={{ opacity: 1, transform: "scale(1) rotate(-2deg)" }}
          transition={{ delay: 1.15, duration: 0.38, ease: [0.2, 0.9, 0.3, 1.3] }}
        >
          <span className="gastado block font-rotulo text-[16vw] leading-[0.85] text-mostaza [text-shadow:6px_6px_0_var(--color-aji)] md:text-[7.5rem]">
            HAMBRE
          </span>
        </m.p>
      </div>

      {/* barra inferior de la persiana metálica */}
      <div aria-hidden="true" className="persiana absolute inset-x-0 bottom-0 h-5" />

      <button
        type="button"
        aria-label="Saltar la animación de inicio"
        className="absolute bottom-9 right-4 rounded-lg border-2 border-hueso/40 bg-asfalto px-4 py-2 font-cond text-lg font-bold uppercase text-hueso hover:border-mostaza hover:text-mostaza"
      >
        Saltar
      </button>
    </m.div>
  );
}
