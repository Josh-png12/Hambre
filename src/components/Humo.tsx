"use client";

import { useEffect, useRef } from "react";

/**
 * Humo de la arepa caliente. Es un SVG aparte, encima de la arepa y en su propia capa:
 * así la animación solo repinta tres líneas y no la arepa entera.
 * Se pausa cuando está fuera de pantalla.
 */
export default function Humo() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const io = new IntersectionObserver(([e]) => svg.toggleAttribute("data-pausa", !e.isIntersecting));
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox="0 -30 240 226" aria-hidden="true" className="absolute inset-0 h-full w-full [will-change:transform]">
      <g fill="none" stroke="#f3ebdd" strokeWidth="4" strokeLinecap="round" opacity=".8">
        <path className="humo" d="M86 0c-10-10 10-14 0-26" pathLength={1} />
        <path className="humo" style={{ animationDelay: "-1s" }} d="M116 -6c-10-10 10-14 0-26" pathLength={1} />
        <path className="humo" style={{ animationDelay: "-2s" }} d="M146 -2c-10-10 10-14 0-26" pathLength={1} />
      </g>
    </svg>
  );
}
