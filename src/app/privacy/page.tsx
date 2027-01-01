import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Emryz Digital collects, uses and protects the information you share with me.",
  openGraph: {
    title: "Privacy Policy | Emryz Digital",
    description:
      "How Emryz Digital collects, uses and protects the information you share with me.",
    url: "/privacy",
    siteName: "Emryz Digital",
    type: "website",
  },
};

const sections: LegalSection[] = [
  {
    heading: "Who I am",
    body: [
      `Emryz Digital is a small studio run by Emmanuel Okodogbe in Lagos, Nigeria. It builds websites, sets up POS systems, and makes AI video ads and book trailers. You can reach me at ${CONTACT_EMAIL}.`,
    ],
  },
  {
    heading: "What I collect",
    body: [
      "When you use the contact form, book a call, or message me on WhatsApp or email, I receive the details you choose to send, such as your name, email address, phone number, business or book details, and your message.",
      "When you work with me, I may also receive project material such as logos, photos, manuscripts, menus, and access to accounts you invite me into, for example a website builder or POS dashboard.",
      "My hosting provider, Vercel, records standard technical data when you visit, such as your IP address, browser type, and the pages requested. I use it to keep the site running and secure.",
    ],
  },
  {
    heading: "How I use it",
    body: [
      "I use your information to reply to you, quote and deliver the work you ask for, and keep records of my agreement. I do not sell your information and I do not send marketing to people who have not asked to hear from me.",
    ],
  },
  {
    heading: "Account access and client material",
    body: [
      "If you give me access to an account, I use it only for the agreed project. I ask for invited access or a separate user where the platform allows it, so that you never need to share your own password. When the project ends, you can remove my access at any time.",
      "I do not publish client material without your permission. If I would like to show finished work in my portfolio, I ask first.",
    ],
  },
  {
    heading: "Who else sees it",
    body: [
      "Your details pass through the tools I use to run the business, including email, WhatsApp, Calendly for bookings, and the platforms I build on for you, such as Wix, Squarespace, Toast, or Square. Each has its own privacy policy. I share information only as needed to do the work, or if the law requires it.",
    ],
  },
  {
    heading: "How long I keep it",
    body: [
      "I keep project records for as long as I need them to support the work and for my own records, then delete them when they are no longer needed. You can ask me to delete your information sooner.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      `You can ask to see, correct, or delete the information I hold about you at any time by emailing ${CONTACT_EMAIL}. I will reply within a reasonable time.`,
    ],
  },
  {
    heading: "Changes",
    body: [
      "I may update this policy from time to time. The date at the top shows when it last changed.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="What I collect, why I collect it, and how I look after it."
      updated="January 1, 2027"
      sections={sections}
    />
  );
}
