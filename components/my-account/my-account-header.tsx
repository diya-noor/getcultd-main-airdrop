import Image from "next/image";
import { memo } from "react";

export const MyAccountHeader = memo(function MyAccountHeader() {
  return (
    <>
      {/* Decorative element */}
      <Image
        src="/assets/squares.png"
        alt="squares"
        width={72}
        height={72}
        className="absolute left-4 top-10 size-12 sm:size-[72px] z-0 pointer-events-none animate-pulse"
      />

      {/* My Account Heading */}
      <h3 className="text-center mt-14 text-2xl sm:text-[30px] font-bold capitalize [text-shadow:0px_4px_40.8px_#FFF] mb-6 sm:mb-10">
        My Account
      </h3>
    </>
  );
});
