export type PricingTier = {
  name: string;
  from: string;
  blurb: string;
  features: string[];
  timeline: string;
  revisions: string;
  highlight?: boolean;
};

export type Faq = { q: string; a: string };

export type ServicePricing = {
  heading: string;
  intro: string;
  tiers: PricingTier[];
  note: string;
  ctaLabel: string;
  faqs: Faq[];
};

const PAYMENT_FAQ: Faq = {
  q: "How does payment work?",
  a: "We agree the price in writing before any work starts. Larger projects can be split into milestones, for example half upfront and the rest on delivery.",
};

const TIMEZONE_FAQ: Faq = {
  q: "What time zone do you work in?",
  a: "I am based in Lagos, Nigeria, and I work during your business hours, so US and UK clients get replies in the same working day.",
};

export const WEB_PRICING: ServicePricing = {
  heading: "Website packages",
  intro:
    "Fixed prices for Wix and Squarespace websites. You see the full price before we start.",
  tiers: [
    {
      name: "Starter",
      from: "$500",
      blurb: "A clean, fast site for a small business that needs to be found and trusted.",
      features: [
        "Up to 5 pages",
        "Mobile friendly design",
        "Contact form and basic SEO setup",
        "Your logo, colors and content placed for you",
      ],
      timeline: "5 to 7 business days",
      revisions: "2 revision rounds",
    },
    {
      name: "Business",
      from: "$900",
      blurb: "For businesses that need to take bookings, show a full menu or sell online.",
      features: [
        "Up to 10 pages",
        "Online booking or a small shop",
        "Google Business and analytics setup",
        "Copy polish on key pages",
      ],
      timeline: "7 to 12 business days",
      revisions: "2 revision rounds",
      highlight: true,
    },
    {
      name: "Custom",
      from: "$1,500",
      blurb: "Redesigns, larger sites and anything with special requirements.",
      features: [
        "Full redesign of an existing site",
        "Larger page counts and content migration",
        "Custom sections and integrations",
        "Quoted after a short call",
      ],
      timeline: "Agreed in the quote",
      revisions: "Agreed in the quote",
    },
  ],
  note: "Prices are in USD. Every project includes 14 days of support after launch. Final price is confirmed in writing before work starts.",
  ctaLabel: "Get a Quote",
  faqs: [
    {
      q: "Wix or Squarespace, which should I choose?",
      a: "It depends on what you need to do. Tell me about your business and I will recommend one before you spend anything.",
    },
    {
      q: "Can you redesign my existing website?",
      a: "Yes. A redesign usually sits in the Business or Custom package depending on size. Send me the link and I will quote it.",
    },
    {
      q: "Do I own the website?",
      a: "Yes. The site is built in your own account, so you keep full control after handover.",
    },
    {
      q: "What do I need to give you?",
      a: "Your logo, photos and a rough idea of the pages you want. If you do not have copy ready, I will help you shape it.",
    },
    PAYMENT_FAQ,
    TIMEZONE_FAQ,
  ],
};

export const POS_PRICING: ServicePricing = {
  heading: "POS setup packages",
  intro:
    "A fixed price in writing before I touch your account. Start with the free Revenue Leak Audit if you are not sure what you need.",
  tiers: [
    {
      name: "Square Setup",
      from: "$300",
      blurb: "A single location running on Square, set up properly the first time.",
      features: [
        "Menu or item library build",
        "Taxes, tips and discounts",
        "Printers and devices connected",
        "Walkthrough for you and your staff",
      ],
      timeline: "3 to 7 business days",
      revisions: "14 days of support",
    },
    {
      name: "Toast Rebuild",
      from: "$800",
      blurb: "A full Toast menu and workflow rebuild. Most projects land between $800 and $1,500.",
      features: [
        "Menus, modifiers and pricing",
        "Kitchen routing and printers",
        "Employee roles and tip policy",
        "Go-live support",
      ],
      timeline: "1 to 2 weeks",
      revisions: "14 days of support",
      highlight: true,
    },
    {
      name: "Multi-location and Care",
      from: "$1,500",
      blurb: "Several locations or an ongoing relationship after launch.",
      features: [
        "Multi-unit menu audits and cleanup",
        "Consistent menus across locations",
        "Monthly maintenance available from $200 a month",
        "Quoted after a short call",
      ],
      timeline: "Agreed in the quote",
      revisions: "Agreed in the quote",
    },
  ],
  note: "Prices are in USD. Your price is confirmed in writing before work starts.",
  ctaLabel: "Get a Quote",
  faqs: [
    {
      q: "Will you work inside my live account?",
      a: "Only with the access you give me, and only after we agree the price and the plan. For live restaurants I build changes hidden first, then switch over when you are ready.",
    },
    {
      q: "Toast or Square, which is right for me?",
      a: "It depends on your size, menu and how you serve. The free audit will tell you, and I will say so honestly if you do not need to switch.",
    },
    {
      q: "What does the free Revenue Leak Audit cover?",
      a: "A look at your menu, pricing, modifiers and settings for the places money is quietly lost, with a short list of fixes.",
    },
    {
      q: "Do you offer ongoing support?",
      a: "Yes. Every project includes 14 days of support, and monthly maintenance is available from $200 a month.",
    },
    PAYMENT_FAQ,
    TIMEZONE_FAQ,
  ],
};

export const VIDEO_PRICING: ServicePricing = {
  heading: "AI video ad packages",
  intro:
    "Short, scroll-stopping ads for TikTok, Reels, YouTube and Meta. Book trailers are priced on the Author Growth page.",
  tiers: [
    {
      name: "Single Ad",
      from: "$60",
      blurb: "One 15 to 30 second ad to test an idea or a product.",
      features: [
        "Script and storyboard approved first",
        "Captions, voiceover and music",
        "Vertical format for social",
        "Licensed synthetic voices only",
      ],
      timeline: "3 to 5 business days",
      revisions: "2 revision rounds",
    },
    {
      name: "3 Ad Pack",
      from: "$165",
      blurb: "Three ads with different hooks, so you can see what your audience responds to.",
      features: [
        "Three ads, three angles",
        "Captions, voiceover and music",
        "Cuts for TikTok, Reels and Shorts",
        "Hook variations for ad testing",
      ],
      timeline: "5 to 8 business days",
      revisions: "2 revision rounds per ad",
      highlight: true,
    },
    {
      name: "Monthly 8 Ads",
      from: "$400",
      blurb: "A steady stream of fresh creative for brands that run ads every week.",
      features: [
        "Eight ads a month",
        "Planned hooks and a monthly content plan",
        "All platform cuts included",
        "One point of contact",
      ],
      timeline: "Weekly delivery",
      revisions: "2 revision rounds per ad",
    },
  ],
  note: "Prices are in USD. Final price depends on length and complexity and is confirmed in writing before production starts.",
  ctaLabel: "Get a Free Video Idea",
  faqs: [
    {
      q: "Do I see anything before I pay for production?",
      a: "Yes. You see the script and storyboard first, so you know what you are getting before the video is made.",
    },
    {
      q: "Is the AI voice a real person's voice?",
      a: "No. I use licensed synthetic voices only and never clone a real person's voice or likeness.",
    },
    {
      q: "Can I use the video in paid ads?",
      a: "Yes. Ads are made for organic posting and for paid campaigns on Meta, TikTok and YouTube.",
    },
    {
      q: "What do you need from me?",
      a: "Your product or business details, any photos you already have, and where the ad will run. I handle the hook, script and edit.",
    },
    PAYMENT_FAQ,
    TIMEZONE_FAQ,
  ],
};

export const AUTHOR_PRICING: ServicePricing = {
  heading: "Book trailer packages",
  intro:
    "Cinematic trailers for authors. You get a free script and storyboard first, and I only produce the trailer once you approve it and pay.",
  tiers: [
    {
      name: "Teaser",
      from: "$80",
      blurb: "A short teaser to introduce your book and build curiosity.",
      features: [
        "30 to 45 seconds",
        "Cover and key lines on screen",
        "Music and captions",
        "Vertical or horizontal format",
      ],
      timeline: "3 to 5 business days",
      revisions: "1 revision round",
    },
    {
      name: "Cinematic",
      from: "$200",
      blurb: "A full cinematic trailer built around your story, genre and tone.",
      features: [
        "60 to 90 seconds",
        "Free script and storyboard first",
        "Music, sound design and captions",
        "Cinematic AI scenes shaped to your book",
      ],
      timeline: "5 to 7 business days",
      revisions: "2 revision rounds",
      highlight: true,
    },
    {
      name: "Premium",
      from: "$350",
      blurb: "The full trailer package for a launch.",
      features: [
        "Up to 90 seconds",
        "Cinematic and vertical cuts",
        "Voiceover narration",
        "Free script and storyboard first",
      ],
      timeline: "7 to 10 business days",
      revisions: "2 revision rounds",
    },
  ],
  note: "Prices are in USD. The free book visibility audit is separate and costs nothing.",
  ctaLabel: "Send Me Your Book",
  faqs: [
    {
      q: "What do you need to start?",
      a: "Your Amazon link or book description and what you want the trailer to feel like. I draft the script and storyboard for free.",
    },
    {
      q: "Do I pay before you start?",
      a: "You get the free script and storyboard first. I produce the trailer after you approve it and pay.",
    },
    {
      q: "Do you promise sales or reviews?",
      a: "No. A trailer gives readers a reason to click, but I do not promise sales, and I never buy or fake reviews. Everything follows Amazon and Goodreads rules.",
    },
    {
      q: "Can I use the trailer anywhere?",
      a: "Yes. You can use it on your website, social media, Amazon author page and ads.",
    },
    PAYMENT_FAQ,
    TIMEZONE_FAQ,
  ],
};
