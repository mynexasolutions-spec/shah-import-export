import { ImageResponse } from "next/og";
import { brand, ogFonts, ogSize, publicImage } from "@/lib/og";

export const alt = "Shah Global Trade – Multi-Sector Sourcing & Export";
export const size = ogSize;
export const contentType = "image/png";

/** Link-preview image used when the site (or any page without its own) is shared. */
export default async function Image() {
  const hero = await publicImage("images/site/world-map.jpg");

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", fontFamily: "Inter", background: brand.navy, position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero}
          alt=""
          width={760}
          height={630}
          style={{ position: "absolute", right: 0, top: 0, width: 760, height: 630, objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: `linear-gradient(90deg, ${brand.navy} 0%, ${brand.navy} 52%, rgba(10,27,45,0.8) 70%, rgba(10,27,45,0.25) 100%)`,
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", padding: "56px 64px", width: 760, position: "relative" }}>
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                width: 84,
                height: 84,
                borderRadius: 84,
                background: "white",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 48, fontWeight: 800, color: brand.navy }}>S</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ fontSize: 40, fontWeight: 800, color: "white", letterSpacing: -1 }}>SHAH</span>
              <span style={{ fontSize: 24, fontWeight: 700, color: brand.accent, marginTop: 6 }}>GLOBAL TRADE</span>
            </div>
          </div>

          {/* Headline */}
          <div style={{ display: "flex", flexDirection: "column", marginTop: 52 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: brand.slate, letterSpacing: 5 }}>INDIA-BASED · MULTI-CATEGORY SOURCING</span>
            <span style={{ fontSize: 56, fontWeight: 800, color: "white", lineHeight: 1.08, marginTop: 14, letterSpacing: -1.5 }}>
              From Indian supply to
            </span>
            <span style={{ fontSize: 56, fontWeight: 800, color: brand.accent, lineHeight: 1.08, letterSpacing: -1.5 }}>
              global opportunity.
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: "auto" }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: "white" }}>
              TEXTILES · FOOD · AGRICULTURE · INDUSTRY
            </span>
            <span style={{ fontSize: 20, color: brand.slate }}>Bhilwara, Rajasthan, India</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
