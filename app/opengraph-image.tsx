import { ImageResponse } from "next/og";
import { siteConfig } from "./config";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = `${siteConfig.shortName} - ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Image generation
export default async function Image() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          background: "#000000",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Inter, system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Background gradient effects matching the app */}
        <div
          style={{
            position: "absolute",
            top: "0",
            left: "0",
            width: "100%",
            height: "100%",
            background:
              "radial-gradient(circle at 20% 20%, rgba(168, 85, 247, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(34, 197, 94, 0.15) 0%, transparent 50%)",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "60px",
            zIndex: "1",
          }}
        >
          {/* Logo/Brand with app gradient */}
          <div
            style={{
              fontSize: 80,
              fontWeight: "bold",
              background:
                "linear-gradient(135deg, #ffffff 0%, #a855f7 50%, #22c55e 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              marginBottom: "24px",
            }}
          >
            {siteConfig.shortName}
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: 28,
              color: "#d4d4d8",
              marginBottom: "32px",
              fontWeight: "normal",
              lineHeight: 1.4,
            }}
          >
            {siteConfig.tagline}
          </div>

          {/* Description */}
          <div
            style={{
              fontSize: 20,
              color: "#a1a1aa",
              maxWidth: "800px",
              lineHeight: 1.5,
            }}
          >
            Earn cryptocurrency tokens for your social media activity on X
            (Twitter)
          </div>
        </div>

        {/* Bottom Badge with app styling */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 40,
            background: "rgba(168, 85, 247, 0.1)",
            border: "1px solid rgba(168, 85, 247, 0.3)",
            borderRadius: "8px",
            padding: "12px 24px",
            fontSize: 16,
            color: "#a855f7",
          }}
        >
          Web3 Rewards Platform
        </div>
      </div>
    ),
    // ImageResponse options
    {
      // For convenience, we can re-use the exported opengraph-image
      // size config to also set the ImageResponse's width and height.
      ...size,
    },
  );
}
