import Image from "next/image";
import { memo } from "react";
import { WalletAddress } from "../wallet/wallet-address";
import { SolanaWalletConnect } from "../wallet/solana-wallet-connect";

export const MyWallet = memo(function MyWallet() {
  return (
    <div className="flex flex-col gap-4 sm:gap-6 mb-6 sm:mb-10">
      <h4 className="text-base sm:text-lg font-bold flex items-center gap-2">
        <Image
          src="/assets/icons/metamask.svg"
          alt="metamask"
          width={20}
          height={20}
        />
        EVM Wallet
      </h4>
      <WalletAddress />

      <h4 className="text-base sm:text-lg font-bold flex items-center gap-2">
        <Image src="/solana-sol-logo.png" alt="Solana" width={24} height={24} />
        Solana Wallet
      </h4>
      <SolanaWalletConnect />
    </div>
  );
});
