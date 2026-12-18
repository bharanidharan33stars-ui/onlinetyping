import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "TypeMaster - Free Online Typing Test & Practice Tool";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)",
          color: "#111827",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#2563eb",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            T
          </div>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>TypeMaster</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2, maxWidth: 900 }}>
            Free Online Typing Test
          </div>
          <div style={{ fontSize: 30, color: "#475569", maxWidth: 860 }}>
            Check your WPM, improve accuracy, and practice typing for free.
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 22, color: "#2563eb", fontWeight: 700 }}>
          <span>1, 3, 5 & 10 minute tests</span>
          <span style={{ color: "#94a3b8" }}>�</span>
          <span>No sign-up</span>
          <span style={{ color: "#94a3b8" }}>�</span>
          <span>Works on all devices</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
