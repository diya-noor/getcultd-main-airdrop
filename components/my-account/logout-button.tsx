import { LogOut } from "lucide-react";
import { useState, memo } from "react";
import { logout } from "@/actions/actions";
import { ActionButton } from "./action-button";
import { useAccount, useDisconnect } from "wagmi";
import { useWallet } from "@solana/wallet-adapter-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface LogoutButtonProps {
  setIsOpen: (boolean: boolean) => void;
}

export const LogoutButton = memo(function LogoutButton({
  setIsOpen,
}: LogoutButtonProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const { disconnect } = useDisconnect();
  const { address, isConnected } = useAccount();
  const { disconnect: disconnectSolana, connected: solanaConnected } =
    useWallet();
  const router = useRouter();

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      // First disconnect EVM wallet if connected
      if (isConnected && address) {
        try {
          disconnect();
        } catch (error) {
          // Only log error if it's not a WalletDisconnectedError
          if (
            error &&
            typeof error === "object" &&
            "name" in error &&
            error.name !== "WalletDisconnectedError"
          ) {
            console.error("Failed to disconnect EVM wallet:", error);
          }
          // Continue with logout even if wallet disconnect fails
        }
      }

      // Also disconnect Solana wallet if connected
      if (solanaConnected) {
        try {
          await disconnectSolana();
        } catch (error) {
          console.error("Failed to disconnect Solana wallet:", error);
          // Continue with logout even if Solana disconnect fails
        }
      }

      // Then logout from session
      await logout();

      // This line should not be reached due to redirect
      setIsOpen(false);
      toast.success("Successfully logged out");

      // refresh the page
      router.push("/");

      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      // Check if this is a Next.js redirect error (expected behavior)
      if (
        error &&
        typeof error === "object" &&
        "digest" in error &&
        typeof error.digest === "string" &&
        error.digest.includes("NEXT_REDIRECT")
      ) {
        // This is expected - logout was successful and redirect happened
        setIsOpen(false);
        return;
      }

      console.error("Logout failed:", error);
      toast.error("Failed to logout. Please try again.");

      // Manual fallback - redirect to home page
      try {
        setIsOpen(false);
        router.push("/");
      } catch (routerError) {
        console.error("Router navigation failed:", routerError);
        // Last resort - reload page
        window.location.href = "/";
      }
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <ActionButton
      icon={<LogOut className="h-4 w-4" />}
      onClick={handleLogout}
      disabled={isLoggingOut}
    >
      {isLoggingOut ? "Disconnecting..." : "Disconnect X"}
    </ActionButton>
  );
});
