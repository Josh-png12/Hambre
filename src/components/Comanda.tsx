"use client";

import { AnimatePresence, LazyMotion, domMax } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import ArepaArt from "./Arepa";
import { useCart } from "./CartProvider";
import { brand, sedes } from "@/lib/config";
import { byId } from "@/lib/menu";
import { cop, orderMessage, waLink } from "@/lib/order";
import { useDialogo } from "@/lib/useDialogo";

export default function Comanda() {
  const { lines, setQty, clear, open, setOpen, totals } = useCart();
  const [step, setStep] = useState<"lista" | "datos" | "enviado">("lista");
  const [sedeId, setSedeId] = useState(sedes[0]?.id ?? "");
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [link, setLink] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const caja = useRef<HTMLDivElement>(null);
  useDialogo(caja, open);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);
  useEffect(() => {
    if (!open && step === "enviado") setStep("lista");
  }, [open, step]);
  useEffect(() => {
    if (!lines.length && step === "datos") setStep("lista");
  }, [lines.length, step]);

  const send = () => {
    const sede = sedes.find((s) => s.id === sedeId);
    if (!sede) return setError("Escoge la sede que te queda más cerca.");
    if (!name.trim()) return setError("Escribe tu nombre para la comanda.");
    if (mode === "delivery" && !address.trim()) return setError("Escribe la dirección para el domicilio.");
    setError(null);
    const l = waLink(sede.whatsapp, orderMessage(lines, { name, sede, mode, address, notes }));
    setLink(l);
    window.open(l, "_blank", "noopener");
    setStep("enviado");
  };

  const field = "mt-1 w-full rounded-md border-2 border-asfalto/20 bg-white px-3 py-2.5 text-asfalto placeholder:text-asfalto/35 focus:border-asfalto focus:outline-none";
  const chip = (on: boolean) =>
    `cursor-pointer rounded-md border-2 px-3 py-2 font-cond text-lg font-bold uppercase has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-aji ${
      on ? "border-asfalto bg-asfalto text-mostaza" : "border-asfalto/25 text-asfalto"
    }`;

  return (
    <LazyMotion features={domMax} strict>
      <AnimatePresence>
        {open && (
          <div ref={caja} className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="comanda-t">
            <m.button
              tabIndex={-1}
              aria-label="Cerrar comanda"
              className="absolute inset-0 bg-black/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <m.div
              ref={panel}
              tabIndex={-1}
              initial={{ y: "-105%", rotate: -2 }}
              animate={{ y: 0, rotate: 0 }}
              exit={{ y: "-105%", rotate: 2 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="absolute right-0 top-0 flex max-h-[100dvh] w-full max-w-md flex-col bg-comanda text-asfalto shadow-[8px_8px_0_var(--color-aji)] outline-none md:right-6"
            >
              <div className="flex items-start justify-between border-b-2 border-dashed border-asfalto/30 px-5 pb-3 pt-5">
                <div>
                  <p className="font-cond text-sm font-bold uppercase tracking-[0.2em] text-asfalto/60">Hambre</p>
                  <h2 id="comanda-t" className="font-rotulo text-[2rem] leading-none">
                    {step === "datos" ? "¿Pa' quién?" : step === "enviado" ? "¡Va pa' cocina!" : "Tu comanda"}
                  </h2>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Cerrar comanda" className="grid h-10 w-10 place-items-center text-3xl text-asfalto/60 hover:text-asfalto">
                  ×
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-3">
                {step === "lista" && !lines.length && (
                  <div className="py-10 text-center">
                    <p className="font-rotulo text-2xl">Comanda vacía</p>
                    <p className="mt-2 text-asfalto/70">Escoge tus arepas en la carta y aparecen aquí.</p>
                    <a href="#carta" onClick={() => setOpen(false)} className="mt-6 inline-block rounded-lg bg-asfalto px-6 py-3 font-cond text-lg font-bold uppercase text-mostaza">
                      Ver la carta
                    </a>
                  </div>
                )}

                {step === "lista" && lines.length > 0 && (
                  <ul>
                    <AnimatePresence initial={false}>
                      {lines.map((l) => {
                        const a = byId[l.itemId];
                        return (
                          <m.li
                            key={l.key}
                            layout
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex items-center gap-3 border-b border-dashed border-asfalto/25 py-3"
                          >
                            <ArepaArt id={a.id} toppings={a.toppings} detail="low" className="w-16 shrink-0" />
                            <div className="min-w-0 flex-1">
                              <p className="font-cond text-xl font-bold uppercase leading-tight">
                                #{a.n} {a.name}
                              </p>
                              {l.note && <p className="text-sm italic text-asfalto/70">{l.note}</p>}
                              <div className="mt-1.5 flex items-center justify-between">
                                <div className="flex items-center rounded-md border-2 border-asfalto/25">
                                  <button onClick={() => setQty(l.key, l.qty - 1)} className="grid h-8 w-8 place-items-center text-lg" aria-label={l.qty === 1 ? `Quitar ${a.name}` : "Quitar una"}>
                                    −
                                  </button>
                                  <span className="w-6 text-center font-bold">{l.qty}</span>
                                  <button onClick={() => setQty(l.key, l.qty + 1)} className="grid h-8 w-8 place-items-center text-lg" aria-label="Agregar una">
                                    +
                                  </button>
                                </div>
                                <span className="font-cond text-xl font-bold">{cop(a.price * l.qty)}</span>
                              </div>
                            </div>
                          </m.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                )}

                {step === "datos" && (
                  <form
                    noValidate
                    onSubmit={(e) => {
                      e.preventDefault();
                      send();
                    }}
                    className="space-y-4 py-2"
                  >
                    <fieldset>
                      <legend className="font-cond text-lg font-bold uppercase">Sede</legend>
                      <div className="mt-1 space-y-2">
                        {sedes.map((s) => (
                          <label key={s.id} className={`block ${chip(sedeId === s.id)} normal-case`}>
                            <input type="radio" name="sede" className="sr-only" checked={sedeId === s.id} onChange={() => setSedeId(s.id)} />
                            <span className="block uppercase">{s.name}</span>
                            <span className={`block font-sans text-sm font-normal normal-case ${sedeId === s.id ? "text-hueso/75" : "text-asfalto/65"}`}>{s.address}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <label className="block">
                      <span className="font-cond text-lg font-bold uppercase">Tu nombre</span>
                      <input autoFocus value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
                    </label>
                    {brand.fulfillment.pickup && brand.fulfillment.delivery && (
                      <fieldset>
                        <legend className="font-cond text-lg font-bold uppercase">¿Cómo te llega?</legend>
                        <div className="mt-1 grid grid-cols-2 gap-2">
                          {(
                            [
                              ["pickup", "Paso por ella"],
                              ["delivery", "Domicilio"],
                            ] as const
                          ).map(([v, t]) => (
                            <label key={v} className={`text-center ${chip(mode === v)}`}>
                              <input type="radio" name="modo" className="sr-only" checked={mode === v} onChange={() => setMode(v)} />
                              {t}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    )}
                    {mode === "delivery" && (
                      <label className="block">
                        <span className="font-cond text-lg font-bold uppercase">Dirección</span>
                        <input value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Calle, número y barrio" className={field} />
                      </label>
                    )}
                    <label className="block">
                      <span className="font-cond text-lg font-bold uppercase">Nota</span>
                      <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Opcional" className={field} />
                    </label>
                  </form>
                )}

                {step === "enviado" && (
                  <div className="py-8 text-center">
                    <p className="font-rotulo text-6xl text-aji">✓</p>
                    <p className="mx-auto mt-3 max-w-[30ch] text-lg">
                      Tu comanda se abrió en WhatsApp. Dale <strong>enviar</strong> allá y la sede te confirma.
                    </p>
                    <a href={link} target="_blank" rel="noreferrer" className="mt-3 inline-block font-bold underline underline-offset-4">
                      Abrir WhatsApp otra vez
                    </a>
                    <button
                      onClick={() => {
                        clear();
                        setOpen(false);
                      }}
                      className="mt-6 block w-full rounded-lg border-2 border-asfalto py-3 font-cond text-lg font-bold uppercase"
                    >
                      Vaciar comanda
                    </button>
                  </div>
                )}
              </div>

              {step !== "enviado" && lines.length > 0 && (
                <div className="border-t-2 border-dashed border-asfalto/30 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">
                  <div className="mb-3 flex items-baseline justify-between">
                    <span className="font-cond text-lg font-bold uppercase">Total ({totals.count})</span>
                    <span className="font-rotulo text-3xl">{cop(totals.total)}</span>
                  </div>
                  {error && (
                    <p role="alert" className="mb-3 rounded-md bg-aji px-3 py-2 font-medium text-hueso">
                      {error}
                    </p>
                  )}
                  {step === "lista" ? (
                    <button onClick={() => setStep("datos")} className="w-full rounded-lg bg-asfalto py-3.5 font-cond text-xl font-bold uppercase text-mostaza">
                      Seguir
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => setStep("lista")} className="rounded-lg border-2 border-asfalto px-4 font-cond text-lg font-bold uppercase">
                        Volver
                      </button>
                      <button onClick={send} className="flex-1 rounded-lg bg-[#1f7a4d] py-3.5 font-cond text-xl font-bold uppercase text-white">
                        Enviar por WhatsApp
                      </button>
                    </div>
                  )}
                </div>
              )}
              <div className="rasgado absolute -bottom-3 left-0 h-3 w-full rotate-180 bg-comanda" aria-hidden="true" />
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
}
