import type { Metadata } from "next";
import Section from "@/components/Section";
import CTASection from "@/components/CTASection";
import PageHero from "@/components/PageHero";
import StatsSection from "@/components/StatsSection";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import SectionReveal, {
  SectionTransitionStyle,
} from "@/components/motion/SectionReveal";
import PixelAccent from "@/components/PixelAccent";
import Button from "@/components/Button";
import { WHATSAPP_AUDIT_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About",
  description:
    "Emryz Digital is a small team focused on websites, POS solutions, and author growth. Learn about our approach and the platforms we work in.",
  openGraph: {
    title: "About Emmanuel Okodogbe | Emryz Digital",
    description:
      "Emryz Digital is a small team focused on websites, POS solutions, and author growth. Learn about our approach and the platforms we work in.",
    url: "/about",
    siteName: "Emryz Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Emmanuel Okodogbe | Emryz Digital",
    description:
      "Emryz Digital is a small team focused on websites, POS solutions, and author growth. Learn about our approach and the platforms we work in.",
  },
};

const platforms = [
  "Wix",
  "Squarespace",
  "WordPress",
  "Toast",
  "Square",
  "Clover",
  "DoorDash",
  "Uber Eats",
  "Amazon",
  "Goodreads",
];

const values = [
  {
    title: "Depth over breadth",
    description:
      "We chose four focus areas on purpose. That focus lets us go deep on Wix, Squarespace, Toast, Square and AI video instead of spreading thin across dozens of tools.",
  },
  {
    title: "Plain language",
    description:
      "We explain what we are doing and why, in terms that make sense even if you have never touched a website builder or a POS dashboard before.",
  },
  {
    title: "Ownership at handoff",
    description:
      "Everything we build is set up so you own it fully. You get the logins, the training, and the ability to run things without us if you ever choose to.",
  },
  {
    title: "Steady follow through",
    description:
      "A launch date is a milestone, not a finish line. We stay available after go live, because that is when most of the real questions show up.",
  },
];

const transitionStyles: SectionTransitionStyle[] = ["wipe", "radial", "curtain"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Emryz Digital"
        title="Websites. POS. AI video. Growth."
        description="Built around one idea. Small businesses and independent authors deserve the same level of digital support that large companies take for granted."
        videoSrc="/video/about.mp4"
        posterSrc="/video/about-poster.jpg"
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[320px_1fr]">
          <Reveal className="mx-auto w-56 sm:w-72 lg:w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/founder/emmanuel-okodogbe.webp"
              alt="Emmanuel Okodogbe, founder of Emryz Digital"
              width={640}
              height={640}
              className="h-auto w-full rounded-full shadow-[0_24px_48px_-16px_rgba(15,45,76,0.25)]"
            />
          </Reveal>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-green">
              Meet the founder
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-navy sm:text-4xl">
              Hi, I&apos;m Emmanuel Okodogbe
            </h2>
            <p className="mt-4 text-base leading-7 text-navy/70">
              I started Emryz Digital to give small businesses and authors
              the kind of setup big companies take for granted: a website
              that sells, a POS that tells the truth, and video that gets
              people to stop scrolling.
            </p>
            <p className="mt-4 text-base leading-7 text-navy/70">
              I work from Lagos, Nigeria with clients in the US, the UK and
              beyond, on your business hours. When you hire Emryz Digital,
              you talk to me, the person doing the work.
            </p>
            <p className="mt-4 text-base leading-7 text-navy/70">
              Certified by Google (Ads Video), HubSpot (Digital Marketing)
              and Meta (Digital Marketing Associate).
            </p>
            <figure className="mt-8 rounded-2xl border-l-4 border-green bg-navy-tint p-6">
              <blockquote className="text-lg font-medium leading-8 text-navy">
                &ldquo;He has a real gift for handling challenging situations
                with both professionalism and genuine care.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-navy/60">
                Evita, Business Plan and Brand Strategy Client &middot; 5.0 on Fiverr
              </figcaption>
            </figure>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href={WHATSAPP_AUDIT_URL} variant="primary">
                Book a Free Audit on WhatsApp
              </Button>
              <Button href="https://www.linkedin.com/in/emryz/" variant="ghost">
                Connect on LinkedIn
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <SectionReveal style={transitionStyles[0]}>
        <Section className="overflow-hidden bg-mist">
          <PixelAccent corner="top-right" />
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-green">
              Who we are
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-navy sm:text-4xl">
              What drives the work
            </h2>
            <p className="mt-4 text-base leading-7 text-navy/70">
              We focus on four areas where we can make the biggest
              difference: websites, point of sale systems, AI video, and
              book promotion. That focus means we know our tools well and we do
              not waste your time or your budget learning on the job.
            </p>
          </Reveal>
          <RevealGroup className="mt-14 grid gap-10 sm:grid-cols-2">
            {values.map((value) => (
              <RevealItem key={value.title}>
                <h3 className="text-xl font-semibold text-navy">{value.title}</h3>
                <p className="mt-3 text-base leading-7 text-navy/70">
                  {value.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      </SectionReveal>

      <SectionReveal style={transitionStyles[1]}>
        <StatsSection />
      </SectionReveal>

      <SectionReveal style={transitionStyles[2]}>
        <Section>
          <Reveal>
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
              Platforms we work in every week
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-navy/70">
              We keep this list short so we can stay genuinely good at each
              one, rather than spreading our attention across every platform
              on the market.
            </p>
          </Reveal>
          <RevealGroup className="mt-10 flex flex-wrap gap-3" role="list">
            {platforms.map((platform) => (
              <RevealItem
                key={platform}
                role="listitem"
                className="rounded-full border border-border-soft bg-white px-6 py-3 text-sm font-semibold text-navy"
              >
                {platform}
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      </SectionReveal>

      <CTASection
        heading="Want to work with us?"
        body="Reach out and tell us what you are working on. We will let you know honestly whether we are the right fit."
      />
    </>
  );
}
