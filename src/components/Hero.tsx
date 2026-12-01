import ArepaArt from "./Arepa";
import { byId } from "@/lib/menu";

/** Estrella de precio, como los letreros de "OFERTA" pintados a mano */
function Precio() {
  return (
    <div className="relative grid h-32 w-32 rotate-12 place-items-center md:h-40 md:w-40">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          d="M50 2l8 12 14-6 2 15 15 1-5 14 13 8-11 10 8 13-15 3 1 15-14-4-6 14-10-11-10 11-6-14-14 4 1-15-15-3 8-13-11-10 13-8-5-14 15-1 2-15 14 6Z"
          fill="#f5c21b"
          stroke="#17110d"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <p className="relative text-center font-cond font-bold uppercase leading-none text-asfalto">
        <span className="block text-base md:text-lg">desde</span>
        <span className="block font-rotulo text-2xl md:text-3xl">$8.000</span>
      </p>
    </div>
  );
}

export default function Hero() {
  const a = byId["endiablada"];
  return (
    <section id="inicio" className="grano relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-4 px-4 pb-14 pt-8 md:grid-cols-[1.1fr_1fr] md:px-8 md:pb-20 md:pt-14">
        <div>
          <h1 className="sello font-rotulo text-[18.5vw] leading-[0.85] text-mostaza [filter:url(#gastado)] [text-shadow:6px_6px_0_var(--color-aji)] md:text-[9.5rem]">
            HAMBRE
          </h1>
          <p className="mt-5 inline-block -rotate-2 bg-aji px-4 pb-1 pt-2 brocha text-[2.1rem] text-asfalto md:text-[2.6rem]">Arepas rellenas</p>
          <p className="mt-6 max-w-[34ch] text-lg text-hueso/85 md:text-xl">
            Ocho arepas bien llenas, hechas al momento. Arma tu comanda aquí y te llega directo a la cocina por WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#carta"
              className="rounded-xl border-[3px] border-asfalto bg-mostaza px-7 py-3 font-cond text-xl font-bold uppercase text-asfalto shadow-[5px_5px_0_var(--color-aji)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_var(--color-aji)]"
            >
              Pedir ya
            </a>
            <a
              href="#hambrometro"
              className="rounded-xl border-[3px] border-hueso/70 px-7 py-3 font-cond text-xl font-bold uppercase text-hueso hover:border-mostaza hover:text-mostaza"
            >
              ¿Cuánta hambre tienes?
            </a>
          </div>
        </div>

        <div className="relative mx-auto mt-4 w-[88%] md:mt-0 md:w-full">
          <ArepaArt id={a.id} toppings={a.toppings} steam className="relative z-10 w-full -rotate-3" title={`Arepa ${a.name}: ${a.desc}`} />
          <div className="absolute -right-1 -top-4 z-20 md:-right-4 md:top-0">
            <Precio />
          </div>
          <p className="relative z-10 -mt-2 text-center font-cond text-lg uppercase tracking-wide text-humo">
            #{a.n} {a.name}: {a.desc.toLowerCase()}
          </p>
        </div>
      </div>
    </section>
  );
}
