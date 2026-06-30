import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "UNIKA — AI Automation for Business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a12 0%, #1a1a2e 50%, #0a0a12 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #6c5ce7, #00cec9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
              fontWeight: 800,
              color: "white",
            }}
          >
            U
          </div>
          <span
            style={{
              fontSize: "56px",
              fontWeight: 800,
              background: "linear-gradient(90deg, #6c5ce7, #00cec9)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            UNIKA
          </span>
        </div>

        <p
          style={{
            fontSize: "32px",
            fontWeight: 600,
            color: "#ffffff",
            margin: "0 0 12px 0",
          }}
        >
          AI Automation for Business
        </p>

        <p
          style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.5)",
            margin: 0,
          }}
        >
          unika.solutions
        </p>
      </div>
    ),
    { ...size }
  );
}
