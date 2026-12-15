import { ImageResponse } from "next/og";

const size = {
  width: 1200,
  height: 630,
};

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background: "#111827",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "980px",
            flexDirection: "column",
            border: "2px solid #f97316",
            borderRadius: "28px",
            padding: "72px",
            background: "#1f2937",
          }}
        >
          <div style={{ display: "flex", fontSize: 32, fontWeight: 700 }}>
            <span style={{ color: "#f97316" }}>PDF</span>
            <span>Tools</span>
          </div>
          <div style={{ marginTop: 46, fontSize: 66, fontWeight: 700, lineHeight: 1.1 }}>
            Free Online PDF Tools
          </div>
          <div style={{ marginTop: 24, color: "#cbd5e1", fontSize: 30 }}>
            Merge, rotate, organize, and extract PDF pages
          </div>
        </div>
      </div>
    ),
    size,
  );
}
