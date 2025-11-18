"use client";

import { useState } from "react";
import Link from "next/link";
import { Telegram } from "../icons/telegram";
import { X } from "../icons/x";
import { Button } from "./button";
import { Menu, X as XIcon } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="max-w-screen-2xl mx-auto flex items-center justify-between px-4 sm:px-8 lg:px-14 py-4 lg:py-7 z-20 relative">
      {/* Desktop Navigation */}
      <div className="hidden ms-auto md:flex items-center justify-center gap-4 lg:gap-6 z-10">
        <Link target="_blank" href="https://app.getcultd.com/log-in">
          <Button
            className="text-white truncate min-h-10 lg:min-h-11 text-sm lg:text-base font-semibold py-2 lg:py-3 px-4 lg:px-8 rounded-full border border-[#FFFFFF52]"
            variant={"outline"}
          >
            Launch GrindFi
          </Button>
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden text-white p-2 focus:outline-none"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <XIcon size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-black/90 backdrop-blur-sm flex flex-col w-full p-4 gap-4 shadow-lg md:hidden z-30">
          <div className="flex items-center justify-center gap-6 mb-4">
            <Link href={"https://t.me/getCultd"} target="_blank">
              <Telegram />
            </Link>

            <Link href={"https://twitter.com/getCultd"} target="_blank">
              <X />
            </Link>
          </div>

          <Link href="/" className="w-full">
            <Button
              className="w-full text-white truncate min-h-11 text-base font-semibold py-3 px-8 rounded-full border border-[#FFFFFF52]"
              variant={"outline"}
            >
              Start Earning
            </Button>
          </Link>
          <Link href="/leaderboard" className="w-full">
            <Button
              className="w-full text-white truncate min-h-11 text-base font-semibold py-3 px-8 rounded-full border border-[#FFFFFF52]"
              variant={"outline"}
            >
              Leaderboard
            </Button>
          </Link>

          <Link
            target="_blank"
            href="https://app.getcultd.com/log-in"
            className="w-full"
          >
            <Button
              className="w-full text-white truncate min-h-11 text-base font-semibold py-3 px-8 rounded-full border border-[#FFFFFF52]"
              variant={"outline"}
            >
              Launch GrindFi
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}
