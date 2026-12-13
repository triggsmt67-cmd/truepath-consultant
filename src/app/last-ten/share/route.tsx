import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { auditServiceSchema } from "@/lib/marketing-audit";

export const dynamic = "force-static";

export async function GET() {
  const [photo, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/images/decision-partner-final.jpg"), "base64"),
    readFile(join(process.cwd(), "public/images/logo.png"), "base64"),
  ]);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a1816", color: "#fff9f6" }}>
      <div style={{ width: 660, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 48px 66px 60px", backgroundImage: "linear-gradient(130deg, #0a1816, #142431)" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 32 }}>
          {/* ImageResponse draws these at build time. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={"data:image/png;base64," + logo} width={44} height={54} alt="" style={{ marginRight: 16, backgroundImage: "radial-gradient(circle at 50% 41%, #fff9f6 48%, transparent 50%)" }} />
          True Path Digital
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 60, lineHeight: 1.1, letterSpacing: "-3px" }}>
          <span>What happened to</span>
          <span style={{ color: "#ffb080" }}>your last ten leads?</span>
        </div>
        <div style={{ display: "flex", borderTop: "1px solid #516963", paddingTop: 24, fontSize: 29 }}>
          Under the Hood Audit · ${auditServiceSchema.offers.price}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={"data:image/jpeg;base64," + photo} alt="" width={540} height={630} style={{ objectFit: "cover", objectPosition: "24% center" }} />
    </div>,
    { width: 1200, height: 630 },
  );
}
