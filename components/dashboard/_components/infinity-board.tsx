import { Campaign } from "@/app/types";
import InfinityTable from "./infinity-table";

export default function InfinityBoard({ campaign }: { campaign: Campaign }) {
  return (
    <div className="flex flex-col items-center justify-center w-full gap-8 sm:gap-10 md:gap-16 px-4 sm:px-6">
      <div className="flex flex-col items-center text-white justify-center gap-3 sm:gap-4 md:gap-6 w-full">
        <h2 className="text-2xl sm:text-3xl md:text-5xl text-center font-bold leading-tight md:leading-[114%] w-full">
          {campaign.name} Infinity Board
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-center font-light leading-normal sm:leading-relaxed md:leading-9 max-w-full sm:max-w-[700px] md:max-w-[820px] text-muted-foreground capitalize">
          Infinity Board shows the total of all scores and rewards for all brand
          ambassadors. Data will be updated at{" "}
          <span className="text-white font-bold"> 23:59:59 UTC</span> every day.
        </p>
      </div>
      <div className="w-full max-w-[1130px] overflow-x-auto">
        <InfinityTable campaign={campaign} />
      </div>
    </div>
  );
}
