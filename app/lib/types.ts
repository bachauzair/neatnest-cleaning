// ─── Service Types ───────────────────────────────────────────────
export type ServiceSlug =
  | "regular-home-cleaning"
  | "deep-cleaning"
  | "move-in-move-out"
  | "office-cleaning";

export type PackageSlug = "essential-clean" | "deep-refresh" | "move-in-ready";

export interface ServiceDetail {
  slug: ServiceSlug;
  name: string;
  tagline: string;
  description: string;
  suitedFor: string[];
  included: string[];
  excluded: string[];
  extras: Extra[];
  startingPrice: number;
  priceUnit: string;
  priceBasis: string;
  faqs: FAQ[];
  image: string;
  imageAlt: string;
}

export interface PackageDetail {
  slug: PackageSlug;
  name: string;
  tagline: string;
  startingPrice: number;
  priceBasis: string;
  propertyAssumption: string;
  included: string[];
  extras: Extra[];
  exclusions: string[];
  image: string;
  imageAlt: string;
}

export interface Extra {
  id: string;
  name: string;
  price: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

// ─── Gallery Types ───────────────────────────────────────────────
export type GalleryCategory = "all" | "home" | "kitchen" | "bathroom" | "office";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export interface BeforeAfter {
  id: string;
  label: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  note: string;
}

// ─── Enquiry Types ──────────────────────────────────────────────
export type PropertyType = "apartment" | "house" | "office";
export type CleaningFrequency = "one-time" | "weekly" | "fortnightly" | "monthly";
export type ContactMethod = "email" | "phone" | "whatsapp";
export type EnquiryStatus = "new" | "contacted" | "quoted" | "closed";
export type EnquirySource = "quote-form" | "contact-form";

export interface EnquiryExtras {
  insideFridge: boolean;
  insideOven: boolean;
  interiorWindows: boolean;
  balconyCleaning: boolean;
}

export interface QuoteFormData {
  // Step 1: Cleaning requirements
  service: ServiceSlug | PackageSlug | "";
  propertyType: PropertyType;
  floorArea: number;
  bedrooms: number;
  bathrooms: number;
  frequency: CleaningFrequency;
  extras: EnquiryExtras;

  // Step 2: Location and preferences
  serviceArea: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;

  // Step 3: Contact details
  fullName: string;
  email: string;
  phone: string;
  contactMethod: ContactMethod;
  consent: boolean;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

export interface Enquiry {
  id: string;
  reference: string;
  source: EnquirySource;
  status: EnquiryStatus;
  data: QuoteFormData | ContactFormData;
  createdAt: string;
  updatedAt: string;
  ip?: string;
}

// ─── Service Area ───────────────────────────────────────────────
export interface ServiceArea {
  name: string;
  zones: string[];
}
