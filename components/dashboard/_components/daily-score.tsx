import { Campaign } from "@/app/types";
import Image from "next/image";

const data = (campaign: Campaign) => {
  const initData = [
    {
      image: "/assets/x-profile-card.png",
      title: `Add ${campaign.projectHandle} to your X profile`,
    },
    {
      image: "/assets/x-website-card.png",
      title: `Use ${
        campaign.projectWebsite
          ? campaign.projectWebsite
              .replace("https://", "")
              .replace("http://", "")
              .replace("www.", "")
          : "getcultd.com"
      } as your X website`,
    },
    {
      image: "/assets/follow-x-card.png",
      title: `Follow ${campaign.projectHandle} on X`,
    },
  ];

  if (campaign.tokenTicker !== "") {
    initData.push({
      image: "/assets/tag-cultd-card.png",
      title: `Tag ${campaign.projectHandle} and ${
        campaign.tokenTicker.startsWith("$")
          ? campaign.tokenTicker
          : "$" + campaign.tokenTicker
      } on X posts`,
    });
  } else {
    initData.push({
      image: "/assets/tag-cultd-card.png",
      title: `Tag ${campaign.projectHandle} on X posts`,
    });
  }

  return initData;
};

export default function DailyScore({ campaign }: { campaign: Campaign }) {
  return (
    <div className="relative w-full flex-col max-w-[1130px] flex px-16 py-14 text-white gap-14 border border-[#3C4043] rounded-3xl bg-[rgba(202,_202,_2_02,_0.03)] ">
      <div className="w-full">
        <h2 className="text-3xl text-center font-bold leading-10 ">
          How To Increase <br /> Your{" "}
          <span className="text-[#9747FF]">Daily Scores</span>?
        </h2>
      </div>
      <div className="flex md:flex-row flex-col md:gap-0 gap-10 items-center justify-between">
        {data(campaign).map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-between gap-16"
          >
            <Image src={item.image} alt={item.title} width={200} height={200} />
            <p className="text-lg max-w-[190px] text-center font-medium leading-7 break-words overflow-hidden">
              {item.title}
            </p>
          </div>
        ))}
      </div>

      <Image
        src="/assets/top-gradient.png"
        alt="top gradient"
        width={1024}
        height={1024}
        className="absolute top-0 pointer-events-none"
      />
      <Image
        src="/assets/bottom-gradient.png"
        alt="bottom gradient"
        width={1024}
        height={1024}
        className="absolute bottom-0 pointer-events-none"
      />
    </div>
  );
}
