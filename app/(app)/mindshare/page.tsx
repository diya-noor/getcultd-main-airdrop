"use client";

import MindshareOverview from "@/components/dashboard/mindshare";
import Image from "next/image";

export default function MindsharePage() {
  return (
    <div className="relative w-full container mx-auto flex flex-col items-center justify-center bg-contain bg-no-repeat bg-center gap-6 sm:gap-8 md:gap-12">
      <main className="container px-4 my-6 md:my-12 relative z-10">
        <div className="mb-8 text-center md:sr-only">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            CULTD Mindshare Index
          </h1>
          <p className="mt-2 text-sm text-white/60">
            Measuring verified attention across Web3 projects
          </p>
        </div>
        <MindshareOverview />
      </main>
      <Image
        src="/assets/hero-eclipse-1.png"
        alt="hero eclipse 1"
        width={1024}
        height={1024}
        className="absolute top-[-70px] sm:top-[-75px] md:top-[-100px] pointer-events-none"
      />
    </div>
  );
}
