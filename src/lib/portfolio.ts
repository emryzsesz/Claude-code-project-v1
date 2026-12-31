export const PORTFOLIO_CATEGORIES = [
  "Wix",
  "Squarespace",
  "POS",
  "Author Growth",
  "AI Video",
  "Website",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type PortfolioProject = {
  id: string;
  title: string;
  category: PortfolioCategory;
  summary: string;
  image?: string;
  client?: string;
  youtubeId?: string;
  /** Self-hosted video under /public, played inline. */
  videoSrc?: string;
  videoPoster?: string;
  url?: string;
  hoverLabel?: string;
  /** Full-length screenshots shown in the pop-up viewer, top to bottom. */
  gallery?: string[];
};

/**
 * Entries marked client: "Concept design" or "Concept video" are practice
 * or spec pieces, not client work. Everything else is a client project.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "wix-1",
    title: "Proceeds Solution LLC",
    category: "Wix",
    summary:
      "A company that helps homeowners, heirs, and estate representatives recover unclaimed surplus funds after a foreclosure or tax sale. We built a full Wix site that explains the recovery process in plain language, walks visitors through eligibility, and backs every claim with trust signals and an FAQ. The result is a clear path from a visitor asking if they are owed money to a submitted eligibility check.",
    image: "/images/portfolio/wix-2.jpg",
    gallery: ["/images/portfolio/full/proceeds-solution.webp"],
    url: "https://www.proceedssolution.com/",
  },
  {
    id: "wix-2",
    title: "Legacy Response",
    category: "Wix",
    summary:
      "A nonprofit software company behind three connected products, aKinder Volunteer, aKinder Wellness, and aKinder Chat, each aimed at strengthening community health and volunteer engagement. We built a Wix Studio site that introduces all three products clearly, backs the mission with a founder quote, and gives nonprofits an easy path to request a demo. The result is a site that turns a broad mission into three understandable offers nonprofits can act on.",
    image: "/images/portfolio/wix-1.jpg",
    gallery: ["/images/portfolio/full/legacy-response.webp"],
    url: "https://xiomaramio.wixstudio.com/legacyresponse",
  },
  {
    id: "squarespace-2",
    title: "The Tour Pals",
    category: "Squarespace",
    summary:
      "A VIP theme park tour company guiding families through Disney, Universal, and Epic Universe parks across Florida and California. We built a vibrant Squarespace site with a free trip planning call, real guest testimonials, and a results strip showing over 500 VIP tours delivered a year, a 98 percent satisfaction rate, and over 200 reviews. The result is a site that turns a big, once in a lifetime trip decision into an easy booked call.",
    image: "/images/portfolio/squarespace-2.jpg",
    gallery: ["/images/portfolio/full/the-tour-pals.webp"],
    url: "https://www.thetourpals.com/",
  },
  {
    id: "web-aura",
    title: "Aura & Atelier: Interior Design Studio",
    category: "Website",
    client: "Concept design",
    summary:
      "A warm, editorial website concept for an interior design studio: curated collections, an end-to-end services section, a before and after slider, a room inspiration gallery, shoppable decor and a project enquiry form.",
    image: "/images/portfolio/aura-atelier.webp",
    gallery: ["/images/portfolio/full/aura-atelier.webp"],
  },
  {
    id: "web-pro-kraft",
    title: "Pro Kraft Cleaning",
    category: "Website",
    client: "Concept design",
    summary:
      "A bold, conversion-focused website for a residential and commercial cleaning company: trust stats, service cards, a three-step booking flow, before and after results and customer reviews, all leading to Book Now.",
    image: "/images/portfolio/pro-kraft.webp",
    gallery: ["/images/portfolio/full/pro-kraft-1.webp", "/images/portfolio/full/pro-kraft-2.webp"],
  },
  {
    id: "web-ember-ash",
    title: "Ember & Ash: Street Food Truck",
    category: "Website",
    client: "Concept design",
    summary:
      "A dark, appetite-first website concept for a food truck: best sellers with prices, the full menu, the story behind the truck, reviews and Order Now buttons throughout.",
    image: "/images/portfolio/ember-ash.webp",
    gallery: ["/images/portfolio/full/ember-ash.webp"],
  },
  {
    id: "web-velvet-crown",
    title: "Velvet Crown: Luxury Hair Salon",
    category: "Website",
    client: "Concept design",
    summary:
      "An elegant salon website concept: signature services, a drag-to-reveal transformation slider, stylist profiles, three pricing packages, bridal services and an online booking form.",
    image: "/images/portfolio/velvet-crown.webp",
    gallery: ["/images/portfolio/full/velvet-crown.webp"],
  },
  {
    id: "web-form-club",
    title: "Form Club: Fitness Coaching",
    category: "Website",
    client: "Concept design",
    summary:
      "An energetic fitness website concept built around a 7-day reset offer: simple programs, a three-step how-it-works section and strong Start Your Reset calls to action.",
    image: "/images/portfolio/form-club.webp",
    gallery: ["/images/portfolio/full/form-club.webp"],
  },
  {
    id: "web-thrivewell",
    title: "ThriveWell: Health Coaching",
    category: "Website",
    client: "Concept design",
    summary:
      "A calm wellness coaching website concept: coaching programs, a four-step path to results, client stories, coach profile, three pricing tiers, a 21-day challenge and a consultation booking form.",
    image: "/images/portfolio/thrivewell.webp",
    gallery: ["/images/portfolio/full/thrivewell.webp"],
  },
  {
    id: "web-zenflow",
    title: "Zenflow: Yoga & Wellness Studio",
    category: "Website",
    client: "Concept design",
    summary:
      "A clean, calming website concept for a yoga studio: class types, wellness programs, upcoming workshops, a blog, member testimonials and Book a Class buttons throughout.",
    image: "/images/portfolio/zenflow.webp",
    gallery: ["/images/portfolio/full/zenflow.webp"],
  },
  {
    id: "web-phantasm",
    title: "Phantasm: Halloween Costume Store",
    category: "Website",
    client: "Concept design",
    summary:
      "A dark, cinematic ecommerce concept for a costume brand: collections, new arrivals with prices and ratings, a three-question costume finder quiz, customer reviews and a newsletter signup.",
    image: "/images/portfolio/phantasm.webp",
    gallery: ["/images/portfolio/full/phantasm.webp"],
  },
  {
    id: "web-lustre",
    title: "Lustre: Car Detailing",
    category: "Website",
    client: "Concept design",
    summary:
      "A sleek, dark website concept for a car detailing business: service cards, a before and after slider, three pricing packages, reviews, a three-step process and a booking form with map.",
    image: "/images/portfolio/lustre.webp",
    gallery: ["/images/portfolio/full/lustre.webp"],
  },
  {
    id: "web-lumina",
    title: "Lumina Skincare",
    category: "Website",
    client: "Concept design",
    summary:
      "A natural, earthy skincare brand concept: brand philosophy, a four-step routine builder, a skin quiz, best sellers with Add to Cart, and a studio location section.",
    image: "/images/portfolio/lumina.webp",
    gallery: ["/images/portfolio/full/lumina.webp"],
  },
  {
    id: "web-clean-cut",
    title: "Clean Cut: Lawn Care",
    category: "Website",
    client: "Concept design",
    summary:
      "A bold lawn care website concept: trust stats, six services, why choose us, a three-step booking process, before and after results, reviews and Book Now calls to action.",
    image: "/images/portfolio/clean-cut.webp",
    gallery: ["/images/portfolio/full/clean-cut.webp"],
  },
  {
    id: "web-skinora",
    title: "Skinora: Skincare Clinic",
    category: "Website",
    client: "Concept design",
    summary:
      "A soft, feminine website concept for a skincare clinic: services, why choose us, a booking section, client results and a skincare blog.",
    image: "/images/portfolio/skinora.webp",
    gallery: ["/images/portfolio/full/skinora.webp"],
  },
  {
    id: "pos-master-fresh",
    title: "Master Fresh: Toast Menu Build",
    category: "POS",
    client: "Master Fresh, Toast POS",
    summary:
      "This restaurant's Toast account had every dish set up as its own separate menu, which made the staff screen and reports hard to use. We cleared it out and rebuilt it properly: one master menu, clear Food and Drinks groups, 7 dishes and 8 drinks with the right pricing, 84 changes checked and published. Watch the full build from day one to live menu.",
    videoSrc: "/video/portfolio/master-fresh-toast-build.mp4",
    videoPoster: "/video/portfolio/master-fresh-toast-build-poster.jpg",
  },
  {
    id: "pos-baguette-bistro",
    title: "Baguette Bistro: Square POS Build",
    category: "POS",
    client: "Vietnamese restaurant, Square POS",
    summary:
      "The owner's Square account had 32 auto-generated placeholder items that didn't match her real menu, all with no set price. We cleared them and rebuilt from scratch: 53 items across 6 categories, 16 and 24 oz drink sizes, 17 modifier sets with smart rules, dining options, customer name capture and item codes that match the menu on her counter TV. She came back for a second phase: 39 Side Dish and Catering items.",
    videoSrc: "/video/portfolio/baguette-bistro-square-build.mp4",
    videoPoster: "/video/portfolio/baguette-bistro-square-build-poster.jpg",
  },
  {
    id: "pos-world-of-desserts",
    title: "World of Desserts: Square POS Overhaul",
    category: "POS",
    client: "Cafe and food truck, Square POS",
    summary:
      "The cafe and food truck were split across two Square locations, with devices scattered and leftover variations cluttering items. We merged everything into one cafe location, routed drinks to the barista and food to the kitchen, set up syrup and flavour modifiers, ticket numbers on every order, a spend $100 get $5 off loyalty reward, and a curated online menu customers can order from for pickup.",
    videoSrc: "/video/portfolio/world-of-desserts-square-overhaul.mp4",
    videoPoster: "/video/portfolio/world-of-desserts-square-overhaul-poster.jpg",
  },
  {
    id: "pos-pizzeria-stripe",
    title: "Pizzeria: Online Payments Fix",
    category: "POS",
    client: "Poster POS, Poster Site and Stripe",
    summary:
      "An artisanal pizzeria's online card payments kept failing at checkout. We traced it in the Stripe logs to an old key still saved in Poster Site, cleared it, connected the current keys and tested end to end. Card, Apple Pay and Google Pay now work, the first live online payment went through, and the order landed in Poster POS paid by card.",
    videoSrc: "/video/portfolio/pizzeria-poster-stripe-fix.mp4",
    videoPoster: "/video/portfolio/pizzeria-poster-stripe-fix-poster.jpg",
  },
  {
    id: "pos-pizzeria-inventory",
    title: "Pizzeria: Inventory and Recipe Cleanup",
    category: "POS",
    client: "Poster POS inventory",
    summary:
      "A pizzeria's stock showed negative balances across the kitchen, so reports and food cost could not be trusted. We rebuilt the slice recipes from the whole pizza, counted all four warehouses, cleared 143 phantom Tiramisu sales by fixing its production area, and left the team a bilingual English and Spanish guide so it stays clean.",
    videoSrc: "/video/portfolio/pizzeria-poster-inventory-fix.mp4",
    videoPoster: "/video/portfolio/pizzeria-poster-inventory-fix-poster.jpg",
  },
  {
    id: "pos-cafe-square-fixes",
    title: "Cafe and Food Truck: Square Fixes",
    category: "POS",
    client: "Cafe and food truck, Square POS",
    summary:
      "Three quick fixes for a cafe and food truck on Square: a menu item that now prints in the kitchen, an in-store cookie with four flavours against two online that now match, and a live online menu that shows just Chocolate Chip and Peanut Butter. Printer routing and the online menu both working as intended.",
    videoSrc: "/video/portfolio/cafe-food-truck-square-fixes.mp4",
    videoPoster: "/video/portfolio/cafe-food-truck-square-fixes-poster.jpg",
  },
  {
    id: "pos-lakes-easy-hire",
    title: "Lakes Easy Hire: Booking System Setup",
    category: "POS",
    client: "Campervan hire, Booqable",
    summary:
      "A UK campervan hire business was taking bookings through a basic website. We set up Booqable as a proper booking system: the campervan as a bookable, tracked inventory item, every booking logged with pickup and return dates and times, day-based pricing, and invoices ready to send from each order.",
    videoSrc: "/video/portfolio/lakes-easy-hire-booqable-setup.mp4",
    videoPoster: "/video/portfolio/lakes-easy-hire-booqable-setup-poster.jpg",
  },
  {
    id: "pos-1",
    title: "The Wholesale Hair Guy",
    category: "POS",
    summary:
      "An online retailer selling hair extensions, closures, and accessories at wholesale pricing, with a catalog spanning bonnets, clip ins, glue, and HD closures in a full range of textures. We set up their Square account and built out the complete item library, organized into clear reporting categories with real pricing and live stock status for every product. The result is a catalog that is actually running, synced to their online store, ready to sell and easy for their team to keep current. Watch the walkthrough.",
    client: "Square POS and Square Online",
    image: "/images/portfolio/pos-1.jpg",
    hoverLabel: "Square POS Setup",
    videoSrc: "/video/portfolio/wholesale-hair-guy-square-build.mp4",
    videoPoster: "/video/portfolio/wholesale-hair-guy-square-build-poster.jpg",
  },
  {
    id: "author-marko",
    title: "The Fate Beyond Prophecy",
    category: "Author Growth",
    client: "Marko Prstec",
    summary:
      "A cinematic, documentary-style book trailer for a mystery thriller about a man who vanished after 12 years of research into ancient prophecies and secret organizations. Moody AI visuals, a narrated story and on-screen captions built to pull readers into the book.",
    videoSrc: "/video/portfolio/fate-beyond-prophecy-trailer.mp4",
    videoPoster: "/video/portfolio/fate-beyond-prophecy-trailer-poster.jpg",
  },
  {
    id: "author-adrienne",
    title: "Becoming a Great Thinker",
    category: "Author Growth",
    client: "Adrienne Roth, Be a Great Thinker series",
    summary:
      "A cinematic series trailer for a five-book collection on critical thinking and the great philosophers, from Socrates and Plato to Aristotle and Confucius. Big ideas told through history, science and everyday life, ending on the full series lined up so readers see every book.",
    videoSrc: "/video/portfolio/becoming-a-great-thinker-trailer.mp4",
    videoPoster: "/video/portfolio/becoming-a-great-thinker-trailer-poster.jpg",
  },
  {
    id: "author-living-light",
    title: "Living in the Light",
    category: "Author Growth",
    client: "Byron Edwards",
    summary:
      "A vertical trailer for a story of faith, purpose and transformation, following a man whose search for answers takes him through pain and back into the light. Warm cinematic visuals and bold captions made for TikTok, Reels and Shorts, ending on the book and where to buy it.",
    videoSrc: "/video/portfolio/living-in-the-light-trailer.mp4",
    videoPoster: "/video/portfolio/living-in-the-light-trailer-poster.jpg",
  },
  {
    id: "author-hidden-simulation",
    title: "The Hidden Simulation",
    category: "Author Growth",
    client: "Book trailer",
    summary:
      "A dark, documentary-style trailer built around a mysterious author whose identity can't be verified. Archive-style footage, slow reveals and minimal captions create a sense of unease that makes readers want to open the book.",
    videoSrc: "/video/portfolio/hidden-simulation-trailer.mp4",
    videoPoster: "/video/portfolio/hidden-simulation-trailer-poster.jpg",
  },
  {
    id: "author-empires-rosenberg",
    title: "Empires Lost: The Rosenberg Case",
    category: "Author Growth",
    client: "Michael G. Bergen, The Rutherford Chronicles Part 4",
    summary:
      "One episode from a series of short vertical trailers for a Cold War memoir. This one retells the 1953 Rosenberg spy case, from arrest and trial to the public outcry, then hands off to the book. Built to hook history readers on TikTok, Reels and Shorts.",
    videoSrc: "/video/portfolio/empires-lost-rosenberg-trailer.mp4",
    videoPoster: "/video/portfolio/empires-lost-rosenberg-trailer-poster.jpg",
  },
  {
    id: "author-looting",
    title: "The Looting of America",
    category: "Author Growth",
    client: "Richard Lira",
    summary:
      "A cinematic nonfiction trailer on power, money and government waste. Dark Capitol skylines, boardrooms and struggling families build the case, ending on a clean book reveal with the author's website and call to action.",
    videoSrc: "/video/portfolio/looting-of-america-trailer.mp4",
    videoPoster: "/video/portfolio/looting-of-america-trailer-poster.jpg",
  },
  {
    id: "author-ana",
    title: "Ana",
    category: "Author Growth",
    client: "Sanjib Das, JK Publications",
    summary:
      "A vertical trailer for a World War II historical novel of love, loss and hope: a family torn apart in the bombing of Kassel and a long road back to reunion. Built as a pre-launch teaser ending on Releasing Soon.",
    videoSrc: "/video/portfolio/ana-trailer.mp4",
    videoPoster: "/video/portfolio/ana-trailer-poster.jpg",
  },
  {
    id: "author-dead-sky",
    title: "Dead Sky",
    category: "Author Growth",
    client: "Justin Bell and Mike Kraus, Falling Shadows Book Six",
    summary:
      "A high-action trailer for a post-apocalyptic thriller: an attack on Washington, a nation in chaos and a fight to survive. Explosive AI visuals paced like a film trailer, ending on the cover and Available Now.",
    videoSrc: "/video/portfolio/dead-sky-trailer.mp4",
    videoPoster: "/video/portfolio/dead-sky-trailer-poster.jpg",
  },
  {
    id: "author-vanished",
    title: "Vanished",
    category: "Author Growth",
    client: "Mark Stephen Oneal",
    summary:
      "A gritty mystery trailer with glitch text, security-camera footage and a tense voiceover, built around a disappearance and the secrets behind it. Ends on the cover and the author's website.",
    videoSrc: "/video/portfolio/vanished-trailer.mp4",
    videoPoster: "/video/portfolio/vanished-trailer-poster.jpg",
  },
  {
    id: "author-war-of-colors",
    title: "The War of Colors",
    category: "Author Growth",
    client: "Marcel Robinson",
    summary:
      "A cinematic thriller trailer about America sliding into a second civil war: burning cities, closed borders and a father trying to get his family out. Ends on the cover with Amazon, Barnes and Noble and Apple Books.",
    videoSrc: "/video/portfolio/war-of-colors-trailer.mp4",
    videoPoster: "/video/portfolio/war-of-colors-trailer-poster.jpg",
  },
  {
    id: "author-human-code",
    title: "Human Code",
    category: "Author Growth",
    client: "Amr Fowzy",
    summary:
      "A tech thriller trailer about the data trail we leave every time we unlock a phone or search online. Glitchy visuals and fast captions build tension before the cover reveal.",
    videoSrc: "/video/portfolio/human-code-trailer.mp4",
    videoPoster: "/video/portfolio/human-code-trailer-poster.jpg",
  },
  {
    id: "author-first-responders",
    title: "First Responders",
    category: "Author Growth",
    client: "C.B. Garris",
    summary:
      "An emotional trailer honouring firefighters and paramedics: the calls they answer, the friends they lose and the next shift they still show up for.",
    videoSrc: "/video/portfolio/first-responders-trailer.mp4",
    videoPoster: "/video/portfolio/first-responders-trailer-poster.jpg",
  },
  {
    id: "author-precipice",
    title: "The Precipice",
    category: "Author Growth",
    client: "Sebastian Scott, The Worlds of Paladium",
    summary:
      "An epic fantasy trailer: a stolen relic, a world-consuming darkness and one unlikely hope. Sweeping AI landscapes paced like a film trailer.",
    videoSrc: "/video/portfolio/the-precipice-trailer.mp4",
    videoPoster: "/video/portfolio/the-precipice-trailer-poster.jpg",
  },
  {
    id: "author-chasing-vincent",
    title: "Chasing Vincent",
    category: "Author Growth",
    client: "Douglas Scott Ross",
    summary:
      "A pre-launch mystery trailer: a woman, a powerful family and a painting that shouldn't exist. Built as a Coming Soon teaser.",
    videoSrc: "/video/portfolio/chasing-vincent-trailer.mp4",
    videoPoster: "/video/portfolio/chasing-vincent-trailer-poster.jpg",
  },
  {
    id: "author-sublime-dominion",
    title: "Sublime Dominion",
    category: "Author Growth",
    client: "Maria Ian",
    summary:
      "A dark fantasy trailer of secrets, chains and visions, building to a final reveal of the cover.",
    videoSrc: "/video/portfolio/sublime-dominion-trailer.mp4",
    videoPoster: "/video/portfolio/sublime-dominion-trailer-poster.jpg",
  },
  {
    id: "author-crossing-divide",
    title: "Crossing the Divide",
    category: "Author Growth",
    client: "Robert B. Marcus",
    summary:
      "A leadership book trailer that opens on the cost of disengaged teams, then presents the book as the system to fix it. Includes a bulk and corporate orders call to action.",
    videoSrc: "/video/portfolio/crossing-the-divide-trailer.mp4",
    videoPoster: "/video/portfolio/crossing-the-divide-trailer-poster.jpg",
  },
  {
    id: "author-dating-dynamics",
    title: "The 12 Laws of Dating Dynamics",
    category: "Author Growth",
    client: "Manuel Santana",
    summary:
      "A punchy relationship book trailer about the power games in modern dating, ending with retailer logos and a signed-copy offer.",
    videoSrc: "/video/portfolio/dating-dynamics-trailer.mp4",
    videoPoster: "/video/portfolio/dating-dynamics-trailer-poster.jpg",
  },
  {
    id: "author-gold-mind",
    title: "Discover Your Gold Mind",
    category: "Author Growth",
    client: "David L. Shabazz, Ph.D",
    summary:
      "A motivational trailer showing how a change in mindset changes everything that follows, from hard times to the boardroom.",
    videoSrc: "/video/portfolio/discover-your-gold-mind-trailer.mp4",
    videoPoster: "/video/portfolio/discover-your-gold-mind-trailer-poster.jpg",
  },
  {
    id: "author-we-code-it",
    title: "This Is How We Code It",
    category: "Author Growth",
    client: "Jeff Miller",
    summary:
      "A trailer for a practical book on building and testing stock trading strategies with code. Clean tech visuals show what readers will learn.",
    videoSrc: "/video/portfolio/we-code-it-trailer.mp4",
    videoPoster: "/video/portfolio/we-code-it-trailer-poster.jpg",
  },
  {
    id: "author-abcs-rapture",
    title: "The ABCs of the Rapture",
    category: "Author Growth",
    client: "Pastor Michael Drotos",
    summary:
      "A devotional book trailer that makes a big topic simple, featuring the author, warm golden visuals and scripture-led captions.",
    videoSrc: "/video/portfolio/abcs-of-the-rapture-trailer.mp4",
    videoPoster: "/video/portfolio/abcs-of-the-rapture-trailer-poster.jpg",
  },
  {
    id: "author-oops-bit",
    title: "Oops, I Bit My Friend",
    category: "Author Growth",
    client: "Children's picture book",
    summary:
      "A bright, animated trailer for a children's picture book about big feelings and learning from mistakes, using the book's own illustrations.",
    videoSrc: "/video/portfolio/oops-i-bit-my-friend-trailer.mp4",
    videoPoster: "/video/portfolio/oops-i-bit-my-friend-trailer-poster.jpg",
  },
  {
    id: "ai-claim-concepts",
    title: "Claim Concepts: Brand Ad",
    category: "AI Video",
    client: "Public insurance adjusters",
    summary:
      "An advert-style brand video for a public insurance adjusting company: a homeowner overwhelmed after a fire, then relief once experts take over the claim. Ends on the logo, phone number and website.",
    videoSrc: "/video/portfolio/claim-concepts-ad.mp4",
    videoPoster: "/video/portfolio/claim-concepts-ad-poster.jpg",
  },
  {
    id: "ai-riggs-london",
    title: "Riggs London: Men's Grooming Ad",
    category: "AI Video",
    summary:
      "A cinematic morning-routine ad for a men's fragrance and grooming line: wake up, shave, spray, suit up, walk into the office, then a clean product hero shot. Voiceover and lower-thirds included.",
    videoSrc: "/video/portfolio/riggs-london-ad.mp4",
    videoPoster: "/video/portfolio/riggs-london-ad-poster.jpg",
  },
  {
    id: "ai-emryz-kitchen",
    title: "Emryz Kitchen: Restaurant Promo",
    category: "AI Video",
    client: "Concept video",
    summary:
      "A fast, appetite-driven restaurant promo: sizzling close-ups, burgers built layer by layer, city diners and flame-finished dishes, with bold kinetic captions and a logo reveal.",
    videoSrc: "/video/portfolio/emryz-kitchen-ad.mp4",
    videoPoster: "/video/portfolio/emryz-kitchen-ad-poster.jpg",
  },
  {
    id: "ai-kazy-kitchen",
    title: "Kazy Kitchen: Restaurant Promo",
    category: "AI Video",
    summary:
      "A high-energy restaurant ad with chef reactions, flame grills, tacos, shakes and a packed dining room, cut to captions that sell the vibe as much as the food.",
    videoSrc: "/video/portfolio/kazy-kitchen-ad.mp4",
    videoPoster: "/video/portfolio/kazy-kitchen-ad-poster.jpg",
  },
  {
    id: "ai-timeless-beauty",
    title: "Timeless Beauty: Jewelry Ad",
    category: "AI Video",
    summary:
      "A vertical luxury jewelry ad: rings, bracelets and earrings on a model in a gele, soft glam close-ups and an elegant brand card. Made for Reels and TikTok.",
    videoSrc: "/video/portfolio/timeless-beauty-jewelry-ad.mp4",
    videoPoster: "/video/portfolio/timeless-beauty-jewelry-ad-poster.jpg",
  },
  {
    id: "ai-glovo",
    title: "Glovo: Food Delivery Ad",
    category: "AI Video",
    client: "Concept video",
    summary:
      "A vertical lifestyle ad for a delivery app: a busy woman's day from gym to office to car, ending in bed with her food order. Word-by-word captions keep the pace tight.",
    videoSrc: "/video/portfolio/glovo-ad.mp4",
    videoPoster: "/video/portfolio/glovo-ad-poster.jpg",
  },
  {
    id: "ai-chowdeck",
    title: "Chowdeck: App Promo",
    category: "AI Video",
    client: "Concept video",
    summary:
      "A bright animated app promo walking through the order flow: search, cart, checkout and live rider tracking, ending on the brand and an Order Now call to action.",
    videoSrc: "/video/portfolio/chowdeck-ad.mp4",
    videoPoster: "/video/portfolio/chowdeck-ad-poster.jpg",
  },
  {
    id: "ai-haunted-house",
    title: "Haunted Mansion: AI UGC Video",
    category: "AI Video",
    summary:
      "A creator-style video where an AI presenter talks to camera while exploring an eerie old mansion. Shows how AI UGC can carry a story for TikTok and YouTube.",
    videoSrc: "/video/portfolio/haunted-house-ugc-ad.mp4",
    videoPoster: "/video/portfolio/haunted-house-ugc-ad-poster.jpg",
  },
  {
    id: "ai-yep-thats-me",
    title: "Yep, That's Me: Story-Driven Ad",
    category: "AI Video",
    summary:
      "A warm, story-led video following a schoolgirl and her mother at home and at school, with playful on-screen captions. A longer format for brand storytelling.",
    videoSrc: "/video/portfolio/yep-thats-me-ad.mp4",
    videoPoster: "/video/portfolio/yep-thats-me-ad-poster.jpg",
  },
  {
    id: "author-1",
    title: "Empires Lost: Cold War Memoir",
    category: "Author Growth",
    client: "Michael G. Bergen",
    summary:
      "An AI generated video ad promoting Empires Lost, a gripping Cold War memoir and Part 4 of The Rutherford Chronicles. A powerful story blending personal experience with world history through firsthand accounts of searching for Soviet submarines, facing Cuban Missile Crisis tensions, witnessing the Berlin Wall, and the fall of the USSR.",
    youtubeId: "RE2gFE6Ozcc",
  },
  {
    id: "author-2",
    title: "The Power of Being Present",
    category: "Author Growth",
    client: "Patrick McLaughlin",
    summary:
      "Experience the message of mindfulness and awareness through this cinematic AI crafted book trailer for The Power of Being Present. A visually engaging promotional video designed to attract readers and increase visibility.",
    youtubeId: "BzMuT67WSrU",
  },
];

/** URL-safe anchor for a project, so a link like /services/author-growth#empires-lost jumps straight to it. */
export function projectSlug(project: Pick<PortfolioProject, "title">): string {
  return project.title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
