import { useEffect, type RefObject } from "react";

const ENFOCABLES = 'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Mientras el diálogo está abierto, Tab no se sale de él; al cerrar, el foco vuelve a donde estaba. */
export function useDialogo(ref: RefObject<HTMLElement | null>, activo: boolean) {
  useEffect(() => {
    if (!activo) return;
    const antes = document.activeElement as HTMLElement | null;
    const teclas = (e: KeyboardEvent) => {
      const caja = ref.current;
      if (e.key !== "Tab" || !caja) return;
      const els = [...caja.querySelectorAll<HTMLElement>(ENFOCABLES)];
      if (!els.length) return;
      const primero = els[0];
      const ultimo = els[els.length - 1];
      const actual = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (!actual || !els.includes(actual) || actual === primero)) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && (actual === ultimo || !caja.contains(actual))) {
        e.preventDefault();
        primero.focus();
      }
    };
    document.addEventListener("keydown", teclas);
    return () => {
      document.removeEventListener("keydown", teclas);
      antes?.focus({ preventScroll: true });
    };
  }, [ref, activo]);
}
