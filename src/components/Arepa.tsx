import { memo, useId, useMemo } from "react";
import Humo from "./Humo";
import type { Topping } from "@/lib/menu";

/**
 * Arepa abierta dibujada con su relleno real. Estilo sticker de calle:
 * contorno negro grueso, colores planos y quemaditos de la plancha.
 * Las posiciones de los ingredientes son "aleatorias" pero fijas por arepa (semilla = id).
 */

const INK = "#17110d";

const base: Partial<Record<Topping, string>> = {
  cerdo: "#a14d28",
  pollo: "#d9a862",
  chivo: "#5c2e1b",
  res: "#6b311c",
};

function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

// Puntos dentro del relleno (elipse visible delante de la tapa).
// `k` es la fracción que se dibuja: 1 completa, 0.5 en miniaturas.
function spots(r: () => number, total: number, k = 1) {
  const n = Math.ceil(total * k);
  const out: { x: number; y: number; a: number }[] = [];
  let guard = 0;
  while (out.length < n && guard++ < 600) {
    const x = 24 + r() * 192;
    const y = 86 + r() * 54;
    if (((x - 120) / 98) ** 2 + ((y - 114) / 28) ** 2 > 1) continue;
    out.push({ x, y, a: r() * 180 });
  }
  return out;
}

function chunks(kind: Topping, r: () => number, n: number, k: number) {
  const pal: Record<string, string[]> = {
    cerdo: ["#b85e33", "#8a3f20", "#cf7443"],
    pollo: ["#ecca8c", "#d49f57", "#f4dfb0"],
    chivo: ["#8a4a2b", "#5e2d18", "#a35f3a"],
  };
  if (kind === "res") {
    // carne desmechada: hebras
    return (
      <g key={kind} fill="none" strokeLinecap="round">
        {spots(r, n * 2, k).map((p, i) => (
          <path
            key={i}
            d={`M${p.x - 12} ${p.y}c4-4 8 3 12-1s8 3 12-1`}
            stroke={i % 3 ? "#8e4426" : "#4d220f"}
            strokeWidth={3.2}
            transform={`rotate(${p.a - 90} ${p.x} ${p.y})`}
          />
        ))}
      </g>
    );
  }
  const c = pal[kind];
  return (
    <g key={kind}>
      {spots(r, n, k).map((p, i) => (
        <rect
          key={i}
          x={p.x - 9}
          y={p.y - 6}
          width={14 + r() * 6}
          height={10 + r() * 4}
          rx={4}
          fill={c[i % 3]}
          stroke={INK}
          strokeWidth={2}
          transform={`rotate(${p.a} ${p.x} ${p.y})`}
        />
      ))}
    </g>
  );
}

function extra(kind: Topping, r: () => number, k: number) {
  switch (kind) {
    case "maiz":
      return (
        <g key={kind}>
          {spots(r, 24, k).map((p, i) => (
            <ellipse key={i} cx={p.x} cy={p.y} rx={4} ry={3.4} fill="#f8d02e" stroke={INK} strokeWidth={1.4} />
          ))}
        </g>
      );
    case "madura":
      return (
        <g key={kind}>
          {spots(r, 6, k).map((p, i) => (
            <g key={i} transform={`rotate(${p.a / 3 - 30} ${p.x} ${p.y})`}>
              <path d={`M${p.x - 16} ${p.y}q16-14 32 0q-16 8-32 0Z`} fill="#ec8a2a" stroke={INK} strokeWidth={2} />
              <path d={`M${p.x - 10} ${p.y - 2}q10-6 20 0`} fill="none" stroke="#b5501a" strokeWidth={1.5} />
            </g>
          ))}
        </g>
      );
    case "champi":
      return (
        <g key={kind}>
          {spots(r, 9, k).map((p, i) => (
            <g key={i} transform={`rotate(${p.a / 2 - 45} ${p.x} ${p.y})`}>
              <path
                d={`M${p.x - 9} ${p.y}a9 7 0 0 1 18 0h-5v7h-8v-7Z`}
                fill="#dcc6a4"
                stroke={INK}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
            </g>
          ))}
        </g>
      );
    case "verduras":
      return (
        <g key={kind}>
          {spots(r, 18, k).map((p, i) => (
            <rect
              key={i}
              x={p.x - 11}
              y={p.y - 2.5}
              width={22}
              height={5}
              rx={2.5}
              fill={["#4f9a3b", "#d8382a", "#f28c28"][i % 3]}
              stroke={INK}
              strokeWidth={1.4}
              transform={`rotate(${p.a} ${p.x} ${p.y})`}
            />
          ))}
        </g>
      );
    case "chorizo":
      return (
        <g key={kind}>
          {spots(r, 6, k).map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={7} fill="#a8321f" stroke={INK} strokeWidth={2} />
              <circle cx={p.x - 2} cy={p.y - 1} r={1.4} fill="#f1c6a6" />
              <circle cx={p.x + 2.5} cy={p.y + 2} r={1.2} fill="#f1c6a6" />
            </g>
          ))}
        </g>
      );
    case "cilantro":
    case "pico":
    case "peperon": {
      if (kind === "peperon")
        return (
          <g key={kind}>
            {spots(r, 10, k).map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={5} fill="none" stroke="#d1261b" strokeWidth={3} />
            ))}
          </g>
        );
      const cols = kind === "cilantro" ? ["#3e8b33", "#5aa83e"] : ["#e0402f", "#5ba03e", "#f5efe3", "#e0402f"];
      return (
        <g key={kind}>
          {spots(r, kind === "cilantro" ? 20 : 32, k).map((p, i) =>
            kind === "cilantro" ? (
              <path
                key={i}
                d={`M${p.x} ${p.y}q5-6 9 0q-5 5-9 0Z`}
                fill={cols[i % 2]}
                stroke={INK}
                strokeWidth={1}
                transform={`rotate(${p.a} ${p.x} ${p.y})`}
              />
            ) : (
              <rect key={i} x={p.x - 2.5} y={p.y - 2.5} width={5} height={5} rx={1} fill={cols[i % 4]} stroke={INK} strokeWidth={1} />
            ),
          )}
        </g>
      );
    }
    default:
      return null;
  }
}

/** Salsa que chorrea por el borde: lo que más antoja */
function Drip({ color }: { color: string }) {
  return (
    <g>
      <path
        d="M56 128c10 6 18 2 26 6v14c0 6 8 6 8 0v-12c10 2 20 0 30 4v20c0 7 9 7 9 0v-18c12-1 22 2 32-2v9c0 6 8 6 8 0v-12c8-2 14-6 18-9"
        fill="none"
        stroke={INK}
        strokeWidth={12}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 128c10 6 18 2 26 6v14c0 6 8 6 8 0v-12c10 2 20 0 30 4v20c0 7 9 7 9 0v-18c12-1 22 2 32-2v9c0 6 8 6 8 0v-12c8-2 14-6 18-9"
        fill="none"
        stroke={color}
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

type Props = {
  id: string;
  toppings: Topping[];
  className?: string;
  steam?: boolean;
  title?: string;
  /** "low": menos ingredientes y sin humo, para miniaturas */
  detail?: "full" | "low";
  /** Solo una mitad (la usa la animación de inicio) */
  part?: "base" | "tapa";
};

function ArepaArt({ id, toppings, className = "", steam = false, title, detail = "full", part }: Props) {
  // Cada instancia necesita su propio clipPath: la misma arepa se repite en la página
  const clipId = `relleno-${useId()}`;
  const protein = toppings.find((t) => base[t]) ?? "pollo";
  const sauce = toppings.includes("bechamel") ? "#f4ead4" : toppings.includes("pesto") ? "#5f9431" : null;

  // Todo lo "aleatorio" sale de la semilla en este orden: quemaditos, proteínas, extras
  const { char, relleno } = useMemo(() => {
    const r = rng(id);
    const k = detail === "low" ? 0.5 : 1;
    // Quemaditos de la plancha, fijos por arepa
    const char = Array.from({ length: 7 }, () => ({ x: 52 + r() * 150, y: 50 + r() * 26, w: 6 + r() * 10 }));
    const relleno = [
      ...toppings.filter((t) => base[t]).map((t, i) => chunks(t, r, i === 0 ? 24 : 12, k)),
      ...toppings.filter((t) => !base[t] && t !== "pesto" && t !== "bechamel").map((t) => extra(t, r, k)),
    ];
    return { char, relleno };
  }, [id, toppings, detail]);

  const con_humo = steam && detail === "full" && part !== "tapa";
  const dibujo = (
    <svg viewBox="0 -30 240 226" className={con_humo ? "block w-full" : className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {part !== "tapa" && (
        <>
          <defs>
            <clipPath id={clipId}>
              <path d="M12 133C6 96 62 74 120 74s114 20 108 59c-46 25-170 25-216 0Z" />
            </clipPath>
          </defs>

          {/* sombra dura, como sticker */}
          <ellipse cx="124" cy="176" rx="104" ry="13" fill={INK} opacity=".35" />

          {/* mitad de abajo */}
          <path d="M20 132c0 35 200 35 200 0v14c0 35-200 35-200 0Z" fill="#c98a3a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          <ellipse cx="120" cy="132" rx="100" ry="26" fill="#f1cf86" stroke={INK} strokeWidth="3.5" />
          <path d="M44 156c6 2 10 2 14 1M150 162c6 0 12-1 16-3M96 164c5 1 9 1 13 0" stroke="#7a4317" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* relleno */}
          <path d="M12 133C6 96 62 74 120 74s114 20 108 59c-46 25-170 25-216 0Z" fill={base[protein]} stroke={INK} strokeWidth="3.5" />
          <g clipPath={`url(#${clipId})`}>
            {relleno}
            {sauce && (
              <path
                d="M40 116c14-8 22 6 36-2s22 8 36 0 22 6 36-2 22 8 36 0"
                fill="none"
                stroke={sauce}
                strokeWidth="6"
                strokeLinecap="round"
                opacity=".95"
              />
            )}
            {/* brillo jugoso */}
            <path d="M60 100c8-4 16-5 24-4M156 98c6-2 12-2 17 0" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>
          {sauce && <Drip color={sauce} />}
        </>
      )}

      {part !== "base" && (
        <>
          {/* tapa, abierta hacia atrás */}
          <g transform="translate(4 -22) rotate(-10 124 66)">
            <path d="M26 66c0 32 196 32 196 0v12c0 32-196 32-196 0Z" fill="#c98a3a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
            <ellipse cx="124" cy="66" rx="98" ry="25" fill="#e8b45c" stroke={INK} strokeWidth="3.5" />
            {char.map((c, i) => (
              <ellipse key={i} cx={c.x} cy={c.y + 4} rx={c.w} ry={c.w * 0.38} fill="#8a4b1e" opacity=".85" transform={`rotate(-8 ${c.x} ${c.y})`} />
            ))}
            <path d="M62 54c12-8 30-12 46-12" stroke="#fff6dc" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" fill="none" />
          </g>
        </>
      )}
    </svg>
  );
  if (!con_humo) return dibujo;
  return (
    <div className={`relative ${className}`}>
      {dibujo}
      <Humo />
    </div>
  );
}

export default memo(ArepaArt);
