import { brand, credit, sedes } from "@/lib/config";

export default function Sedes() {
  return (
    <>
      <section id="sedes" aria-labelledby="sedes-t" className="diferida bg-mostaza text-asfalto [--alto:900px] md:[--alto:520px]">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
          <h2 id="sedes-t" className="font-rotulo text-[2.8rem] leading-[0.95] md:text-[4.2rem]">
            Hay una cerquita
          </h2>
          <p className="mt-3 max-w-[44ch] text-lg font-medium">
            Escoge la sede al pedir y la comanda le llega directo a esa cocina.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {sedes.map((s) => (
              <li key={s.id} className="rounded-xl border-[3px] border-asfalto bg-comanda p-5 shadow-[6px_6px_0_var(--color-aji)]">
                <h3 className="brocha text-[2.2rem] uppercase">{s.name}</h3>
                <p className="mt-1 text-[1.02rem]">{s.address}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapsQuery || `${s.address}, ${brand.city}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-asfalto px-4 py-2 font-cond text-lg font-bold uppercase text-mostaza"
                  >
                    Cómo llegar
                  </a>
                  <a
                    href={`https://wa.me/${s.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border-2 border-asfalto px-4 py-2 font-cond text-lg font-bold uppercase"
                  >
                    WhatsApp
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <footer className="diferida grano bg-asfalto [--alto:260px] md:[--alto:200px]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-12 md:flex-row md:items-end md:px-8">
          <div>
            <p className="font-rotulo text-5xl text-mostaza sombra-aji">HAMBRE</p>
            <p className="mt-2 font-cond text-xl uppercase tracking-wide text-humo">Arepas rellenas</p>
          </div>
          <div className="text-humo">
            {brand.instagram && (
              <a href={`https://instagram.com/${brand.instagram}`} target="_blank" rel="noreferrer" className="block hover:text-mostaza">
                @{brand.instagram}
              </a>
            )}
            <p>© {new Date().getFullYear()} Hambre</p>
            <p className="mt-3 text-sm text-humo/70">
              Sitio hecho por{" "}
              <a href={credit.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-hueso">
                {credit.name}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
