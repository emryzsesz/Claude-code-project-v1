import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import FeatureCards from "@/components/FeatureCards";
import ProcessSteps from "@/components/ProcessSteps";
import CTASection from "@/components/CTASection";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import SectionReveal, {
  SectionTransitionStyle,
} from "@/components/motion/SectionReveal";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";
import { WHATSAPP_VIDEO_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "AI Video Ads and Book Trailers",
  description:
    "Emryz Digital makes AI video ads, product promo videos and cinematic book trailers for TikTok, Instagram Reels, YouTube and Meta ads.",
};

const included = [
  "AI video ads for restaurants, shops and service businesses",
  "Product promo videos from the photos you already have",
  "Cinematic book trailers for new releases and backlist titles",
  "Vertical cuts for TikTok, Reels and YouTube Shorts",
  "Captions, voiceover and music, ready to post or run as ads",
  "Short clips cut from your podcast, webinar or long video",
];

const audiences = [
  "Restaurants, cafes and food brands that need fresh video every week without a film crew.",
  "Shops and service businesses running Meta or TikTok ads that need creatives that stop the scroll.",
  "Authors and publishers who want a trailer that makes readers click Buy.",
];

const steps = [
  {
    title: "Brief",
    description:
      "You tell us the product, the audience and where the video will run. We suggest the angle and the hook.",
  },
  {
    title: "Storyboard",
    description:
      "You see the scenes, script and style before we make anything, so there are no surprises.",
  },
  {
    title: "Produce",
    description:
      "We create the video with AI visuals, editing, captions, voiceover and music, sized for each platform.",
  },
  {
    title: "Deliver and Revise",
    description:
      "You get ready to post files, plus revisions until it is right.",
  },
];

const transitionStyles: SectionTransitionStyle[] = ["wipe", "radial", "curtain"];

const videos = PORTFOLIO_PROJECTS.filter((project) => project.youtubeId);

export default function AiVideoAdsPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Video Ads and Book Trailers"
        title="Video that makes people stop scrolling"
        description="AI video ads, product promos and cinematic book trailers for TikTok, Reels, YouTube and Meta. Studio quality without the studio budget."
        videoSrc="/video/author-growth.mp4"
        posterSrc="/video/author-growth-poster.jpg"
        ctaLabel="Book a Free Video Idea Call"
        ctaHref={WHATSAPP_VIDEO_URL}
      />

      <SectionReveal style={transitionStyles[0]}>
        <Section className="bg-mist">
          <Reveal>
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
              Recent work
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-navy/70">
              Real projects for real clients. Click any video to watch it on
              YouTube.
            </p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-8 sm:grid-cols-2">
            {videos.map((video) => (
              <RevealItem key={video.id}>
                <a
                  href={`https://youtu.be/${video.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-2xl border border-border-soft bg-white"
                  data-cursor-label="play"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                    alt={`${video.title} video`}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-navy">
                      {video.title}
                    </h3>
                    {video.client && (
                      <p className="mt-1 text-sm font-semibold text-green">
                        {video.client}
                      </p>
                    )}
                  </div>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      </SectionReveal>

      <SectionReveal style={transitionStyles[1]}>
        <Section>
          <Reveal>
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
              What you get
            </h2>
          </Reveal>
          <div className="mt-10">
            <FeatureCards items={included} />
          </div>
        </Section>
      </SectionReveal>

      <SectionReveal style={transitionStyles[2]}>
        <Section className="bg-mist">
          <Reveal>
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
              Who this is for
            </h2>
          </Reveal>
          <RevealGroup className="mt-8 grid gap-6 text-base leading-7 text-navy/70 sm:grid-cols-3">
            {audiences.map((audience) => (
              <RevealItem key={audience}>
                <p>{audience}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      </SectionReveal>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
            How it works
          </h2>
        </Reveal>
        <div className="mt-12">
          <ProcessSteps steps={steps} />
        </div>
      </Section>

      <CTASection
        heading="Want a video idea for your business or book?"
        body="Message us on WhatsApp with what you sell or what your book is about. We will send back a free video concept and hook."
        buttonLabel="Get a Free Video Idea"
        buttonHref={WHATSAPP_VIDEO_URL}
      />
    </>
  );
}
