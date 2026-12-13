import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export async function GET() {
  const scene = await readFile(join(process.cwd(), "public/images/missoula-dusk.svg"), "base64");
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", color: "#fff9f6", background: "#0a1b1c" }}>
      {/* The illustration is embedded in the static PNG at build time. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" width={1000} height={760} src={"data:image/svg+xml;base64," + scene} style={{ position: "absolute", right: 0, top: -85 }} />
      <div style={{ display: "flex", flexDirection: "column", width: 830, padding: 64, justifyContent: "space-between", backgroundImage: "linear-gradient(90deg, #0a1b1c 30%, rgba(10,27,28,0.93) 60%, rgba(10,27,28,0))" }}>
        <span style={{ fontSize: 30 }}>True Path Digital</span>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 74, letterSpacing: "-3px", lineHeight: 1.1 }}>
          <span>Which jobs do you</span>
          <span style={{ color: "#ffb080" }}>want more of?</span>
        </div>
        <span style={{ fontSize: 28 }}>Missoula marketing consultant · Trevor Riggs</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
