import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — بطاقة Open Graph`;

/** Brand navy/orange social card, generated per-route with the site font. */
export default async function OpengraphImage() {
  const fontData = await readFile(join(process.cwd(), "src/assets/og-font.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "linear-gradient(225deg, #0E2A5C 0%, #123A78 55%, #0A1F45 100%)",
          fontFamily: "Cairo",
          position: "relative",
        }}
      >
        {/* orange corner accents */}
        <div
          style={{
            position: "absolute",
            top: -80,
            left: -60,
            width: 320,
            height: 320,
            borderRadius: 80,
            background: "rgba(249, 115, 22, 0.22)",
            transform: "rotate(18deg)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -120,
            right: -40,
            width: 360,
            height: 360,
            borderRadius: 100,
            background: "rgba(249, 115, 22, 0.14)",
            transform: "rotate(-14deg)",
            display: "flex",
          }}
        />

        {/* header row: mark + brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: 130,
              height: 130,
              borderRadius: 34,
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="86" height="86" viewBox="0 0 64 64" display="flex">
              <path
                d="M32 8 12 26v30a4 4 0 0 0 4 4h32a4 4 0 0 0 4-4V26L32 8z"
                fill="#0E2A5C"
              />
              <path
                d="M32 14.5 17.5 27.7V52a2 2 0 0 0 2 2h25a2 2 0 0 0 2-2V27.7L32 14.5z"
                fill="#FFFFFF"
              />
              <path
                d="M24 54V36h5v18h-5zm11 0V36h5v18h-5z"
                fill="#0E2A5C"
              />
              <path
                d="M8 34c8-7 16-3 24-9s16-6 24-1"
                stroke="#F97316"
                strokeWidth="5"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M22 44 40 26M40 26l-1-6 6 1"
                stroke="#F97316"
                strokeWidth="4.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 44,
                fontWeight: 800,
                color: "#FFFFFF",
                lineHeight: 1.2,
              }}
            >
              المتحدة
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#FB923C",
                lineHeight: 1.3,
              }}
            >
              للصيانة والخدمات الفنية
            </div>
          </div>
        </div>

        {/* headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            zIndex: 1,
            alignItems: "flex-end",
            textAlign: "right",
          }}
        >
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.25,
              textShadow: "0 4px 24px rgba(0,0,0,0.25)",
            }}
          >
            صيانة احترافية لحياة أفضل
          </div>
          <div
            style={{
              display: "flex",
              gap: 14,
              alignItems: "center",
              background: "rgba(249,115,22,0.16)",
              border: "3px solid rgba(249,115,22,0.55)",
              borderRadius: 999,
              padding: "12px 34px",
            }}
          >
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: "#FDBA74",
              }}
            >
              الزقازيق – الشرقية · خبرة تتجاوز 10 سنوات
            </div>
          </div>
        </div>

        {/* footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            zIndex: 1,
            borderTop: "3px solid rgba(255,255,255,0.18)",
            paddingTop: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 16,
              fontSize: 30,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            <div style={{ display: "flex" }}>سباكة</div>
            <div style={{ color: "#F97316", display: "flex" }}>•</div>
            <div style={{ display: "flex" }}>كهرباء</div>
            <div style={{ color: "#F97316", display: "flex" }}>•</div>
            <div style={{ display: "flex" }}>تكييف</div>
            <div style={{ color: "#F97316", display: "flex" }}>•</div>
            <div style={{ display: "flex" }}>دهانات</div>
            <div style={{ color: "#F97316", display: "flex" }}>•</div>
            <div style={{ display: "flex" }}>صيانة الأجهزة</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 800,
              color: "#F97316",
              direction: "ltr",
            }}
          >
            {site.phone}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Cairo",
          data: fontData,
          weight: 400 as const,
          style: "normal" as const,
        },
      ],
    },
  );
}
