/** Menú oficial de Hambre (tablero del local). Precios en pesos colombianos. */

export type Topping =
  | "cerdo"
  | "pollo"
  | "chivo"
  | "res"
  | "maiz"
  | "madura"
  | "champi"
  | "pesto"
  | "bechamel"
  | "verduras"
  | "cilantro"
  | "chorizo"
  | "pico"
  | "peperon";

export type Arepa = {
  id: string;
  n: number;
  name: string;
  desc: string;
  price: number;
  toppings: Topping[]; // el primero es la proteína base, define el color del relleno
};

export const arepas: Arepa[] = [
  { id: "la-porkis", n: 1, name: "La Porkis", desc: "Cerdo de la casa, maíz tierno", price: 8000, toppings: ["cerdo", "maiz"] },
  { id: "tentacion", n: 2, name: "Tentación", desc: "Cerdo de la casa, tajada madura", price: 8000, toppings: ["cerdo", "madura"] },
  { id: "la-primera", n: 3, name: "La Primera", desc: "Pollo, champiñones en salsa pesto", price: 9000, toppings: ["pollo", "champi", "pesto"] },
  { id: "reina-champinon", n: 4, name: "Reina Champiñón", desc: "Pollo, champiñones en salsa bechamel", price: 9000, toppings: ["pollo", "champi", "bechamel"] },
  { id: "la-chacha", n: 5, name: "La Chacha", desc: "Pollo, verduras salteadas al wok", price: 9000, toppings: ["pollo", "verduras"] },
  {
    id: "la-trampa-del-chucho",
    n: 6,
    name: "La Trampa del Chucho",
    desc: "Pollo en cilantro, chorizo y cerdo salteado",
    price: 10000,
    toppings: ["pollo", "cerdo", "chorizo", "cilantro"],
  },
  { id: "la-kabra", n: 7, name: "La Kabra", desc: "Pernil de chivo", price: 12000, toppings: ["chivo"] },
  {
    id: "endiablada",
    n: 8,
    name: "Endiablada",
    desc: "Carne de res desmechada, pico e gallo y peperon chino",
    price: 12000,
    toppings: ["res", "pico", "peperon"],
  },
];

export const byId = Object.fromEntries(arepas.map((a) => [a.id, a])) as Record<string, Arepa>;

/** Hambrómetro: qué pedir según el hambre. Solo combina arepas reales con su precio real. */
export const niveles = [
  { label: "Antojito", line: "Algo rapidito para engañar la tripa.", pick: ["la-porkis"] },
  { label: "Hambre normal", line: "La de todos los días a esta hora.", pick: ["reina-champinon"] },
  { label: "Hambre seria", line: "Ya no estás para juegos.", pick: ["la-trampa-del-chucho"] },
  { label: "Hambre de la brava", line: "Una no te va a alcanzar, y lo sabes.", pick: ["endiablada", "tentacion"] },
  { label: "Me como la calle", line: "Tres arepas y que nadie te hable.", pick: ["la-kabra", "endiablada", "la-trampa-del-chucho"] },
] as const;
