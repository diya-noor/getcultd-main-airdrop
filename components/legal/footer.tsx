import Link from "next/link";

export function LegalFooter() {
  return (
    <footer className="w-full mt-8">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-4 items-center justify-center">
          {/* Legal Disclaimer Text */}
          <p className="text-xs sm:text-sm text-muted-foreground text-center max-w-4xl leading-relaxed">
            All rewards and tokens are provided solely by third-party projects.
            CULTD does not issue, hold, or guarantee any rewards or payments.
            The dApp operates in Beta stage - features, scoring, and reward
            calculations may change or malfunction without notice.
          </p>

          {/* Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
            <span>CULTD BETA</span>
            <span className="text-muted-foreground/50">|</span>
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors underline"
            >
              Privacy Policy
            </Link>
            <span className="text-muted-foreground/50">|</span>
            <Link
              href="/terms"
              className="hover:text-foreground transition-colors underline"
            >
              Terms
            </Link>
            <span className="text-muted-foreground/50">|</span>
            <Link
              href="/disclaimer"
              className="hover:text-foreground transition-colors underline"
            >
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
