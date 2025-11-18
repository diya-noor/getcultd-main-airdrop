"use client";

import { Campaign } from "@/app/types";
import Link from "next/link";
import {
  FileText,
  Globe,
  Youtube,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type CommunityLink = {
  label: string;
  url: string;
  icon: React.ReactNode;
  display: boolean;
  isModal?: boolean;
  modalContent?: string[];
};

export default function SocialIcons({ campaign }: { campaign: Campaign }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState<{
    title: string;
    links: string[];
  } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const getFavicon = (rawUrl: string) => {
    try {
      const { hostname } = new URL(rawUrl);
      return `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`;
    } catch {
      return undefined;
    }
  };

  const openInNewTab = (url: string) => {
    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {}
  };

  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      toast.success("Link copied");
      setTimeout(() => setCopiedUrl(null), 1500);
    } catch {
      toast.error("Failed to copy");
    }
  };

  const communityLinks: CommunityLink[] = [
    {
      label: "X",
      url: `https://x.com/${campaign.projectHandle.replace("@", "")}`,
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      display: true,
    },
    {
      label: "Website",
      url: campaign.projectWebsite,
      icon: <Globe className="w-6 h-6" />,
      display: !!campaign.projectWebsite,
    },
    {
      label: "Telegram",
      url: campaign.projectTelegram,
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
      display:
        campaign.displayTelegramToCommunity && !!campaign.projectTelegram,
    },
    {
      label: "Discord",
      url: campaign.projectDiscord,
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      ),
      display: campaign.displayDiscordToCommunity && !!campaign.projectDiscord,
    },
    {
      label: "YouTube",
      url: campaign.projectYouTube,
      icon: <Youtube className="w-6 h-6" />,
      display: !!campaign.projectYouTube,
    },
    {
      label: "Instagram",
      url: campaign.projectInstagram,
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
        </svg>
      ),
      display: !!campaign.projectInstagram,
    },
    {
      label: "TikTok",
      url: campaign.projectTikTok,
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      ),
      display: !!campaign.projectTikTok,
    },
    {
      label: "Whitepaper",
      url: campaign.projectWhitepaper,
      icon: <FileText className="w-6 h-6" />,
      display:
        campaign.displayWhitepaperToCommunity && !!campaign.projectWhitepaper,
    },
    {
      label: "Litepaper",
      url: campaign.projectLitepaper,
      icon: <FileText className="w-6 h-6" />,
      display:
        campaign.displayLitepaperToCommunity && !!campaign.projectLitepaper,
    },
    {
      label: "Key Profiles",
      url: "",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      display:
        campaign.displayKeyProfilesToCommunity &&
        campaign.keyProfiles &&
        campaign.keyProfiles.length > 0,
      isModal: true,
      modalContent: campaign.keyProfiles || [],
    },
    {
      label: "Key Articles",
      url: "",
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
      display:
        campaign.displayKeyArticlesToCommunity &&
        campaign.keyArticles &&
        campaign.keyArticles.length > 0,
      isModal: true,
      modalContent: campaign.keyArticles || [],
    },
  ];

  const visibleLinks = communityLinks.filter((link) => link.display);

  if (visibleLinks.length === 0) return null;

  const handleLinkClick = (link: CommunityLink) => {
    if (link.isModal && link.modalContent) {
      setModalData({
        title: link.label,
        links: link.modalContent,
      });
      setModalOpen(true);
    }
  };

  return (
    <>
      <div className="w-full max-w-[1130px] flex flex-col items-center gap-6 px-4 sm:px-6 md:px-8">
        <h2 className="text-white font-bold text-xl sm:text-2xl md:text-3xl text-center">
          {campaign.name} <span className="text-[#9747FF]">Featured</span>
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {visibleLinks.map((link) =>
            link.isModal ? (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link)}
                className="group inline-flex items-center gap-2 px-4 py-2.5 bg-[rgba(255,255,255,0.03)] border border-muted/30 rounded-lg hover:bg-[rgba(151,71,255,0.1)] hover:border-[#9747FF]/50 transition-all duration-200"
              >
                <span className="text-[#9747FF]">{link.icon}</span>
                <span className="text-white/80 group-hover:text-white font-medium text-sm sm:text-base transition-colors">
                  {link.label}
                </span>
              </button>
            ) : (
              <Link
                key={link.label}
                href={link.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-2.5 bg-[rgba(255,255,255,0.03)] border border-muted/30 rounded-lg hover:bg-[rgba(151,71,255,0.1)] hover:border-[#9747FF]/50 transition-all duration-200"
              >
                <span className="text-[#9747FF]">{link.icon}</span>
                <span className="text-white/80 group-hover:text-white font-medium text-sm sm:text-base transition-colors">
                  {link.label}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-white/40 group-hover:text-[#9747FF] transition-colors" />
              </Link>
            ),
          )}
        </div>
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="bg-background/95 supports-[backdrop-filter]:bg-background/80 backdrop-blur border-white/10 max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white">
              {modalData?.title}
            </DialogTitle>
            {!!modalData?.links?.length && (
              <DialogDescription className="text-white/60">
                {modalData.links.length} link
                {modalData.links.length > 1 ? "s" : ""}
              </DialogDescription>
            )}
          </DialogHeader>
          <div className="space-y-3 mt-2">
            {modalData?.links?.length ? (
              modalData.links.map((url) => (
                <div
                  key={url}
                  className="group flex items-center justify-between gap-3 p-3 sm:p-4 bg-[rgba(255,255,255,0.03)] border border-muted/30 rounded-lg hover:bg-[rgba(151,71,255,0.1)] hover:border-[#9747FF]/50 transition-all duration-200"
                >
                  <div className="flex items-center min-w-0 gap-3">
                    {getFavicon(url) ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={getFavicon(url)}
                        alt="favicon"
                        className="w-5 h-5 rounded-sm opacity-80"
                      />
                    ) : (
                      <Globe className="w-5 h-5 text-white/60" />
                    )}
                    <span className="text-white/80 group-hover:text-white transition-colors truncate text-sm">
                      {url}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      aria-label="Copy link"
                      onClick={() => copyToClipboard(url)}
                      className="text-white/70 hover:text-white hover:bg-white/10"
                    >
                      {copiedUrl === url ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      aria-label="Open link"
                      onClick={() => openInNewTab(url)}
                      className="text-white/70 hover:text-white hover:bg-white/10"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-white/60">
                No links available
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
