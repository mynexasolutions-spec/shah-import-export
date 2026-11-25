import { ImageResponse } from "next/og";
import { brand, ogFonts, ogSize, publicImage } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = "Shah Import Export – Textile Machinery Spares & Components";
export const size = ogSize;
export const contentType = "image/png";

/** Link-preview image used when the site (or any page without its own) is shared. */
export default async function Image() {
  const [hero, logo, gripper, brake, rail] = await Promise.all([
    publicImage("images/site/hero-loom.jpg"),
    publicImage("images/site/logo-mark.png"),
    publicImage("images/products/projectile-gripper.jpg"),
    publicImage("images/products/brake-lining.jpg"),
    publicImage("images/products/guide-rail.jpg"),
  ]);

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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt="" width={76} height={72} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ fontSize: 40, fontWeight: 800, color: "white", letterSpacing: -1 }}>SHAH</span>
              <span style={{ fontSize: 24, fontWeight: 700, color: brand.orange, marginTop: 6 }}>IMPORT EXPORT</span>
            </div>
          </div>

          {/* Headline */}
          <div style={{ display: "flex", flexDirection: "column", marginTop: 52 }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: brand.slate, letterSpacing: 6 }}>GLOBAL SUPPLIER OF</span>
            <span style={{ fontSize: 56, fontWeight: 800, color: "white", lineHeight: 1.08, marginTop: 14, letterSpacing: -1.5 }}>
              Textile Machinery Spares
            </span>
            <span style={{ fontSize: 56, fontWeight: 800, color: brand.orange, lineHeight: 1.08, letterSpacing: -1.5 }}>
              &amp; Components
            </span>
          </div>

          {/* Contact */}
          <div style={{ display: "flex", gap: 14, marginTop: "auto" }}>
            {site.contacts.map((c) => (
              <div
                key={c.tel}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "12px 20px",
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <span style={{ fontSize: 18, color: brand.slate }}>
                  {c.role} – {c.name}
                </span>
                <span style={{ fontSize: 26, fontWeight: 700, color: "white" }}>{c.phone}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Product thumbnails */}
        <div style={{ position: "absolute", right: 56, bottom: 56, display: "flex", gap: 16 }}>
          {[gripper, brake, rail].map((src, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                width: 128,
                height: 128,
                borderRadius: 20,
                background: "white",
                alignItems: "center",
                justifyContent: "center",
                border: `4px solid ${i === 0 ? brand.orange : "white"}`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" width={108} height={108} style={{ objectFit: "contain" }} />
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
