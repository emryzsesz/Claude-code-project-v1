import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServicePortfolio from "@/components/ServicePortfolio";
import PricingSection from "@/components/PricingSection";
import { AUTHOR_PRICING } from "@/lib/pricing";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";
import Section from "@/components/Section";
import FeatureCards from "@/components/FeatureCards";
import ProcessSteps from "@/components/ProcessSteps";
import CTASection from "@/components/CTASection";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import SectionReveal, {
  SectionTransitionStyle,
} from "@/components/motion/SectionReveal";

export const metadata: Metadata = {
  title: "Author Growth and Book Promotion",
  description:
    "Emryz Digital helps authors build a readership with author websites, launch campaigns, email list building, and book promotion support.",
  openGraph: {
    title: "Book Trailers and Author Growth | Emryz Digital",
    description:
      "Emryz Digital helps authors build a readership with author websites, launch campaigns, email list building, and book promotion support.",
    url: "/services/author-growth",
    siteName: "Emryz Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Trailers and Author Growth | Emryz Digital",
    description:
      "Emryz Digital helps authors build a readership with author websites, launch campaigns, email list building, and book promotion support.",
  },
};

const included = [
  "Author websites that showcase your books and make it easy to buy or borrow them",
  "Launch campaign planning for new releases",
  "Email list building so you can reach readers directly",
  "Social content and promotion calendars",
  "Amazon and Goodreads page optimization",
  "Advance reader copy and review campaign coordination",
];

const channels = [
  "Amazon author pages and book listings",
  "Goodreads profile and book pages",
  "Email newsletters sent directly to your readers",
  "Social platforms where your readers already spend time",
];

const steps = [
  {
    title: "Discovery Call",
    description:
      "We learn about your book, your genre, your current audience, and your goals for this release.",
  },
  {
    title: "Plan and Proposal",
    description:
      "You receive a promotion plan and a fixed price built around your timeline and budget.",
  },
  {
    title: "Build and Launch",
    description:
      "We build your author website, prepare your campaign materials, and coordinate your launch window.",
  },
  {
    title: "Grow and Support",
    description:
      "We keep working after launch day, since most books sell steadily over time, not only in the first week.",
  },
];

const transitionStyles: SectionTransitionStyle[] = ["wipe", "radial", "curtain"];

export default function AuthorGrowthPage() {
  return (
    <>
      <PageHero
        eyebrow="Author Growth"
        title="Author growth and book promotion"
        description="Writing the book is only half the job. We help authors build a readership, plan a launch, and keep selling long after release day. Book trailers start from $80."
        videoSrc="/video/author-growth.mp4"
        posterSrc="/video/author-growth-poster.jpg"
        ctaLabel="Start a Project"
        ctaHref="/contact"
      />

      <ServicePortfolio
        heading="Book trailers we have made"
        intro="Cinematic trailers for real authors. Press play to watch right here."
        projects={PORTFOLIO_PROJECTS.filter(
          (p) => p.category === "Author Growth" && (p.youtubeId || p.videoSrc)
        )}
      />

      <PricingSection pricing={AUTHOR_PRICING} ctaHref={"/contact"} />

      <SectionReveal style={transitionStyles[0]}>
        <Section className="bg-mist">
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

      <SectionReveal style={transitionStyles[1]}>
        <Section>
          <Reveal>
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
              Who this is for
            </h2>
          </Reveal>
          <RevealGroup className="mt-8 grid gap-6 text-base leading-7 text-navy/70 sm:grid-cols-3">
            <RevealItem>
              <p>
                First time authors preparing for a launch and building an
                online presence from scratch.
              </p>
            </RevealItem>
            <RevealItem>
              <p>
                Authors with several books already out who want a stronger
                website and a clearer promotion plan.
              </p>
            </RevealItem>
            <RevealItem>
              <p>
                Independently published and traditionally published authors
                alike. Our approach adjusts to how you publish.
              </p>
            </RevealItem>
          </RevealGroup>
        </Section>
      </SectionReveal>

      <SectionReveal style={transitionStyles[2]}>
        <Section className="bg-mist">
          <Reveal>
            <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
              Platforms
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-navy/70">
              We meet readers where they already are, and we build systems
              you can keep using long after our work together ends.
            </p>
          </Reveal>
          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2" role="list">
            {channels.map((channel) => (
              <RevealItem
                key={channel}
                role="listitem"
                className="rounded-2xl border border-border-soft bg-white p-6 text-base leading-7 text-navy/80"
              >
                {channel}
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
        heading="Ready to reach more readers?"
        body="Tell us about your book and your timeline, and we will show you exactly how we can help you launch and grow."
      />
    </>
  );
}
