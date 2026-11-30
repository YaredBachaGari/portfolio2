/**
 * Content for the "AI help for small businesses" section on the home page
 * (anchor: #small-business). Edit here — no component changes needed.
 *
 * Case studies and testimonials stay hidden until they have real content:
 * - a case study shows only when every field is filled (no empty / TODO values);
 * - a testimonial shows only when it is filled AND `permission` is true.
 */

export type HelpIcon = "reply" | "inventory" | "megaphone" | "records" | "shield";

export type CaseStudy = {
  businessType: string;
  problem: string;
  whatWeDid: string;
  /** Include a real, measured number, e.g. "Replies went from 2 days to same-day". */
  result: string;
  ownerQuote: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  /** Role or business type, e.g. "Owner, family restaurant in Kent". */
  role: string;
  /** Only `true` once the person has said you may publish their words and name. */
  permission: boolean;
};

export const smallBusiness = {
  eyebrow: "For small businesses",
  title: "AI help for small businesses.",
  intro:
    "I help local owners use ChatGPT and simple automations for the work that eats their week: inventory, customer replies, marketing, paperwork. You keep the tools, and you learn to run them yourself.",

  helpHeading: "What I can help with",
  helpWith: [
    { icon: "reply", text: "Answering customer emails, reviews and catering requests faster" },
    { icon: "inventory", text: "Inventory and reordering trackers" },
    { icon: "megaphone", text: "Marketing posts and simple ad campaigns" },
    { icon: "records", text: "Turning paperwork and invoices into organized records" },
    { icon: "shield", text: "Spotting scams and phishing aimed at small businesses" },
  ] satisfies { icon: HelpIcon; text: string }[],

  workshopsHeading: "Workshops",
  workshopsIntro: "Plain-language sessions shaped by seven years of teaching university engineering courses.",
  workshops: ["ChatGPT basics for small business owners", "Spotting AI-powered scams before they cost you"],

  areaHeading: "Area served",
  // TODO(Yared): confirm whether to include Olympia; if yes, add it here.
  area: "Seattle and South King County, in person.",

  cta: { label: "Book a free AI session", href: "/contact?topic=small-business" },

  // TODO(Yared): fill in after the first real small-business session.
  // When it exists, also list it first in the project order (src/data/portfolio.ts).
  caseStudies: [] as CaseStudy[],

  // TODO(Yared): add real testimonials. Set `permission: true` only with the person's OK.
  testimonials: [] as Testimonial[],
};
