// Central content type definitions.
// All page copy lives in /data/*.json and is shaped by these types,
// keeping presentation components free of hardcoded content.

export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationContent {
  brand: string;
  links: NavLink[];
  loginLabel: string;
  loginHref: string;
  signupLabel: string;
  signupHref: string;
}

export interface HeroContent {
  eyebrowNone?: boolean;
  headingLine1: string;
  headingLine2Accent: string;
  subheading: string;
  ctaLabel: string;
  ctaHref: string;
  illustration: string;
  slideCount: number;
  activeSlide: number;
}

export interface ClientLogo {
  name: string;
  icon: string; // lucide icon name — used by the Testimonial section
}

export interface CompanyLogo {
  name: string;
  image: string; // path to an SVG/PNG logo — used by the Clients section
  highlight?: boolean; // shows a mint background chip behind the logo
}

export interface ClientsContent {
  heading: string;
  subheading: string;
  logos: CompanyLogo[];
}

export interface CommunityCard {
  image: string; // path to an illustrated icon SVG
  title: string;
  description: string;
}

export interface CommunityContent {
  heading: string;
  subheading: string;
  cards: CommunityCard[];
}

export interface SplitFeatureContent {
  id: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  illustration: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition: "left" | "right";
}

export interface StatItem {
  icon: string;
  value: string;
  label: string;
}

export interface StatsContent {
  heading: string;
  headingAccent: string;
  subheading: string;
  stats: StatItem[];
}

export interface TestimonialContent {
  quote: string;
  authorName: string;
  authorRole: string;
  authorImage: string;
  logos: CompanyLogo[];
  linkLabel: string;
  linkHref: string;
}

export interface BlogPost {
  title: string;
  readMoreLabel: string;
  image: string;
  href: string;
}

export interface BlogContent {
  heading: string;
  subheading: string;
  posts: BlogPost[];
}

export interface CTAContent {
  heading: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

export interface FooterContent {
  brand: string;
  copyright: string;
  socialLinks: { name: string; icon: string; href: string }[];
  linkGroups: FooterLinkGroup[];
  newsletter: {
    title: string;
    placeholder: string;
  };
}
