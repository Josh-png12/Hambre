"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { cargarComanda } from "@/lib/cargar";

const Comanda = dynamic(cargarComanda, { ssr: false });

/** La comanda se descarga la primera vez que se abre (o al acercarse al botón) y queda montada. */
export default function ComandaLazy() {
  const { open } = useCart();
  const [usada, setUsada] = useState(false);
  if (open && !usada) setUsada(true);
  return usada ? <Comanda /> : null;
}
