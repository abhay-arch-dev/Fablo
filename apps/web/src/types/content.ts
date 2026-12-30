/** A link that either opens WhatsApp with a prefilled message or points to an href. */
export type ContentLink =
  | { label: string; whatsapp: string; href?: never }
  | { label: string; href: string; whatsapp?: never };

export interface WhatsAppLink {
  label: string;
  whatsapp: string;
}

export interface VideoChapter {
  label: string;
  time: number;
}

export interface Flavour {
  color: string;
  tag: string;
  name: string;
  text: string;
  image: string;
  imageAlt: string;
  /** Short pack facts shown as chips, e.g. net weight and MRP. */
  facts: string[];
  /** Short USP phrases shown under the name, joined with •. */
  claims: string[];
  button: string;
  whatsapp: string;
}

export interface ValueItem {
  label: string;
  title: string;
  text: string;
}

export interface Highlight {
  /** An emoji or a short label (e.g. "0g") shown in the badge. */
  icon: string;
  title: string;
  text: string;
}

export interface ComingSoonItem {
  tag: string;
  title: string;
  text: string;
  /** Pack photo shown blurred as a teaser. */
  image: string;
  /** Hue rotation in degrees so each teaser pack looks like a new colour. */
  hue: number;
}

export interface Moment {
  icon: string;
  /** Who this moment is for, e.g. "Fitness folks". */
  for: string;
  title: string;
  text: string;
  /** Flavour suggested on the back of the card. */
  pairing: string;
  pairingText: string;
  /** Prefilled WhatsApp order message for this moment. */
  whatsapp: string;
}

export interface SiteContent {
  contact: { whatsappNumber: string; email: string; emailSubject: string; website: string; fssaiLicence: string };
  meta: { title: string; description: string };
  /** Pack facts used for schema.org Product data. */
  product: { priceINR: number; netWeight: string; brand: string };
  nav: ContentLink[];
  headerCta: WhatsAppLink;
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    text: string;
    orderButton: WhatsAppLink;
    primaryLink: ContentLink;
    /** Visually hidden keyword text read first in the <h1> (for search engines and screen readers). */
    h1Prefix: string;
    /** Short claims shown as chips under the hero text. */
    claims: string[];
    playerHint: string;
  };
  videoChapters: VideoChapter[];
  ticker: string[];
  flavours: { eyebrow: string; title: string; text: string; items: Flavour[] };
  highlights: { eyebrow: string; title: string; items: Highlight[] };
  comingSoon: { eyebrow: string; title: string; text: string; items: ComingSoonItem[]; imageAlt: string; badge: string; button: WhatsAppLink };
  moments: {
    eyebrow: string;
    title: string;
    text: string;
    benefits: Highlight[];
    momentsEyebrow: string;
    momentsTitle: string;
    items: Moment[];
    flipHint: string;
    pairingLabel: string;
    orderLabel: string;
    flipBack: string;
    disclaimer: string;
    button: WhatsAppLink;
  };
  story: { artWord: string; eyebrow: string; titleLines: string[]; paragraphs: string[]; button: WhatsAppLink };
  values: { eyebrow: string; title: string; text: string; items: ValueItem[]; button: WhatsAppLink };
  faq: { eyebrow: string; title: string; text: string; items: { q: string; a: string }[] };
  connect: {
    eyebrow: string;
    title: string;
    textLines: string[];
    contactButton: WhatsAppLink;
  };
  /** `copyright` is shown after an automatic "© <current year>". */
  footer: { copyright: string; links: ContentLink[] };
  floatingButton: WhatsAppLink;
}
