"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { memo } from "react";
import { Button } from "../ui/button";
import { formatAddressMid } from "@/lib/utils";
import { toast } from "sonner";

export const SolanaWalletConnect = memo(function SolanaWalletConnect() {
  const { publicKey, connected, disconnect } = useWallet();

  if (connected && publicKey) {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center text-center justify-center py-3 sm:py-5 px-3 sm:px-4 rounded-full w-full h-10 sm:h-14 border border-white/40 hover:border-white/70 transition-colors bg-[rgba(151,71,255,0.10)] shadow-[23.127px_5.139px_23.984px_0px_rgba(151,_71,_255,_0.10)_inset,_0px_3.426px_15.418px_0px_rgba(188,_188,_188,_0.14)_inset]">
          <div className="flex flex-row items-center justify-between w-full gap-2">
            <p
              className="flex items-center gap-2 text-sm sm:text-base cursor-pointer"
              onClick={() => {
                navigator.clipboard.writeText(publicKey.toString());
                toast.success("Address copied to clipboard.");
              }}
              onKeyDown={(e) => {
                try {
                  if (e.key === "Enter") {
                    navigator.clipboard.writeText(publicKey.toString());
                  }
                } catch (error) {
                  toast.error("Error: " + error);
                }
              }}
              role="button"
              aria-label="Copy wallet address"
            >
              <span>{formatAddressMid(publicKey.toString())}</span>
            </p>
            <Button
              onClick={() => disconnect()}
              variant="purpleGradient"
              size="sm"
              className="max-w-fit rounded-full transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              Unlink
            </Button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Click on address to copy
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center text-center justify-center py-3 sm:py-5 px-3 sm:px-4 rounded-full w-full h-10 sm:h-14 border border-white/40 hover:border-white/70 transition-colors bg-[rgba(151,71,255,0.10)] shadow-[23.127px_5.139px_23.984px_0px_rgba(151,_71,_255,_0.10)_inset,_0px_3.426px_15.418px_0px_rgba(188,_188,_188,_0.14)_inset]">
      <WalletMultiButton />
    </div>
  );
});
