import Image from "next/image";
import ProjectTable from "./_components/project-table";

export default function StartEarning() {
  return (
    <div className="relative w-full container mx-auto flex flex-col items-center justify-center bg-contain bg-no-repeat bg-center gap-6 sm:gap-8 md:gap-12 px-4 md:px-0">
      <div className="w-full max-w-[600px] md:max-w-[780px] relative mt-4 sm:mt-6 z-10">
        <p className="text-white text-center text-2xl sm:text-3xl md:text-4xl font-bold leading-[130%]">
          Join the <span className="text-custom-purple">DAILY GRIND</span>: post
          on X, earn scores, climb the leaderboard, and compete for{" "}
          <span className="text-[#2cffb5]">rewards</span> from top Web3
          projects!
        </p>
      </div>
      <div className="w-full max-w-full lg:container md:px-4 z-10 text-white overflow-x-auto">
        <ProjectTable />
      </div>
      <Image
        src="/assets/hero-eclipse-1.png"
        alt="hero eclipse 1"
        width={1024}
        height={1024}
        className="absolute top-[-70px] sm:top-[-75px] md:top-[-100px] pointer-events-none"
      />
      <Image
        src="/assets/hero-bg.png"
        alt="hero bg"
        width={2048}
        height={2048}
        className="absolute blur-[2px] left-1/2 top-1/2 w-full max-w-[1200px] h-auto aspect-[1200/571] -translate-x-1/2 z-0 -translate-y-1/2 pointer-events-none"
      />
      <div className="absolute w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] md:w-[57.1px] md:h-[57.1px] top-[80%] sm:top-[633px] left-[5%] sm:left-[110px] z-0 pointer-events-none border-[1px] border-[#FFFFFF0F] bg-[#FFFFFF0D]"></div>
      <div className="absolute w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] md:w-[57.1px] md:h-[57.1px] top-[10%] sm:top-[42px] right-[5%] sm:right-16 z-0 pointer-events-none border-[1px] border-[#FFFFFF0F] bg-[#FFFFFF0D]"></div>
      <div className="absolute w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] md:w-[57.1px] md:h-[57.1px] top-[15%] sm:top-[100px] right-[15%] sm:right-[120px] z-0 pointer-events-none border-[1px] border-[#FFFFFF0F] bg-[#FFFFFF0D]"></div>
    </div>
  );
}
