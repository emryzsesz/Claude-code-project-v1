import Section from "./Section";
import PageHero from "./PageHero";

export type LegalSection = { heading: string; body: string[] };

export default function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-navy/60">Last updated: {updated}</p>
          {sections.map((section) => (
            <div key={section.heading} className="mt-10">
              <h2 className="text-2xl font-semibold text-navy">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-base leading-7 text-navy/80">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
