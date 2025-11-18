import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowRight, ChevronRight, Circle } from "lucide-react";

export function Hero() {
  // Reusable style classes
  const sectionContainer = "max-w-[800px] relative z-10 mt-16 space-y-6";
  const sectionHeading =
    "text-white text-2xl md:text-3xl font-bold text-center";
  const sectionText =
    "space-y-4 text-[#FFFFFF9E] text-sm md:text-base leading-relaxed text-left";
  const bulletPoint = "flex items-start gap-3 text-[#FFFFFF9E]";
  const bulletIcon = "text-[#2DFFB5] w-2 h-2 mt-2 fill-current";
  const bulletText = "text-sm md:text-base";
  const buttonBase =
    "text-white font-medium leading-5 py-6 px-20 text-center items-center justify-center h-auto font-base";
  const decorativeSquare =
    "absolute w-[57.1px] h-[57.1px] z-0 pointer-events-none border-[1px] border-[#FFFFFF0F] bg-[#FFFFFF0D]";

  return (
    <div className="relative flex flex-col max-w-screen-2xl w-full mx-auto items-center gap-8 px-4 [font-family:var(--font-inter)]">
      {/* SEO Keywords - Hidden for Search Engines */}
      <div className="sr-only">
        <h2>Web3 Social Media Rewards Platform</h2>
        <p>
          Earn cryptocurrency tokens, bitcoin rewards, crypto airdrops,
          blockchain rewards, DeFi tokens, social media monetization, Twitter
          earning, X rewards, Web3 community, crypto influencer rewards,
          decentralized social platform, blockchain social network, NFT rewards,
          crypto social media, Web3 earning platform, social token rewards,
          crypto community engagement, blockchain social rewards, DeFi social
          platform, crypto content creator rewards
        </p>
      </div>

      {/* Pill Element */}
      <div className="z-10 relative flex text-white items-center justify-center md:px-5 md:py-5 px-3 py-3 shadow-custom-inner border border-muted/30 rounded-full bg-[linear-gradient(90deg,_rgba(255,_255,_255,_0.03)_0%,_rgba(206,_206,_206,_0.05)_48.5%,_rgba(153,_153,_153,_0.06)_100%)] mt-8">
        <p className="md:text-base text-[#FFFFFF9E] text-center md:font-medium text-xs">
          Web3{" "}
          <span className="text-white font-bold">&quot;Full Stack&quot;</span>{" "}
          Growth Engine
        </p>
      </div>

      {/* Main Heading */}
      <div className="md:max-w-[900px] relative z-10">
        <h1 className="text-white text-center md:text-5xl md:font-bold md:leading-[130%] text-3xl font-bold leading-[130%]">
          🔥 Web3 Needs You — Earn Tokens for the{" "}
          <span className="text-[#2DFFB5]">Attention</span> You{" "}
          <span className="text-custom-purple">Create</span>
        </h1>
      </div>

      {/* Subheading */}
      <p className="text-lg max-w-[600px] md:text-xl text-white text-center md:font-medium relative z-10">
        GrindFi turns your posts into points, your points into tokens. Connect
        your X account, tweet about projects you like, and compete for daily top
        spots.
      </p>

      {/* Bullet Points */}
      <div className="max-w-[700px] relative z-10 space-y-3">
        {[
          "Earn tokens daily even if you don't have 10K followers.",
          "You think you need to be an X influencer to earn? Wrong.",
          "Get token rewards without filling out quests or spamming tags.",
          "The truth about airdrops: most go to bots. This doesn't.",
          "Support projects you believe in. Support = rewards.",
        ].map((text, index) => (
          <div key={index} className={bulletPoint}>
            <Circle className={bulletIcon} />
            <p className={bulletText}>{text}</p>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex md:flex-row flex-col items-center justify-center gap-6 md:mt-8 relative z-10">
        <Link href="/" prefetch>
          <Button variant="purpleGradient" className={buttonBase}>
            Start Earning
          </Button>
        </Link>

        <Link href="https://app.getcultd.com/log-in" target="_blank" prefetch>
          <Button variant="blackGradient" className={buttonBase}>
            Launch <span className="font-bold">GrindFi</span>
          </Button>
        </Link>
      </div>

      {/* Message to the Real Ones */}
      <div className={`${sectionContainer} text-left`}>
        <h2 className={sectionHeading}>👋 A Message to the Real Ones</h2>

        <div className={sectionText}>
          <p>Let&apos;s be honest: Web3 runs on attention.</p>

          <p>
            But too often, the loudest voices — the early supporters, the X
            warriors, the believers — get left behind. You hype. You post. You
            tag. You meme. You drop alpha. And what do you get?
          </p>

          <div className="space-y-1 text-left">
            {["Nothing.", "No credit.", "No rewards.", "No recognition."].map(
              (text, index) => (
                <p key={index} className="text-red-400">
                  {text}
                </p>
              ),
            )}
          </div>

          <p className="text-white font-semibold text-lg">That ends now.</p>

          <div className="space-y-2">
            <p className="text-[#2DFFB5] font-semibold">
              GrindFi flips the script.
            </p>
            <p>If you bring the hype — you get rewarded.</p>
            <p>If your posts move the needle — we track it.</p>
            <p>If your content spreads — you rise.</p>
          </div>

          <div className="text-white text-xl font-bold flex items-center justify-center gap-2">
            <span>Post</span>
            <ChevronRight className="w-5 h-5" />
            <span>Rank</span>
            <ChevronRight className="w-5 h-5" />
            <span>Earn</span>
          </div>
          <p className="text-white">It&apos;s that simple.</p>

          <p>
            This isn&apos;t another spammy airdrop or &quot;retweet to
            enter&quot; loop.
          </p>
          <p>
            This is{" "}
            <span className="text-custom-purple font-bold">Grind-to-Earn</span>{" "}
            — built for the real OGs, creators, KOLs, and voices who actually
            move markets.
          </p>
        </div>
      </div>

      {/* How it Works */}
      <div className={`${sectionContainer} text-left`}>
        <h2 className={sectionHeading}>🛠 How it Works</h2>

        <div className={sectionText}>
          <p>
            Every post you make about a partnered project gets picked up by our
            system. We measure its impact — not just likes or vanity numbers,
            but real reach:
          </p>

          <div className="space-y-2 ml-6">
            {[
              "Who saw it",
              "Who interacted",
              "Who followed",
              "Who talked back",
            ].map((text, index) => (
              <p key={index}>• {text}</p>
            ))}
          </div>

          <p className="text-[#2DFFB5] font-semibold">
            The more traction, the more tokens.
          </p>
          <p>No cap. No middleman. No begging for credit.</p>

          <p>You don&apos;t need a massive audience.</p>
          <p>You don&apos;t need to be a massive influencer.</p>
          <p className="text-white font-semibold">
            You just need to be real — and loud.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div>
              <h3 className="text-red-400 font-semibold mb-3">
                Say goodbye to:
              </h3>
              <div className="space-y-2 text-sm">
                {[
                  "Dead-end Telegram giveaways",
                  "Farming quests for zero value",
                  "Airdrops that go straight to bots",
                  '"Shill groups" full of fake love',
                ].map((text, index) => (
                  <p key={index}>• {text}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[#2DFFB5] font-semibold mb-3">
                Say hello to:
              </h3>
              <div className="space-y-2 text-sm">
                {[
                  "Weekly or End-of-Campaign token rewards — straight to your wallet",
                  "Reputation that builds with every post",
                  "A leaderboard that resets every 24h (every day's a new shot)",
                  "Projects actually watching — looking for new champions",
                  "A chance to let your X account work for you",
                ].map((text, index) => (
                  <p key={index}>• {text}</p>
                ))}
              </div>
            </div>
          </div>

          <p>Post manually if you want.</p>
          <p>Or connect your account and let our AI co-pilot help you shine.</p>

          <p className="text-white font-semibold">
            This is your hustle, your grind, your time.
          </p>
          <p>No forms. No fluff. Just results.</p>
        </div>
      </div>

      {/* To the Believers */}
      <div className={`${sectionContainer} text-left`}>
        <h2 className={sectionHeading}>🫂 To the Believers</h2>

        <div className={sectionText}>
          <p>
            If you&apos;re tired of getting left behind while the noise-makers
            get the bag...
          </p>
          <p>
            If you&apos;re early, active, and actually give a damn about Web3...
          </p>
          <p>
            If you&apos;re building, posting, creating, tagging, sharing — every
            day…
          </p>

          <p className="text-[#2DFFB5] font-semibold text-lg">
            Then GrindFi was built for you.
          </p>

          <p>
            And if you&apos;re a Web3 founder reading this — wondering how to
            activate your own believers — now you know what&apos;s possible.
          </p>
          <p>You don&apos;t need to rent hype anymore.</p>
          <p>You can build it. Organically. On-chain. On X.</p>
          <p className="text-white font-semibold">We&apos;ll help you do it.</p>
        </div>
      </div>

      {/* Call to Action */}
      <div className={`${sectionContainer} text-center`}>
        <h2 className={sectionHeading}>
          🏆 Your Attention Is Capital. Start Getting Paid for It.
        </h2>

        <div className="space-y-2 text-[#FFFFFF9E]">
          <p className="text-[#2DFFB5] font-semibold">GrindFi is live.</p>
          <p>Get in. Make noise. Win daily.</p>
          <p className="text-white font-semibold">
            Let&apos;s show Web3 what real community looks like.
          </p>
        </div>

        <div className="pt-6 border-t border-muted/30 mt-8">
          <p className="text-white font-semibold">— The GetCULTD Team</p>
          <p className="text-[#FFFFFF9E] italic">
            We believe in the believers.
          </p>
        </div>
      </div>

      {/* Why Join GrindFi */}
      <div className={`${sectionContainer} text-left mt-20`}>
        <h2 className={sectionHeading}>Why Join GrindFi:</h2>

        <div className="space-y-3">
          {[
            "Earn token rewards based on real post performance",
            "You don't need a big following to win",
            "Rewards go straight to your wallet, daily",
            "Compete on a daily leaderboard that resets every 24h",
            "Your X activity = your reputation and income",
            "Post manually or use our AI posting agent",
            "Say goodbye to spammy airdrops and fake giveaways",
            "Built for OGs, creators, micro-KOLs, and believers",
            "Projects are watching — get discovered as a true community voice",
            "Finally, a way to earn for being early, loud, and real",
          ].map((text, index) => (
            <div key={index} className={bulletPoint}>
              <Circle className={bulletIcon} />
              <p className={bulletText}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* For Founders/CMOs */}
      <div className={`${sectionContainer} text-center mb-16 mt-20`}>
        <h2 className={sectionHeading}>💼 Are You a Web3 Founder or a CMO?</h2>

        <div className="space-y-4 text-[#FFFFFF9E] text-sm md:text-base leading-relaxed">
          <p>
            GrindFi isn&apos;t just a reward system — it&apos;s a community
            engine.
          </p>
          <p>
            Let us help you turn your believers into a growth machine — without
            renting fake hype.
          </p>
        </div>

        <Link
          href="https://app.getcultd.com/log-in"
          prefetch
          target="_blank"
          className="flex items-center justify-center"
        >
          <Button
            variant="purpleGradient"
            className={`${buttonBase} mt-6 flex gap-2`}
          >
            <ArrowRight className="w-4 h-4" />
            Launch a GrindFi now
          </Button>
        </Link>
      </div>

      {/* Background Images - Positioned at the top of the page */}
      <Image
        src="/assets/hero-eclipse-1.png"
        alt="GrindFi Web3 rewards platform decorative background eclipse element"
        width={1024}
        height={1024}
        className="absolute top-[-100px] left-1/2 -translate-x-1/2 pointer-events-none z-0"
        priority
      />
      <Image
        src="/assets/hero-bg.png"
        alt="GrindFi crypto earning platform hero background featuring Web3 social media rewards"
        width={2048}
        height={2048}
        className="absolute left-1/2 top-[200px] h-[571px] max-w-[1200px] -translate-x-1/2 z-0 pointer-events-none"
        priority
      />
      <div className={`${decorativeSquare} top-[550px] left-[110px]`} />
      <div className={`${decorativeSquare} top-[42px] right-16`} />
      <div className={`${decorativeSquare} top-[100px] right-[120px]`} />
    </div>
  );
}
