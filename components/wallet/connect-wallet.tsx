"use client";

import { Button } from "@/components/ui/button";
import { useAccount, useConnect } from "wagmi";
import { Shield, CheckCircle } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useState, useEffect, useRef } from "react";

type ButtonVariant =
  | "link"
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "purpleGradient"
  | "blackGradient"
  | "transparent";

type ButtonSize = "default" | "sm" | "lg" | "modal" | "icon";

export const ConnectWalletButton = ({
  className,
  size = "default",
  variant = "outline",
  onClick,
}: {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  onClick?: () => void;
}) => {
  const { isConnecting, isReconnecting, isConnected } = useAccount();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { connectors, connect, isPending } = useConnect({
    mutation: {
      onSuccess: () => {
        setConnectionStep("connected");
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setConnectionStep("idle"), 2000);
      },
      onError: () => {
        setConnectionStep("idle");
      },
    },
  });
  const [connectionStep, setConnectionStep] = useState<
    "idle" | "connecting" | "linking" | "connected"
  >("idle");

  const isLoading = isConnecting || isReconnecting || isPending;

  // Transition to linking after 1s of pending state
  useEffect(() => {
    if (!isLoading) return;
    const t = setTimeout(() => {
      if (isLoading) setConnectionStep("linking");
    }, 1000);
    return () => clearTimeout(t);
  }, [isLoading]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Only show MetaMask connector if available
  const metaMaskConnector = connectors.find((c) =>
    c.name.toLowerCase().includes("metamask"),
  );
  const availableConnectors = metaMaskConnector
    ? [metaMaskConnector]
    : connectors;

  // Get button content based on connection step
  const getButtonContent = (connector: (typeof connectors)[0]) => {
    const baseClasses = "flex items-center gap-2 justify-center";

    switch (connectionStep) {
      case "connecting":
        return (
          <div className={baseClasses}>
            <Spinner className="h-4 w-4" />
            <span>Connecting to {connector.name}...</span>
          </div>
        );
      case "linking":
        return (
          <div className={baseClasses}>
            <Shield className="h-4 w-4 text-blue-400" />
            <span>Linking to your account...</span>
          </div>
        );
      case "connected":
        return (
          <div className={baseClasses}>
            <CheckCircle className="h-4 w-4 text-green-400" />
            <span>Connected successfully!</span>
          </div>
        );
      default:
        return `Connect ${connector.name}`;
    }
  };

  return (
    <div className={className ? "flex-1" : "relative"}>
      {availableConnectors.map((connector) => {
        return (
          <Button
            key={connector.uid}
            onClick={() => {
              if (onClick) onClick();
              setConnectionStep("connecting");
              connect({ connector });
            }}
            variant={variant}
            size={size}
            disabled={isLoading}
            aria-busy={isLoading}
            className={
              className ||
              "text-white truncate min-h-11 text-base font-semibold py-3 px-8 rounded-full border border-[#FFFFFF52]"
            }
          >
            {getButtonContent(connector)}
          </Button>
        );
      })}
    </div>
  );
};
