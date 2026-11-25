import { ImageResponse } from "next/og";
import { brand, ogFonts, ogSize, publicImage } from "@/lib/og";
import { categoryName, getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

export const alt = "Shah Import Export – textile machinery spare part";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

/** Per-product link-preview image: product photo + name + OEM number. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug) ?? products[0];
  const [photo, logo] = await Promise.all([
    publicImage(product.image.replace(/^\//, "")),
    publicImage("images/site/logo-mark.png"),
  ]);

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", fontFamily: "Inter", background: brand.navy, padding: 48, gap: 48 }}>
        {/* Photo */}
        <div
          style={{
            display: "flex",
            width: 534,
            height: 534,
            flexShrink: 0,
            borderRadius: 32,
            background: "white",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            border: `6px solid ${brand.orange}`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo}
            alt=""
            width={product.cover ? 522 : 440}
            height={product.cover ? 522 : 440}
            style={{ objectFit: product.cover ? "cover" : "contain" }}
          />
        </div>

        {/* Details */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingTop: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                width: 64,
                height: 64,
                borderRadius: 64,
                background: "white",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt="" width={58} height={54} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ fontSize: 30, fontWeight: 800, color: "white" }}>SHAH</span>
              <span style={{ fontSize: 18, fontWeight: 700, color: brand.orange, marginTop: 4 }}>IMPORT EXPORT</span>
            </div>
          </div>

          <div style={{ display: "flex", marginTop: 44 }}>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: brand.orange,
                background: "rgba(247,132,15,0.15)",
                padding: "8px 18px",
                borderRadius: 999,
              }}
            >
              {categoryName(product.category)}
            </span>
          </div>
          <span style={{ fontSize: 58, fontWeight: 800, color: "white", lineHeight: 1.05, marginTop: 20, letterSpacing: -1.5 }}>
            {product.name}
          </span>
          <span style={{ fontSize: 28, color: brand.slate, marginTop: 18 }}>OEM: {product.oem.join(" / ")}</span>
          <span style={{ fontSize: 24, color: brand.slate, marginTop: 8 }}>
            Application: {product.applications.join(", ")}
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: "auto",
              background: "#25D366",
              color: "white",
              fontSize: 28,
              fontWeight: 700,
              padding: "16px 28px",
              whiteSpace: "nowrap",
              borderRadius: 999,
              alignSelf: "flex-start",
            }}
          >
            WhatsApp {site.contacts[0].phone}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
