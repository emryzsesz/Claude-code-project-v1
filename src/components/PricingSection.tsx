import Section from "./Section";
import Button from "./Button";
import { CheckIcon } from "./icons";
import Reveal, { RevealGroup, RevealItem } from "./motion/Reveal";
import type { ServicePricing } from "@/lib/pricing";

/**
 * Pricing packages followed by a short FAQ, shown below a service
 * page's portfolio. Content lives in src/lib/pricing.ts.
 */
export default function PricingSection({
  pricing,
  ctaHref,
  id = "pricing",
}: {
  pricing: ServicePricing;
  ctaHref: string;
  id?: string;
}) {
  return (
    <>
      <Section id={id} className="bg-mist">
        <Reveal>
          <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
            {pricing.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-navy/70">
            {pricing.intro}
          </p>
        </Reveal>
        <RevealGroup className="mt-10 grid gap-6 lg:grid-cols-3" role="list">
          {pricing.tiers.map((tier) => (
            <RevealItem
              key={tier.name}
              role="listitem"
              className={`flex flex-col rounded-2xl border bg-white p-7 ${
                tier.highlight
                  ? "border-green shadow-[0_24px_48px_-16px_rgba(15,45,76,0.18)]"
                  : "border-border-soft"
              }`}
            >
              <h3 className="text-lg font-semibold text-navy">{tier.name}</h3>
              <p className="mt-3 text-4xl font-semibold text-navy">
                <span className="mr-1 text-sm font-medium text-navy/60">From</span>
                {tier.from}
              </p>
              <p className="mt-3 text-sm leading-6 text-navy/70">{tier.blurb}</p>
              <ul className="mt-5 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-6 text-navy/80">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-green" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-1 border-t border-border-soft pt-4 text-sm text-navy/70">
                <div className="flex justify-between gap-4">
                  <dt>Turnaround</dt>
                  <dd className="text-right font-medium text-navy">{tier.timeline}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Revisions</dt>
                  <dd className="text-right font-medium text-navy">{tier.revisions}</dd>
                </div>
              </dl>
              <div className="mt-auto pt-6">
                <Button
                  href={ctaHref}
                  variant={tier.highlight ? "primary" : "ghost"}
                  className="w-full"
                >
                  {pricing.ctaLabel}
                </Button>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <p className="mt-6 text-sm leading-6 text-navy/60">{pricing.note}</p>
      </Section>

      <Section>
        <Reveal>
          <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
            Frequently asked questions
          </h2>
        </Reveal>
        <div className="mt-8 divide-y divide-border-soft rounded-2xl border border-border-soft bg-white">
          {pricing.faqs.map((faq) => (
            <details key={faq.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green">
                {faq.q}
                <span
                  aria-hidden="true"
                  className="text-xl font-normal text-green transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-base leading-7 text-navy/70">{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
