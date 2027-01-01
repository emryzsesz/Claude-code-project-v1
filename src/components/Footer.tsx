import Link from "next/link";
import Container from "./Container";
import FooterLogo from "./FooterLogo";
import Reveal from "./motion/Reveal";
import { InstagramIcon, LinkedInIcon, XIcon } from "./icons";
import { BOOKING_URL, INSTAGRAM_URL, LINKEDIN_URL, X_URL } from "@/lib/contact";

const SOCIALS = [
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedInIcon },
  { label: "Instagram", href: INSTAGRAM_URL, Icon: InstagramIcon },
  { label: "X", href: X_URL, Icon: XIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy">
      <div aria-hidden="true" className="h-1 bg-green" />
      <Container className="pb-16 pt-20 text-center">
        <Reveal>
          <FooterLogo />
          <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-lime">
            Websites. POS Solutions. Growth.
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/60">
            Emryz Digital helps small businesses and independent authors grow
            online. We build websites on Wix and Squarespace, set up POS
            solutions on Toast and Square, and run promotion campaigns for
            authors who want more readers.
          </p>
        </Reveal>
      </Container>

      <Container className="grid gap-10 border-t border-white/10 py-14 sm:grid-cols-3">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Services
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li>
              <Link
                href="/services/web-design"
                className="hover:text-lime"
                data-cursor-label="view"
              >
                Web Design and Redesign
              </Link>
            </li>
            <li>
              <Link
                href="/services/pos-solutions"
                className="hover:text-lime"
                data-cursor-label="view"
              >
                POS Solutions
              </Link>
            </li>
            <li>
              <Link
                href="/services/ai-video-ads"
                className="hover:text-lime"
                data-cursor-label="view"
              >
                AI Video Ads and Book Trailers
              </Link>
            </li>
            <li>
              <Link
                href="/services/author-growth"
                className="hover:text-lime"
                data-cursor-label="view"
              >
                Author Growth
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li>
              <Link href="/about" className="hover:text-lime" data-cursor-label="view">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-lime" data-cursor-label="view">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-lime" data-cursor-label="view">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-lime" data-cursor-label="view">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li>
              <a
                href="mailto:hello@emryzdigital.com"
                className="hover:text-lime"
                data-cursor-label="open"
              >
                hello@emryzdigital.com
              </a>
            </li>
            <li>
              <a
                href="tel:+2348165993286"
                className="hover:text-lime"
                data-cursor-label="open"
              >
                +234 816 599 3286
              </a>
            </li>
            <li>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-lime"
                data-cursor-label="book"
              >
                Book a free 30-minute call
              </a>
            </li>
          </ul>
          <ul className="mt-6 flex items-center gap-4 text-white/60">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Emryz Digital on ${label}`}
                  className="hover:text-lime"
                  data-cursor-label="open"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="text-center text-xs text-white/50">
          <p>Copyright {year} Emryz Digital. All rights reserved.</p>
        </Container>
      </div>
    </footer>
  );
}
