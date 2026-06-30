import { ImageResponse } from "next/og";
import { type NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get("title") || "AI Automation for Business";
  const subtitle = searchParams.get("subtitle") || "";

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
          background:
            "linear-gradient(135deg, #0a0a12 0%, #1a1a2e 50%, #0a0a12 100%)",
          fontFamily: "system-ui, sans-serif",
          padding: "60px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #6c5ce7, #00cec9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "36px",
              fontWeight: 800,
              color: "white",
            }}
          >
            U
          </div>
          <span
            style={{
              fontSize: "48px",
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
            fontSize: "36px",
            fontWeight: 700,
            color: "#ffffff",
            margin: "0 0 16px 0",
            textAlign: "center",
            lineHeight: 1.3,
            maxWidth: "900px",
          }}
        >
          {title}
        </p>

        {subtitle && (
          <p
            style={{
              fontSize: "22px",
              color: "rgba(255,255,255,0.6)",
              margin: 0,
              textAlign: "center",
              maxWidth: "800px",
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </p>
        )}

        <div
          style={{
            position: "absolute",
            bottom: "32px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #6c5ce7, #00cec9)",
            }}
          />
          <span
            style={{
              fontSize: "18px",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            unika.solutions
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
