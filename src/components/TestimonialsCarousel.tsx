import { StarIcon } from "./icons";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  rating: number;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Brilliant. Went above and beyond. Will definitely be working on future projects again.",
    name: "Tom",
    role: "Rental Software Setup Client",
    rating: 5,
  },
  {
    quote: "Very knowledgeable, friendly, have great understanding and very patient.",
    name: "Cedric",
    role: "Square POS Client",
    rating: 5,
  },
  {
    quote: "This guy knows his stuff. I will be using him for all my POS problems.",
    name: "Corey",
    role: "Square and WordPress Client",
    rating: 5,
  },
  {
    quote:
      "Great person to work with! He is knowledgeable, professional, and pays great attention to detail. He responds quickly, is easy to communicate with, and consistently goes above and beyond. Highly recommend!",
    name: "Pavel",
    role: "Square POS Client, Cafe and Food Truck",
    rating: 5,
  },
  {
    quote:
      "He went beyond the scope of work to help modifying items to make the menu easy to use. I am thankful for his dedication.",
    name: "R. Trieu",
    role: "Square POS Menu Build Client",
    rating: 5,
  },
  {
    quote: "Very professional and helpful. Highly recommended.",
    name: "Simon",
    role: "Toast POS Client",
    rating: 5,
  },
  {
    quote:
      "Emmanuel was exceptional. I came to him with quite a complex situation, and he approached it with patience, care, and a real understanding of what I was trying to achieve. He did extensive research and made what initially felt like a difficult process much easier to understand. I can work with my business plan now with ease.",
    name: "Evita",
    role: "Business Plan and Brand Strategy Client",
    rating: 5,
  },
  {
    quote:
      "Great experience working with him! He was very responsive, patient, and willing to work through multiple revisions with us. We had some specific requirements for the product visuals, and he was always helpful in making adjustments based on our feedback.",
    name: "Skincare Brand",
    role: "AI Product Video Ad Client",
    rating: 4,
  },
  {
    quote:
      "I had a wonderful experience working with Emmanuel on creating a cinematic video for my upcoming book. He was professional, patient, and very open to feedback throughout the process.",
    name: "Alpha S.",
    role: "Book Trailer Client",
    rating: 5,
  },
  {
    quote:
      "I needed a video for my presentation, and this was exactly what I was looking for and was done very well. I am looking forward to working with this creator in the future.",
    name: "Adrienne R.",
    role: "Book Trailer Client",
    rating: 5,
  },
  {
    quote: "It was a pleasure working with Emmanuel. I highly recommend him!",
    name: "Shadowsofwealth",
    role: "Book Trailer Client",
    rating: 5,
  },
  {
    quote: "I have enjoyed working with Emmanuel.",
    name: "Michael",
    role: "Book Promotion Client",
    rating: 5,
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="w-[85vw] shrink-0 rounded-2xl border-l-4 border-green bg-[#0f1b2c] p-8 sm:w-[420px]">
      <div className="flex gap-1 text-lime" aria-hidden="true">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <StarIcon key={i} className="h-4 w-4" />
        ))}
      </div>
      <p className="mt-6 text-base leading-7 text-white/85">
        {testimonial.quote}
      </p>
      <div className="mt-8">
        <p className="text-sm font-semibold text-white">{testimonial.name}</p>
        <p className="text-sm text-white/50">{testimonial.role}</p>
      </div>
    </div>
  );
}

/**
 * Horizontal auto scrolling testimonial strip, pausing on hover via a
 * plain CSS animation, the same duplicate the content once technique
 * used by MarqueeStrip so the loop point at fifty percent is seamless.
 */
export default function TestimonialsCarousel() {
  const cards = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div className="testimonial-group overflow-hidden">
      <div className="testimonial-track flex w-max gap-6 px-6 sm:px-8">
        {cards.map((testimonial, i) => (
          <TestimonialCard key={i} testimonial={testimonial} />
        ))}
      </div>
    </div>
  );
}
