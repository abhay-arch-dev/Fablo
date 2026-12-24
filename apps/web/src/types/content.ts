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
  button: string;
  whatsapp: string;
}

export interface ValueItem {
  label: string;
  title: string;
  text: string;
}

export interface SiteContent {
  contact: { whatsappNumber: string; email: string; emailSubject: string; website: string; fssaiLicence: string };
  meta: { title: string; description: string };
  nav: ContentLink[];
  headerCta: WhatsAppLink;
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    text: string;
    orderButton: WhatsAppLink;
    primaryLink: ContentLink;
    playerHint: string;
  };
  videoChapters: VideoChapter[];
  ticker: string[];
  flavours: { eyebrow: string; title: string; text: string; items: Flavour[] };
  story: { artWord: string; eyebrow: string; titleLines: string[]; paragraphs: string[]; button: WhatsAppLink };
  values: { eyebrow: string; title: string; text: string; items: ValueItem[]; button: WhatsAppLink };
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
