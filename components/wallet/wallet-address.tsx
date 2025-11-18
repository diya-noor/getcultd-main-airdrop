import { useEffect, memo } from "react";

import { connectWallet, getSession } from "@/actions/actions";
import { formatAddressMid } from "@/lib/utils";
import { Button } from "../ui/button";
import { ConnectWalletButton } from "./connect-wallet";
import { useAccount, useDisconnect } from "wagmi";
import { useWallet } from "@solana/wallet-adapter-react";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";

export const WalletAddress = memo(function WalletAddress() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { publicKey: solanaPublicKey, connected: solanaConnected } =
    useWallet();

  const { data: session } = useQuery({
    queryKey: ["session-wallet"],
    queryFn: () => getSession(true),
    staleTime: 60 * 1000,
  });

  useEffect(() => {
    if (session && (isConnected || solanaConnected)) {
      const ethAddress = isConnected ? address : "";
      const solanaAddress =
        solanaConnected && solanaPublicKey ? solanaPublicKey.toString() : "";
      connectWallet(ethAddress, solanaAddress);
    }
  }, [address, isConnected, solanaPublicKey, solanaConnected, session]);

  return (
    <>
      {!address && session ? (
        <ConnectWalletButton
          variant="ghost"
          className="flex items-center text-center justify-center py-3 sm:py-5 px-3 sm:px-4 rounded-full w-full h-10 sm:h-14 border border-white/40 hover:border-white/70 transition-colors bg-[rgba(151,71,255,0.10)] shadow-[23.127px_5.139px_23.984px_0px_rgba(151,71,255,0.10)_inset,0px_3.426px_15.418px_0px_rgba(188,188,188,0.14)_inset]"
        />
      ) : (
        <div className="flex flex-col gap-2">
          <div className="flex items-center text-center justify-center py-3 sm:py-5 px-3 sm:px-4 rounded-full w-full h-10 sm:h-14 border border-white/40 hover:border-white/70 transition-colors bg-[rgba(151,71,255,0.10)] shadow-[23.127px_5.139px_23.984px_0px_rgba(151,71,255,0.10)_inset,0px_3.426px_15.418px_0px_rgba(188,188,188,0.14)_inset]">
            <div className="flex flex-row items-center justify-between w-full gap-2">
              <p
                className="flex items-center gap-2 text-sm sm:text-base cursor-pointer"
                onClick={() => {
                  navigator.clipboard.writeText(address || "");
                  toast.success("Address copied to clipboard.");
                }}
                onKeyDown={(e) => {
                  try {
                    if (e.key === "Enter") {
                      navigator.clipboard.writeText(address || "");
                    }
                  } catch (error) {
                    toast.error("Error: " + error);
                  }
                }}
                role="button"
                aria-label="Copy wallet address"
              >
                <span>{formatAddressMid(address)}</span>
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
      )}
    </>
  );
});
