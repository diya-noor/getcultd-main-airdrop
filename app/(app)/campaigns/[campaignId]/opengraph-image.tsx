import { ImageResponse } from "next/og";
import { siteConfig } from "../../../config";

// Route segment config
export const runtime = "edge";

// Image metadata
export const alt = "Campaign - Earn Crypto Tokens";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

type Props = {
  params: Promise<{ campaignId: string }>;
};

// Image generation
export default async function Image({ params }: Props) {
  const { campaignId } = await params;
  const decodedCampaignId = decodeURIComponent(campaignId);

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
              fontSize: 48,
              fontWeight: "bold",
              background: "linear-gradient(45deg, #3b82f6, #06b6d4)",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "24px",
            }}
          >
            {siteConfig.shortName}
          </div>

          {/* Campaign Badge */}
          <div
            style={{
              background: "rgba(59, 130, 246, 0.1)",
              border: "1px solid rgba(59, 130, 246, 0.3)",
              borderRadius: "8px",
              padding: "8px 16px",
              fontSize: 18,
              color: "#3b82f6",
              marginBottom: "32px",
            }}
          >
            Campaign
          </div>

          {/* Campaign Name */}
          <div
            style={{
              fontSize: 56,
              color: "#e5e5e5",
              marginBottom: "32px",
              fontWeight: "bold",
              lineHeight: 1.2,
              maxWidth: "900px",
              wordBreak: "break-word",
            }}
          >
            {decodedCampaignId}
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
            Join this Web3 campaign and earn cryptocurrency tokens for your
            social media activity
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
              Earn Tokens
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
              Real Rewards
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
              X (Twitter)
            </div>
          </div>
        </div>

        {/* Bottom Badge */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 40,
            background: "rgba(6, 182, 212, 0.1)",
            border: "1px solid rgba(6, 182, 212, 0.3)",
            borderRadius: "8px",
            padding: "12px 24px",
            fontSize: 16,
            color: "#06b6d4",
          }}
        >
          Join Campaign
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
