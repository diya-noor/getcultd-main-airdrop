import { ImageResponse } from "next/og";
import { siteConfig } from "../../config";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = `Connect X Account - ${siteConfig.shortName}`;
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
          fontSize: 48,
          background: "linear-gradient(135deg, #000000 0%, #1a1a1a 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          position: "relative",
        }}
      >
        {/* Background Pattern */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "radial-gradient(circle at 20% 50%, #333333 0%, transparent 50%), radial-gradient(circle at 80% 50%, #333333 0%, transparent 50%)",
            opacity: 0.3,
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
              fontSize: 56,
              fontWeight: "bold",
              background: "linear-gradient(45deg, #3b82f6, #06b6d4)",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "24px",
            }}
          >
            {siteConfig.shortName}
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: 40,
              color: "#e5e5e5",
              marginBottom: "32px",
              fontWeight: "bold",
              lineHeight: 1.2,
            }}
          >
            Connect Your X Account
          </div>

          {/* Description */}
          <div
            style={{
              fontSize: 24,
              color: "#a3a3a3",
              maxWidth: "800px",
              lineHeight: 1.5,
              marginBottom: "40px",
            }}
          >
            Connect your X (Twitter) account to join campaigns and start earning
            rewards
          </div>

          {/* Features */}
          <div
            style={{
              display: "flex",
              gap: "40px",
              fontSize: 18,
              color: "#06b6d4",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#06b6d4",
                }}
              />
              Secure OAuth
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#06b6d4",
                }}
              />
              Start Earning
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#06b6d4",
                }}
              />
              Join Campaigns
            </div>
          </div>
        </div>

        {/* X Logo */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 40,
            background: "rgba(6, 182, 212, 0.1)",
            border: "1px solid rgba(6, 182, 212, 0.3)",
            borderRadius: "8px",
            padding: "16px",
            fontSize: 16,
            color: "#06b6d4",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "24px",
              height: "24px",
              background: "#06b6d4",
              borderRadius: "4px",
            }}
          />
          Connect X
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
