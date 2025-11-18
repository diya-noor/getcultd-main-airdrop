"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./button";
import { Elbow } from "../icons/elbow";
import EarningHeaderButtons from "./earning-header-buttons";
import { Menu } from "lucide-react";
import { routes } from "../sidebar";
import { Linkedin, Twitter } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export function EarningHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="flex items-center mx-auto justify-between container h-16 md:py-7 relative px-4">
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-3 lg:gap-6 ms-auto mr-4">
        <Link target="_blank" href="http://try.getcultd.com/form" prefetch>
          <Button
            className="text-white truncate min-h-10 lg:min-h-11 text-sm lg:text-base font-semibold py-2 lg:py-3 px-4 lg:px-8 rounded-full border border-[#FFFFFF52]"
            variant={"outline"}
          >
            Launch GrindFi
            <Elbow />
          </Button>
        </Link>
      </div>

      {/* Mobile Logo */}
      <Link href="/" className="md:hidden flex-1">
        <div className="text-white font-bold text-xl">
          Get<span className="text-[#9844fc]">CULTD</span>
        </div>
      </Link>

      {/* Mobile Menu Drawer */}
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <button className="md:hidden p-2 hover:bg-muted rounded-md transition-colors">
            <Menu className="w-6 h-6 text-white" />
            <span className="sr-only">Open menu</span>
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <div className="max-h-[80vh] overflow-y-auto p-6">
            <DrawerTitle className="text-lg font-semibold sr-only">
              Menu
            </DrawerTitle>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-1 mb-6">
              {routes.map((route) => {
                const isActive =
                  route.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(route.href);
                return (
                  <Link
                    key={route.href}
                    prefetch
                    href={route.href}
                    onClick={() => setOpen(false)}
                    className={`transition-colors p-3 flex items-center gap-2 rounded-lg ${
                      isActive
                        ? "text-primary bg-[#272728]"
                        : "text-muted-foreground hover:text-primary hover:bg-[#272728]"
                    }`}
                  >
                    <span>{route.label}</span>
                  </Link>
                );
              })}

              {/* Launch GrindFi */}
              <Link
                prefetch
                target="_blank"
                href="http://try.getcultd.com/form"
                onClick={() => setOpen(false)}
                className="transition-colors p-3 flex items-center gap-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-[#272728]"
              >
                <span>Launch GrindFi</span>
                <Elbow />
              </Link>

              {/* Docs */}
              <Link
                prefetch
                href="/docs"
                onClick={() => setOpen(false)}
                className={`transition-colors p-3 flex items-center gap-2 rounded-lg ${
                  pathname.startsWith("/docs")
                    ? "text-primary bg-[#272728]"
                    : "text-muted-foreground hover:text-primary hover:bg-[#272728]"
                }`}
              >
                <span>Docs</span>
                <Elbow />
              </Link>
            </nav>

            {/* Divider */}
            <div className="w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent my-6" />

            {/* Social Links Section */}
            <div className="mb-6">
              <p className="text-gray-400 text-sm font-medium mb-4 text-center">
                Follow Us
              </p>
              <div className="flex items-center justify-center gap-6">
                <Link
                  href="https://www.linkedin.com/company/getcultd"
                  target="_blank"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-110"
                  onClick={() => setOpen(false)}
                >
                  <Linkedin className="w-5 h-5" />
                </Link>
                <Link
                  href="https://x.com/getcultd"
                  target="_blank"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-110"
                  onClick={() => setOpen(false)}
                >
                  <Twitter className="w-5 h-5" />
                </Link>
                <Link
                  href="https://t.me/getcultd"
                  target="_blank"
                  className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-110"
                  onClick={() => setOpen(false)}
                >
                  <svg
                    fill="currentColor"
                    width="20"
                    height="20"
                    viewBox="0 0 32 32"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                  >
                    <path d="M16 0.5c-8.563 0-15.5 6.938-15.5 15.5s6.938 15.5 15.5 15.5c8.563 0 15.5-6.938 15.5-15.5s-6.938-15.5-15.5-15.5zM23.613 11.119l-2.544 11.988c-0.188 0.85-0.694 1.056-1.4 0.656l-3.875-2.856-1.869 1.8c-0.206 0.206-0.381 0.381-0.781 0.381l0.275-3.944 7.181-6.488c0.313-0.275-0.069-0.431-0.482-0.156l-8.875 5.587-3.825-1.194c-0.831-0.262-0.85-0.831 0.175-1.231l14.944-5.763c0.694-0.25 1.3 0.169 1.075 1.219z" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent my-6" />

            {/* Mobile EarningHeaderButtons */}
            <div>
              <EarningHeaderButtons toggleMenu={() => setOpen(false)} />
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </header>
  );
}
