import { ImageResponse } from "next/og";
import { siteConfig } from "../../config";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = `Active Campaigns - ${siteConfig.shortName}`;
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
        {/* Background gradient effects */}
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
          {/* Logo/Brand */}
          <div
            style={{
              fontSize: 24,
              color: "#a855f7",
              fontWeight: "bold",
              marginBottom: "16px",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            {siteConfig.shortName}
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: 64,
              fontWeight: "bold",
              background:
                "linear-gradient(135deg, #ffffff 0%, #a855f7 50%, #22c55e 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              marginBottom: "32px",
              lineHeight: 1.2,
            }}
          >
            Active Campaigns
          </div>

          {/* Description */}
          <div
            style={{
              fontSize: 28,
              color: "#d4d4d8",
              maxWidth: "800px",
              lineHeight: 1.5,
              marginBottom: "40px",
            }}
          >
            Join performance-based airdrops and earn crypto tokens
          </div>

          {/* Stats/Features */}
          <div
            style={{
              display: "flex",
              gap: "40px",
              fontSize: 18,
              color: "#22c55e",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#22c55e",
                }}
              />
              Real Rewards
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#22c55e",
                }}
              />
              Daily Leaderboards
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#22c55e",
                }}
              />
              Instant Payouts
            </div>
          </div>
        </div>

        {/* Bottom Badge */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 40,
            background: "rgba(34, 197, 94, 0.1)",
            border: "1px solid rgba(34, 197, 94, 0.3)",
            borderRadius: "8px",
            padding: "12px 24px",
            fontSize: 16,
            color: "#22c55e",
          }}
        >
          Browse All Campaigns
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
