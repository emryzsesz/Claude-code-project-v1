import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms for working with Emryz Digital: pricing, payment, revisions, delivery, ownership and support.",
  openGraph: {
    title: "Terms of Service | Emryz Digital",
    description:
      "The terms for working with Emryz Digital: pricing, payment, revisions, delivery, ownership and support.",
    url: "/terms",
    siteName: "Emryz Digital",
    type: "website",
  },
};

const sections: LegalSection[] = [
  {
    heading: "About these terms",
    body: [
      "These terms apply when you hire Emryz Digital for a website, POS setup, AI video ad, book trailer, or author growth work. The scope and price of each project are agreed in writing before work starts, and that agreement sits alongside these terms.",
    ],
  },
  {
    heading: "Pricing and payment",
    body: [
      "Prices on this site are starting prices in US dollars. The final price is confirmed in writing before any work begins. Larger projects can be split into milestones, for example half upfront and the rest on delivery.",
      "Work begins once the agreed payment or first milestone is received.",
    ],
  },
  {
    heading: "Timelines",
    body: [
      "The turnaround times shown on each service page are estimates that start once we have payment and everything we need from you, such as content, logos, scripts, or account access. Delays in receiving those can move the delivery date.",
    ],
  },
  {
    heading: "Revisions",
    body: [
      "Each package lists its included revision rounds. A revision is a change to work we have already delivered. A new direction, a new script, or extra pages or deliverables count as new work and are quoted separately.",
    ],
  },
  {
    heading: "Support after delivery",
    body: [
      "POS setup packages include 14 days of support after delivery to fix issues in what we configured. Ongoing maintenance is a separate monthly service where offered.",
    ],
  },
  {
    heading: "What you provide",
    body: [
      "You confirm that you own, or have permission to use, the content you send us, including text, images, music, manuscripts, and brand assets. You are responsible for the accuracy of the information you give us, such as menu prices, tax settings, and business details.",
      "Where we work inside your accounts, we do so through access you grant, and you stay the owner of those accounts.",
    ],
  },
  {
    heading: "Ownership",
    body: [
      "Once the agreed price is paid in full, you own the final deliverables made for you. Before that, we keep the rights to them. Tools, templates, and methods we use across projects stay ours.",
      "Unless you tell us otherwise, we may show finished work in our portfolio. Tell us and we will leave it out or hide client details.",
    ],
  },
  {
    heading: "No guarantees of results",
    body: [
      "We do the work carefully, but we cannot promise business results such as sales, reviews, rankings, followers, or ad performance. These depend on many factors outside our control. We never buy or fake reviews, and we follow the rules of platforms such as Amazon and Goodreads.",
      "AI video work uses licensed synthetic voices and tools. We do not clone real people's voices.",
    ],
  },
  {
    heading: "Cancellation and refunds",
    body: [
      "If you need to stop a project, tell us in writing. Work already completed and delivered up to that point is payable. If we cannot deliver what we agreed, we will discuss a fair refund of the unused part of your payment.",
    ],
  },
  {
    heading: "Liability",
    body: [
      "To the extent the law allows, our liability for any project is limited to the amount you paid us for that project. We are not responsible for losses that come from third-party platforms, such as an account suspension or a change to a platform's rules.",
    ],
  },
  {
    heading: "Questions",
    body: [`Email ${CONTACT_EMAIL} and we will get back to you.`],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      description="Plain-language terms for working with Emryz Digital."
      updated="January 1, 2027"
      sections={sections}
    />
  );
}
