"use client";

import { Button } from "./button";
// import { useMyAccountStore } from "@/stores/my-account";
import { useEffect, useState } from "react";
import { SessionData } from "@/lib/session";
import { getSession } from "@/actions/actions";
import { User } from "lucide-react";
import { Spinner } from "./spinner";
import Link from "next/link";
import { useAirdropModalStore } from "@/stores/airdrop-modal";
import Image from "next/image";
import { useMe } from "@/hooks/get-me";

interface EarningHeaderButtonsProps {
  toggleMenu: () => void;
}

export default function EarningHeaderButtons({
  toggleMenu,
}: EarningHeaderButtonsProps) {
  const [session, setSession] = useState<SessionData | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const { openAsLogin } = useAirdropModalStore();
  const me = useMe();

  useEffect(() => {
    const fetchSession = async () => {
      setIsLoading(true);
      const s = await getSession(true);
      setSession(s);
      setIsLoading(false);
    };

    fetchSession();
  }, []);

  // const { setIsOpen } = useMyAccountStore();

  return (
    <div className="flex items-center justify-center gap-6">
      {!session?.isLoggedIn ? (
        <Button
          onClick={openAsLogin}
          className="text-white truncate bg-black hover:bg-white/20 min-h-11 text-base font-semibold py-3 px-8 rounded-full border border-[#FFFFFF52]"
          variant={"outline"}
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-full h-full flex justify-center items-center">
                <Spinner className="size-6 text-[#9747ff]" />
              </div>
            </div>
          ) : (
            "Connect with X"
          )}
        </Button>
      ) : (
        <Link href={"/profile"} prefetch>
          <Button
            className="text-white truncate bg-black hover:bg-white/20 min-h-11 text-base font-semibold py-3 px-8 rounded-full border border-[#FFFFFF52]"
            onClick={toggleMenu}
          >
            {me.data?.data?.twitterUsername ? (
              <Image
                src={`https://unavatar.io/x/${me.data?.data?.twitterUsername}`}
                alt={me.data?.data?.twitterUsername}
                width={20}
                height={20}
                className="rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                }}
              />
            ) : (
              <User className="size-5" />
            )}
            My Account
          </Button>
        </Link>
      )}
    </div>
  );
}
