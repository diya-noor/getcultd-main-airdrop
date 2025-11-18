"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, WagmiProvider, createConfig } from "wagmi";
import { mainnet, linea, lineaSepolia } from "wagmi/chains";
import { metaMask } from "wagmi/connectors";
import React, { useMemo } from "react";
import { SolanaProvider } from "../components/providers/solana-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

export function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();

  const metamaskKey = process.env.NEXT_PUBLIC_METAMASK_API_KEY;

  const config = useMemo(() => {
    // Only initialize MetaMask connector on the client side
    const connectors =
      typeof window !== "undefined"
        ? [
            metaMask({
              dappMetadata: {
                name: "Airdrop - GetCULTD",
                url: "http://getcultd.com",
                iconUrl: "https://app.getcultd.com/favicon.ico",
              },
            }),
          ]
        : [];

    return createConfig({
      ssr: true, // Make sure to enable this for server-side rendering (SSR) applications.
      chains: [mainnet, linea, lineaSepolia],
      connectors,
      transports: {
        [mainnet.id]: http(
          metamaskKey ? `https://mainnet.infura.io/v3/${metamaskKey}` : "",
        ),
        [linea.id]: http(),
        [lineaSepolia.id]: http(),
      },
    });
  }, [metamaskKey]);

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <SolanaProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </SolanaProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
