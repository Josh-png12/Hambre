"use client";

import { LazyMotion } from "motion/react";

const features = () => import("@/lib/motion-features").then((f) => f.default);

/** Solo se carga la parte de motion que se usa. `strict` impide volver a importar `motion.*` por error. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      {children}
    </LazyMotion>
  );
}
