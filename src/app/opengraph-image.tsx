import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { brand } from "@/lib/config";
import { arepas } from "@/lib/menu";

export const alt = `${brand.name}: arepas rellenas`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const dir = join(process.cwd(), "assets/og");
  const [bowlby, barlow] = await Promise.all([readFile(join(dir, "bowlby-one-latin-400-normal.woff")), readFile(join(dir, "barlow-latin-600-normal.woff"))]);
  const desde = Math.min(...arepas.map((a) => a.price)).toLocaleString("es-CO").replace(/,/g, ".");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#17110d" }}>
        <div style={{ fontFamily: "Bowlby", fontSize: 230, color: "#f5c21b", lineHeight: 0.9, textShadow: "10px 10px 0 #d8281a" }}>HAMBRE</div>
        <div style={{ display: "flex", marginTop: 40 }}>
          <div style={{ fontFamily: "Barlow", fontSize: 54, background: "#d8281a", color: "#17110d", padding: "6px 24px" }}>AREPAS RELLENAS</div>
          <div style={{ fontFamily: "Barlow", fontSize: 54, color: "#f3ebdd", padding: "6px 24px" }}>{`desde $${desde}`}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Bowlby", data: bowlby, weight: 400 }, { name: "Barlow", data: barlow, weight: 600 }] },
  );
}
