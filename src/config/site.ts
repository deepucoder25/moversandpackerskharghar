// Company details are edited in app/Config/Site.php. The build copies them into generated/site.json.
import comp from '../generated/site.json';
export interface Address {
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface Link { label: string; href: string }

export interface SiteConfig {
  name: string;
  /** One line about the business. */
  tagline: string;
  /** Small text above the home page heading. */
  eyebrow: string;
  /** schema.org type for search engines, such as LocalBusiness. */
  schemaType: string;
  phone: string;
  phoneIntl: string;
  /** A second number, shown beside the first. */
  phone2?: string;
  email?: string;
  whatsapp?: string;
  /** The message a WhatsApp chat starts with. */
  whatsappText: string;
  address: Address;
  addressText: string;
  /** Second office. */
  address2?: string;
  established?: number;
  happyClients?: string;
  /** For search engines (LocalBusiness priceRange). '' leaves it out. */
  priceRange: string;
  googleRating?: number;
  googleReviewCount?: string;
  homeCity: string;
  homeKeyword: string;
  locale: string;
  nav: Link[];
  footerLinks: Link[];
  /** Shown on /video-gallery/. `id` is the part after "v=" in a YouTube address. */
  youtubeVideos: { id: string; title: string }[];
  social: { name: string; url: string }[];
  /** Page keys (content/pages) served by the generic page route. */
  contentPages: string[];
}

export const site: SiteConfig = {
  name: comp.name,
  tagline: comp.tagline,
  eyebrow: comp.eyebrow,
  schemaType: comp.schemaType || 'LocalBusiness',
  phone: comp.phone,
  phoneIntl: comp.phoneIntl,
  phone2: comp.phone2 || undefined,
  email: comp.mail,
  whatsapp: comp.whatsapp,
  whatsappText: comp.whatsappText,
  address: {
    street: comp.address1,
    locality: comp.city,
    region: comp.state,
    postalCode: comp.postalCode,
    country: comp.country,
  },
  addressText: comp.address,
  address2: comp.address2 || undefined,
  established: Number(comp.startYear) || undefined,
  priceRange: comp.priceRange,
  happyClients: comp.happyClients,
  googleRating: Number(comp.googleRating) || undefined,
  googleReviewCount: comp.googleReviewCount,
  homeCity: comp.city,
  homeKeyword: comp.homeKeyword,
  locale: comp.locale,
  nav: comp.nav,
  footerLinks: comp.footerLinks,
  youtubeVideos: comp.youtubeVideos,
  social: comp.social,
  contentPages: comp.contentPages,
};

/** The head office on Google Maps: the business's own share link, and the map shown inside pages. */
export const mapLink = 'https://maps.app.goo.gl/g5hZpzkd43bdXVmg8';
export const mapEmbed = 'https://www.google.com/maps?q=Unicorn+Express+Packers+And+Movers&ll=19.0373486,73.0752953&z=16&hl=en&output=embed';

/** A wa.me link that opens a chat with the business, starting with the given (or the default) message. */
export const whatsappLink = (text = site.whatsappText) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
