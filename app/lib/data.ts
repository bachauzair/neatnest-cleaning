import type {
  ServiceDetail,
  PackageDetail,
  GalleryImage,
  BeforeAfter,
  ServiceArea,
  FAQ,
} from "./types";

// ─── Service Areas ──────────────────────────────────────────────
export const SERVICE_AREAS: ServiceArea[] = [
  {
    name: "Lahore",
    zones: [
      "Gulberg",
      "DHA (Defence Housing Authority)",
      "Model Town",
      "Johar Town",
      "Bahria Town Lahore",
      "Garden Town",
      "Cantt Area",
      "Iqbal Town",
      "Township",
      "Wapda Town",
    ],
  },
];

export const TIME_WINDOWS = [
  { value: "morning", label: "Morning (8:00 AM – 12:00 PM)" },
  { value: "afternoon", label: "Afternoon (12:00 PM – 4:00 PM)" },
  { value: "evening", label: "Evening (4:00 PM – 7:00 PM)" },
];

// ─── Extras ─────────────────────────────────────────────────────
export const EXTRAS = [
  { id: "insideFridge", name: "Inside fridge cleaning", price: 2500 },
  { id: "insideOven", name: "Inside oven cleaning", price: 3000 },
  { id: "interiorWindows", name: "Interior window cleaning", price: 2000 },
  { id: "balconyCleaning", name: "Balcony cleaning", price: 3500 },
];

// ─── Services ───────────────────────────────────────────────────
export const SERVICES: ServiceDetail[] = [
  {
    slug: "regular-home-cleaning",
    name: "Regular Home Cleaning",
    tagline: "Keep your home fresh, week after week",
    description:
      "Our regular home cleaning covers everyday tasks that keep your living spaces looking their best. We follow a consistent checklist so you always know what to expect — and so nothing gets overlooked.",
    suitedFor: [
      "Families who want a reliably clean home without spending their weekends on chores",
      "Working professionals who prefer a maintained home between deep cleans",
      "Anyone who finds regular upkeep difficult to fit into a busy schedule",
    ],
    included: [
      "Dusting all accessible surfaces, shelves, and light fixtures",
      "Vacuuming and mopping all floors",
      "Wiping kitchen counters and stovetop exterior",
      "Cleaning and sanitising bathroom sinks, toilets, and showers",
      "Emptying bins and replacing liners",
      "Making beds and tidying cushions",
      "Wiping mirrors and glass surfaces",
      "Light tidying of living areas",
    ],
    excluded: [
      "Inside oven, fridge, or other appliance cleaning (available as extras)",
      "Exterior window cleaning",
      "Wall washing or ceiling cleaning",
      "Laundry, ironing, or dishwashing",
      "Moving heavy furniture",
      "Pest treatment or mould removal",
    ],
    extras: EXTRAS,
    startingPrice: 5000,
    priceUnit: "PKR",
    priceBasis: "per visit for a 2-bedroom apartment (approx. 1,000 sq ft)",
    faqs: [
      {
        question: "How long does a regular cleaning session take?",
        answer:
          "A typical session for a 2-bedroom apartment takes around 2–3 hours, depending on the condition of the home and any extras you request.",
      },
      {
        question: "Do I need to be home during the cleaning?",
        answer:
          "That's entirely up to you. Some clients prefer to be present; others leave a key or provide access instructions. We'll discuss access arrangements when confirming your booking.",
      },
      {
        question: "Can I change my regular schedule?",
        answer:
          "Yes. We understand plans change. We ask for at least 24 hours' notice for rescheduling so we can adjust the team's day.",
      },
    ],
    image: "/images/bedroom.jpg",
    imageAlt: "A tidy, freshly cleaned bedroom with crisp white bed linens and natural light",
  },
  {
    slug: "deep-cleaning",
    name: "Deep Cleaning",
    tagline: "A thorough clean that reaches the corners you forget",
    description:
      "Deep cleaning covers all the areas that regular cleaning maintains, plus the spots that gradually collect grime — behind appliances, inside cabinets, under furniture, and around fixtures. It's a reset for your home.",
    suitedFor: [
      "Homeowners preparing for a special occasion or seasonal refresh",
      "Anyone who hasn't had a professional clean in several months",
      "Tenants wanting to restore their home to move-in condition",
    ],
    included: [
      "Everything in Regular Home Cleaning, plus:",
      "Cleaning inside kitchen cabinets and drawers",
      "Scrubbing tile grout in kitchens and bathrooms",
      "Detailed cleaning of light switches and door handles",
      "Cleaning behind and under moveable furniture",
      "Baseboard and skirting-board cleaning",
      "Detailed fan and vent cleaning",
      "Thorough descaling of bathroom fixtures",
      "Spot-cleaning of interior doors and frames",
    ],
    excluded: [
      "Exterior window cleaning or balcony power washing",
      "Carpet shampooing (we can recommend a specialist)",
      "Wall repainting or damage repair",
      "Pest treatment or mould remediation",
      "Laundry or dishwashing",
    ],
    extras: EXTRAS,
    startingPrice: 12000,
    priceUnit: "PKR",
    priceBasis: "for a 2-bedroom apartment (approx. 1,000 sq ft)",
    faqs: [
      {
        question: "How long does deep cleaning take?",
        answer:
          "A deep clean for a 2-bedroom apartment typically takes 4–6 hours. Larger homes or properties that haven't been cleaned in a while may need more time, which we'll estimate when quoting.",
      },
      {
        question: "Should I deep-clean before starting regular cleaning?",
        answer:
          "We often recommend it. Starting from a deep-cleaned baseline means your regular sessions maintain a higher standard from day one.",
      },
    ],
    image: "/images/kitchen.jpg",
    imageAlt: "A spotless modern kitchen with clean marble countertops and organised shelving",
  },
  {
    slug: "move-in-move-out",
    name: "Move-In / Move-Out Cleaning",
    tagline: "Leave it spotless. Arrive to spotless.",
    description:
      "Moving is stressful enough without worrying about cleaning. Our move-in / move-out service ensures the property is thoroughly cleaned — whether you're handing it back to a landlord or preparing to make a new place feel like home.",
    suitedFor: [
      "Tenants preparing to vacate a rental property",
      "New homeowners or renters wanting a fresh start",
      "Landlords or property managers between tenancies",
    ],
    included: [
      "All areas covered in Deep Cleaning",
      "Inside all kitchen appliances (oven, fridge, microwave)",
      "Inside all cupboards, wardrobes, and storage areas",
      "Full bathroom descaling and sanitisation",
      "Detailed cleaning of window sills and tracks",
      "Removal of surface marks from walls where possible",
      "Final inspection walkthrough",
    ],
    excluded: [
      "Professional carpet or upholstery cleaning (available through partners)",
      "Removing personal belongings or rubbish disposal",
      "Painting, repairs, or maintenance work",
      "Fumigation or specialist pest control",
    ],
    extras: EXTRAS,
    startingPrice: 18000,
    priceUnit: "PKR",
    priceBasis: "for a 2-bedroom apartment (approx. 1,000 sq ft)",
    faqs: [
      {
        question: "Can you clean before the furniture is removed?",
        answer:
          "We can, but we recommend scheduling the clean after furniture is removed so we can access every surface. If that isn't possible, we'll work around what's in the space and note any areas we couldn't reach.",
      },
      {
        question: "Do you guarantee the property will pass an inspection?",
        answer:
          "We follow a comprehensive checklist designed to meet standard end-of-tenancy expectations. While we can't guarantee the outcome of a specific inspection (different landlords have different standards), our goal is to leave the property in excellent condition.",
      },
    ],
    image: "/images/hero.jpg",
    imageAlt: "A bright, airy living room prepared for new occupants",
  },
  {
    slug: "office-cleaning",
    name: "Office Cleaning",
    tagline: "A clean workspace, a more productive team",
    description:
      "A clean office is more than a nice-to-have — it affects how your team feels and works. We provide regular and one-off office cleaning for small to mid-sized workplaces in Lahore.",
    suitedFor: [
      "Small businesses and startups in commercial spaces",
      "Co-working spaces and shared offices",
      "Professional practices (clinics, consultancies, studios)",
    ],
    included: [
      "Vacuuming and mopping all floor areas",
      "Wiping desks, tables, and shared surfaces",
      "Sanitising phones, keyboards, and door handles on request",
      "Kitchen or pantry area cleaning",
      "Restroom cleaning and restocking consumables (if provided)",
      "Emptying bins and recycling",
      "Glass partition and mirror cleaning",
      "Reception and waiting area tidying",
    ],
    excluded: [
      "IT equipment cleaning (screens, printers, servers)",
      "External window cleaning or façade washing",
      "Industrial floor treatments",
      "Waste collection beyond standard bins",
      "Security-sensitive area access without prior arrangement",
    ],
    extras: [
      { id: "interiorWindows", name: "Interior window cleaning", price: 4000 },
      { id: "pantryDeep", name: "Deep pantry / kitchenette clean", price: 5000 },
    ],
    startingPrice: 8000,
    priceUnit: "PKR",
    priceBasis: "per visit for a small office (approx. 1,500 sq ft)",
    faqs: [
      {
        question: "Can you clean outside business hours?",
        answer:
          "Yes. Many of our office clients prefer cleaning in the early morning or evening. We'll work out a schedule that fits your operations.",
      },
      {
        question: "Do you provide cleaning supplies?",
        answer:
          "We bring our own standard cleaning supplies and equipment. If your office has specific products you'd like us to use, just let us know.",
      },
    ],
    image: "/images/office.jpg",
    imageAlt: "A clean, organised modern office space with tidy desks and natural light",
  },
];

// ─── Packages ───────────────────────────────────────────────────
export const PACKAGES: PackageDetail[] = [
  {
    slug: "essential-clean",
    name: "Essential Clean",
    tagline: "The basics, done properly",
    startingPrice: 5000,
    priceBasis:
      "Illustrative demo price — starting from PKR 5,000 per visit",
    propertyAssumption: "Based on a 2-bedroom apartment, approximately 1,000 sq ft",
    included: [
      "Dusting all accessible surfaces",
      "Vacuuming and mopping floors",
      "Kitchen counter and stovetop wipe-down",
      "Bathroom sink, toilet, and shower cleaning",
      "Emptying bins",
      "Making beds",
      "Mirror cleaning",
    ],
    extras: EXTRAS,
    exclusions: [
      "Inside-appliance cleaning (available as extras)",
      "Wall or ceiling cleaning",
      "Laundry or dishwashing",
    ],
    image: "/images/bedroom.jpg",
    imageAlt: "Clean bedroom with fresh linens",
  },
  {
    slug: "deep-refresh",
    name: "Deep Refresh",
    tagline: "Every corner, every surface",
    startingPrice: 12000,
    priceBasis:
      "Illustrative demo price — starting from PKR 12,000",
    propertyAssumption: "Based on a 2-bedroom apartment, approximately 1,000 sq ft",
    included: [
      "Everything in Essential Clean, plus:",
      "Inside cabinet and drawer cleaning",
      "Tile grout scrubbing",
      "Behind and under furniture cleaning",
      "Baseboard and skirting-board cleaning",
      "Fan and vent detail cleaning",
      "Bathroom fixture descaling",
      "Light switch and door handle sanitisation",
    ],
    extras: EXTRAS,
    exclusions: [
      "Carpet shampooing",
      "Exterior windows",
      "Wall repainting",
    ],
    image: "/images/kitchen.jpg",
    imageAlt: "Sparkling clean kitchen",
  },
  {
    slug: "move-in-ready",
    name: "Move-In Ready",
    tagline: "Walk into a spotless home",
    startingPrice: 18000,
    priceBasis:
      "Illustrative demo price — starting from PKR 18,000",
    propertyAssumption: "Based on a 2-bedroom apartment, approximately 1,000 sq ft",
    included: [
      "Everything in Deep Refresh, plus:",
      "Inside all kitchen appliances (oven, fridge, microwave)",
      "Inside all cupboards and wardrobes",
      "Full bathroom descaling",
      "Window sill and track cleaning",
      "Surface mark removal where possible",
      "Final walkthrough inspection",
    ],
    extras: EXTRAS,
    exclusions: [
      "Carpet or upholstery shampooing",
      "Furniture removal or rubbish disposal",
      "Painting or repairs",
    ],
    image: "/images/hero.jpg",
    imageAlt: "Bright living room ready for new occupants",
  },
];

// ─── Gallery ────────────────────────────────────────────────────
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "g1",
    src: "/images/hero.jpg",
    alt: "Bright living room with teal cushions and natural light",
    category: "home",
    width: 1200,
    height: 675,
  },
  {
    id: "g2",
    src: "/images/kitchen.jpg",
    alt: "Modern kitchen with clean marble countertops and open shelving",
    category: "kitchen",
    width: 1200,
    height: 900,
  },
  {
    id: "g3",
    src: "/images/bathroom.jpg",
    alt: "Clean modern bathroom with glass shower enclosure",
    category: "bathroom",
    width: 1200,
    height: 900,
  },
  {
    id: "g4",
    src: "/images/office.jpg",
    alt: "Organised office space with clean desks and glass partitions",
    category: "office",
    width: 1200,
    height: 900,
  },
  {
    id: "g5",
    src: "/images/bedroom.jpg",
    alt: "Freshly made bed with crisp white linens and natural wood furniture",
    category: "home",
    width: 1200,
    height: 900,
  },
  {
    id: "g6",
    src: "/images/cleaner.jpg",
    alt: "Professional cleaner wiping a kitchen counter",
    category: "kitchen",
    width: 1200,
    height: 900,
  },
];

export const BEFORE_AFTER: BeforeAfter[] = [
  {
    id: "ba1",
    label: "Kitchen counter transformation",
    before: {
      src: "/images/kitchen-before.jpg",
      alt: "Kitchen counter with dishes and clutter before cleaning",
    },
    after: {
      src: "/images/kitchen-after.jpg",
      alt: "Same kitchen counter, spotless and organised after cleaning",
    },
    note: "Illustrative comparison — these images depict a similar kitchen scene and are for demonstration purposes only. They do not represent actual client work.",
  },
];

// ─── Home Page FAQs ─────────────────────────────────────────────
export const HOME_FAQS: FAQ[] = [
  {
    question: "How do I get a quotation?",
    answer:
      "Fill out our online quotation form with your cleaning needs and contact details. We'll review your requirements and send you a personalised quote, usually within one working day.",
  },
  {
    question: "What areas in Lahore do you cover?",
    answer:
      "We currently serve Gulberg, DHA, Model Town, Johar Town, Bahria Town Lahore, Garden Town, Cantt, Iqbal Town, Township, and Wapda Town. If your area isn't listed, submit an enquiry and we'll let you know if we can help.",
  },
  {
    question: "Do I need to provide cleaning supplies?",
    answer:
      "No — we bring our own supplies and equipment. If you have specific products you'd prefer we use, just let us know.",
  },
  {
    question: "Can I reschedule or cancel a booking?",
    answer:
      "Yes. We ask for at least 24 hours' notice so we can adjust the team's schedule. Rescheduling is usually straightforward.",
  },
  {
    question: "Is submitting the form the same as booking?",
    answer:
      "No. The form sends us a quotation request. After we review your requirements, we'll send you a quote. You only confirm a booking once you've accepted the quote.",
  },
  {
    question: "How are prices determined?",
    answer:
      "Prices depend on the type of cleaning, property size, condition, access, and any optional extras. The prices shown on the website are illustrative starting points. Your personalised quotation will reflect your specific needs.",
  },
];

// ─── Contact FAQs ───────────────────────────────────────────────
export const CONTACT_FAQS: FAQ[] = [
  {
    question: "What is the fastest way to get a quotation?",
    answer:
      "Use our online quotation form — it gives us all the details we need to prepare your quote quickly.",
  },
  {
    question: "How quickly will you respond to my enquiry?",
    answer:
      "We aim to respond within one working day. If your enquiry requires a site assessment, we'll arrange a convenient time.",
  },
  {
    question: "Can I change an enquiry I've already submitted?",
    answer:
      "Yes — send us a message with your enquiry reference number and we'll update your details.",
  },
];

// ─── Navigation ─────────────────────────────────────────────────
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// ─── Business Hours ─────────────────────────────────────────────
export const BUSINESS_HOURS = [
  { day: "Monday – Friday", hours: "8:00 AM – 7:00 PM" },
  { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getPackageBySlug(slug: string): PackageDetail | undefined {
  return PACKAGES.find((p) => p.slug === slug);
}
