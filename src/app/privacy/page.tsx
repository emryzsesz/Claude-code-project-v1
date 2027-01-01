import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Emryz Digital collects, uses and protects the information you share with us.",
  openGraph: {
    title: "Privacy Policy | Emryz Digital",
    description:
      "How Emryz Digital collects, uses and protects the information you share with us.",
    url: "/privacy",
    siteName: "Emryz Digital",
    type: "website",
  },
};

const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      `Emryz Digital is a small studio run by Emmanuel Okodogbe in Lagos, Nigeria. It builds websites, sets up POS systems, and makes AI video ads and book trailers. You can reach us at ${CONTACT_EMAIL}.`,
    ],
  },
  {
    heading: "What we collect",
    body: [
      "When you use the contact form, book a call, or message us on WhatsApp or email, we receive the details you choose to send, such as your name, email address, phone number, business or book details, and your message.",
      "When you work with us, we may also receive project material such as logos, photos, manuscripts, menus, and access to accounts you invite us into, for example a website builder or POS dashboard.",
      "Our hosting provider, Vercel, records standard technical data when you visit, such as your IP address, browser type, and the pages requested. We use it to keep the site running and secure.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your information to reply to you, quote and deliver the work you ask for, and keep records of our agreement. We do not sell your information and we do not send marketing to people who have not asked to hear from us.",
    ],
  },
  {
    heading: "Account access and client material",
    body: [
      "If you give us access to an account, we use it only for the agreed project. We ask for invited access or a separate user where the platform allows it, so that you never need to share your own password. When the project ends, you can remove our access at any time.",
      "We do not publish client material without your permission. If we would like to show finished work in our portfolio, we ask first.",
    ],
  },
  {
    heading: "Who else sees it",
    body: [
      "Your details pass through the tools we use to run the business, including email, WhatsApp, Calendly for bookings, and the platforms we build on for you, such as Wix, Squarespace, Toast, or Square. Each has its own privacy policy. We share information only as needed to do the work, or if the law requires it.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep project records for as long as we need them to support the work and for our own records, then delete them when they are no longer needed. You can ask us to delete your information sooner.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      `You can ask to see, correct, or delete the information we hold about you at any time by emailing ${CONTACT_EMAIL}. We will reply within a reasonable time.`,
    ],
  },
  {
    heading: "Changes",
    body: [
      "We may update this policy from time to time. The date at the top shows when it last changed.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="What we collect, why we collect it, and how we look after it."
      updated="January 1, 2027"
      sections={sections}
    />
  );
}
