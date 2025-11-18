"use client";

import Link from "next/link";

export function LegalHeader() {
  return (
    <header className="h-16 w-full border-b border-muted/30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto h-full flex items-center gap-4 justify-between px-4">
        <Link href="/" className="shrink-0">
          <h1 className="text-2xl font-bold text-white">
            Get<span className="text-[#9844fc]">CULTD</span>
          </h1>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Home
          </Link>
          <Link
            href="/docs"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Docs
          </Link>
        </nav>
      </div>
    </header>
  );
}
