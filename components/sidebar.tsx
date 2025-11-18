"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Elbow } from "./icons/elbow";
import { Telegram } from "./icons/telegram";
import { X } from "./icons/x";
import { Linkedin, User } from "lucide-react";

// import { useMyAccountStore } from "@/stores/my-account";
import { useAirdropModalStore } from "@/stores/airdrop-modal";
import { useEffect } from "react";
import { getSession } from "@/actions/actions";
import { usePathname, useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useMe } from "@/hooks/get-me";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";

function AuthButton() {
  const me = useMe();
  const { isOpen: isAirdropModalOpen } = useAirdropModalStore();
  const router = useRouter();
  const pathname = usePathname();
  const {
    data: session,
    isFetching: isLoading,
    refetch,
  } = useQuery({
    queryKey: ["session"],
    queryFn: () => getSession(true),
    staleTime: 60 * 1000,
  });

  // Refetch session when airdrop modal closes or user data changes
  useEffect(() => {
    if (!isAirdropModalOpen) {
      void refetch();
    }
  }, [isAirdropModalOpen, refetch]);

  useEffect(() => {
    void refetch();
  }, [me.data, refetch]);

  // const { setIsOpen } = useMyAccountStore();
  const { openAsLogin } = useAirdropModalStore();

  return (
    <div className="flex items-center justify-center gap-6">
      {!session?.isLoggedIn ? (
        <Button
          onClick={openAsLogin}
          variant={"outline"}
          className="w-full mb-4"
        >
          {isLoading ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-full h-full flex justify-center items-center">
                <Spinner className="size-6 text-[#9747ff]" />
              </div>
            </div>
          ) : (
            "Get Started"
          )}
        </Button>
      ) : (
        <Button
          className="w-full mb-4 data-[active-route=true]:border-[#9841f9]"
          data-active-route={pathname === "/profile"}
          variant={"outline"}
          onClick={() => router.push("/profile")}
          // onClick={() => setIsOpen(true)}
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
      )}
    </div>
  );
}

export const routes = [
  {
    label: "All Campaigns",
    href: "/",
  },
  {
    label: "Leaderboard",
    href: "/leaderboard",
  },
  {
    label: "Mindshare",
    href: "/mindshare",
  },
  // {
  //   label: "Home",
  //   href: "/home",
  // },
  // {
  //   label: "Docs",
  //   href: "/docs",
  // },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="min-w-[260px] sticky top-0 left-0 hidden md:flex shrink-0 rounded-tr-[32px] h-screen flex-col justify-between rounded-br-[32px] bg-[#161616]">
      <Link href="/">
        <h5 className="p-6 text-center pb-[38px] text-3xl font-semibold">
          Get<span className="text-[#9844fc]">CULTD</span>
        </h5>
      </Link>

      <nav className="flex flex-col h-full gap-4 px-6">
        <AuthButton />
        {routes.map((route) => (
          <Link key={route.href} href={route.href}>
            <Button
              variant={"outline"}
              data-active-route={pathname === route.href}
              className={cn(
                "hover:border-[#9841f9] w-full rounded-full transition-all duration-300 ease-in-out data-[active-route=true]:border-[#9841f9]"
              )}
            >
              {route.label} <Elbow />
            </Button>
          </Link>
        ))}
      </nav>

      <div className="px-6 flex flex-col gap-4">
        <Link href="/docs">
          <Button
            variant={"outline"}
            data-active-route={pathname === "/docs"}
            className={cn(
              "hover:border-[#9841f9] w-full rounded-full transition-all duration-300 ease-in-out data-[active-route=true]:border-[#9841f9]"
            )}
          >
            Docs <Elbow />
          </Button>
        </Link>

        <div className="flex items-center gap-6 px-6 pb-6">
          <p>Follow Us</p>
          <div className="flex items-center gap-3">
            {/* Linkedin */}
            <Link
              href={"https://www.linkedin.com/company/getcultd"}
              target="_blank"
            >
              <Linkedin />
            </Link>
            <Link href={"https://t.me/getcultd"} target="_blank">
              <Telegram />
            </Link>
            <Link href={"https://twitter.com/getcultd"} target="_blank">
              <X />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
