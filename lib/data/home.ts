/**
 * Toe Tripper master home page data.
 * Transcribed from toetripper-dev (Corporate Travel, MICE & Experiential Holidays).
 */

const IMG = "/images";
const BRAND = "/Brand Kit for Toe Tripper";

export const heroData = {
  eyebrow: "Structured Travel Partner · Travel & Hospitality",
  heading: "You Dream, We Deliver.",
  subheading:
    "MICE events, corporate travel and curated holidays — planned end to end by one accountable partner.",
  chips: ["Experiential Holidays", "Corporate Travel", "MICE & Events", "Tailor-Made Journeys"],
  primaryCta: { label: "Plan My Trip", href: "/contact" },
  secondaryCta: { label: "View Travel Destinations", href: "/destinations" },
  image: {
    src: `${IMG}/corporate_travel_hero.png`,
    alt: "Toe Tripper structured travel partner and curated holidays",
  },
  floatingStats: [
    { value: "10K+", label: "Customers", sub: "Effortless Travel" },
    { value: "16+", label: "Years Experience", sub: "10,000+ Journeys" },
  ],
};

export const aboutData = {
  badge: "Who we are",
  heading:
    "Not a Booking Vendor\n. A Structured Travel Partner.",
  subheading:
    "Toe Tripper was built on a simple belief: travel should feel structured, reliable, and meaningful, not fragmented or transactional. We do not compete on discounts or mass inventory — we compete on clarity, execution discipline, and long-term trust. We craft bespoke itineraries through trusted global partnerships and local expertise, ensuring transparent pricing and human support at every stage of your journey.",
  ctaLabel: "About Us",
  ctaHref: "/about",
};

export const trustStatsData = [
  { value: "10,000+", label: "Journeys Planned" },
  { value: "10K+", label: "Happy Customers" },
  { value: "25+", label: "Global Destinations" },
  { value: "16+", label: "Years of Experience" },
  { value: "50+", label: "Corporate Clients" },
];

export type HikeItem = {
  id: string;
  slug: string;
  name: string;
  price: string;
  pricePeriod: string;
  difficulty: "Easy" | "Moderate" | "Tough";
  days: string;
  category: "Corporate & MICE" | "Experiential" | "Global Destinations";
  blurb: string;
  image: string;
  location: string;
  inclusions?: string[];
  indicative?: boolean;
};

export type Hike = HikeItem;

export const hikesSectionData = {
  badge: "Our Curated Journeys",
  heading: "Explore Featured Destinations & Packages",
  subheading:
    "Handcrafted corporate offsites, luxury executive escapes, and incentive travel packages designed to inspire.",
  ctaLabel: "View Travel Destinations",
  ctaHref: "/destinations",
};

export const featuredHikesData: HikeItem[] = [
  {
    id: "australia-expedition",
    slug: "australia-expedition",
    name: "Australia Coastal & Adventure Expedition",
    price: "Starting from ₹1,45,000",
    pricePeriod: "/ per delegate",
    difficulty: "Moderate",
    days: "7 Days",
    category: "Global Destinations",
    blurb:
      "Explore Sydney Opera, Gold Coast beaches, and Great Barrier Reef on a premier executive retreat.",
    image: `${IMG}/australia_dest.png`,
    location: "Sydney & Gold Coast, Australia",
    inclusions: ["Flights", "5-Star Hotel", "Visa Assistance", "Gourmet Meals", "Transfers"],
    indicative: true,
  },
  {
    id: "mauritius-luxury-escape",
    slug: "mauritius-luxury-escape",
    name: "Mauritius Executive Beach Escape",
    price: "Starting from ₹95,000",
    pricePeriod: "/ per delegate",
    difficulty: "Easy",
    days: "5 Days",
    category: "Experiential",
    blurb:
      "Luxury 5-star beachfront resort stay with private catamaran cruises and team wellness workshops.",
    image: `${IMG}/mauritius_dest.png`,
    location: "Le Morne & Grand Baie, Mauritius",
    inclusions: ["Flights", "Beach Resort", "Visa on Arrival", "All Meals", "Catamaran Cruise"],
    indicative: true,
  },
  {
    id: "korea-innovation-retreat",
    slug: "korea-innovation-retreat",
    name: "Korea Tech & Cultural Innovation Retreat",
    price: "Starting from ₹1,15,000",
    pricePeriod: "/ per delegate",
    difficulty: "Easy",
    days: "6 Days",
    category: "Corporate & MICE",
    blurb:
      "Immersive innovation tour of Seoul, high-tech conference venues, and volcanic beauty of Jeju Island.",
    image: `${IMG}/korea_dest.png`,
    location: "Seoul & Jeju Island, South Korea",
    inclusions: ["Flights", "Premium Hotel", "K-ETA Support", "Curated Meals", "Tech Hub Passes"],
    indicative: true,
  },
  {
    id: "dubai-mice-summit",
    slug: "dubai-mice-summit",
    name: "Dubai MICE & Leadership Summit",
    price: "Starting from ₹85,000",
    pricePeriod: "/ per delegate",
    difficulty: "Tough",
    days: "4 Days",
    category: "Corporate & MICE",
    blurb:
      "World-class conference facilities, desert dune gala dinners, and private VIP skyscraper receptions.",
    image: `${IMG}/mice_hero.png`,
    location: "Dubai Downtown, UAE",
    inclusions: ["Flights", "5-Star Hotel", "UAE Visa", "Desert Gala", "AV & Conference Setup"],
    indicative: true,
  },
  {
    id: "japan-tech-culture-retreat",
    slug: "japan-tech-culture-retreat",
    name: "Japan Innovation & Cultural Expedition",
    price: "Starting from ₹1,65,000",
    pricePeriod: "/ per delegate",
    difficulty: "Moderate",
    days: "6 Days",
    category: "Corporate & MICE",
    blurb:
      "Futuristic tech visits in Tokyo, Shinkansen bullet train transit, private Kyoto tea sanctuary, and executive Ginza dinners.",
    image: "/images/japan_dest.jpg",
    location: "Tokyo & Kyoto, Japan",
    inclusions: ["Flights", "4/5-Star Stay", "Japan Visa", "Bullet Train Pass", "Executive Dinners"],
    indicative: true,
  },
  {
    id: "vietnam-heritage-coastal",
    slug: "vietnam-heritage-coastal",
    name: "Vietnam Heritage & Halong Bay Retreat",
    price: "Starting from ₹72,000",
    pricePeriod: "/ per delegate",
    difficulty: "Easy",
    days: "5 Days",
    category: "Experiential",
    blurb:
      "Halong Bay luxury 5-star overnight cruise, Hanoi Old Quarter culinary discovery, and beachfront team offsite in Da Nang.",
    image: "/images/vietnam_dest.jpg",
    location: "Hanoi, Halong Bay & Da Nang, Vietnam",
    inclusions: ["Flights", "Luxury Cruise & Hotel", "E-Visa Support", "All Meals", "Private Guides"],
    indicative: true,
  },
  {
    id: "new-zealand-alpine-summit",
    slug: "new-zealand-alpine-summit",
    name: "New Zealand Alpine Leadership Summit",
    price: "Starting from ₹2,10,000",
    pricePeriod: "/ per delegate",
    difficulty: "Moderate",
    days: "7 Days",
    category: "Global Destinations",
    blurb:
      "Queenstown alpine leadership offsite, Milford Sound scenic flight, Central Otago private vineyard banquet, and adventure bonding.",
    image: "/images/new_zealand_dest.jpg",
    location: "Queenstown & Auckland, New Zealand",
    inclusions: ["Flights", "Luxury Alpine Lodges", "Visa Support", "Gourmet Meals", "Helicopter Transfer"],
    indicative: true,
  },
  {
    id: "bali-luxury-family-escape",
    slug: "bali-luxury-family-escape",
    name: "Bali Luxury Villa & Cultural Family Escape",
    price: "Starting from ₹68,000",
    pricePeriod: "/ per person",
    difficulty: "Easy",
    days: "6 Days",
    category: "Experiential",
    blurb:
      "Private pool villa in Ubud and Seminyak, bespoke rice terrace swings, temple water blessings, and family beach clubs.",
    image: "/images/bali_dest.jpg",
    location: "Ubud & Seminyak, Bali, Indonesia",
    inclusions: ["Flights", "Private Pool Villa", "Visa on Arrival", "All Breakfasts", "Private Chauffeur"],
    indicative: true,
  },
  {
    id: "maldives-overwater-escape",
    slug: "maldives-overwater-escape",
    name: "Maldives Private Overwater Villa & Marine Safari",
    price: "Starting from ₹1,25,000",
    pricePeriod: "/ per person",
    difficulty: "Easy",
    days: "5 Days",
    category: "Experiential",
    blurb:
      "Iconic turquoise lagoon overwater bungalow, sunset dolphin catamaran cruise, and all-inclusive gourmet dining.",
    image: "/images/maldives_dest.jpg",
    location: "North Malé Atoll, Maldives",
    inclusions: ["Flights", "Overwater Bungalow", "Free Tourist Visa", "All-Inclusive Dining", "Speedboat Transfers"],
    indicative: true,
  },
  {
    id: "bhutan-cultural-wellness",
    slug: "bhutan-cultural-wellness",
    name: "Bhutan Thunder Dragon Cultural & Wellness Sanctuary",
    price: "Starting from ₹88,000",
    pricePeriod: "/ per person",
    difficulty: "Easy",
    days: "5 Days",
    category: "Experiential",
    blurb:
      "Tiger's Nest cliffside hike, traditional hot stone herbal baths, dzong monastery visits, and Bhutanese culinary immersions.",
    image: "/images/bhutan_dest.jpg",
    location: "Paro & Thimphu, Bhutan",
    inclusions: ["Flights", "Heritage Eco-Lodge", "SDF Included", "All Meals", "Private Guide & Vehicle"],
    indicative: true,
  },
  {
    id: "canada-wilderness-retreat",
    slug: "canada-wilderness-retreat",
    name: "Canada Alpine & Glacier Retreat",
    price: "Starting from ₹1,85,000",
    pricePeriod: "/ per delegate",
    difficulty: "Moderate",
    days: "8 Days",
    category: "Global Destinations",
    blurb:
      "Breathtaking Banff Rocky Mountain offsite, glacier walks, and luxury lodge team building.",
    image: `${IMG}/canada_dest.png`,
    location: "Banff National Park, Canada",
    inclusions: ["Flights", "Alpine Lodges", "Visa Assistance", "All Meals", "Glacier Excursions"],
    indicative: true,
  },
];

export const featuresSectionData = {
  badge: "Why Toe Tripper",
  heading: "What Truly Sets Us Apart",
  subheading:
    "We do not compete on discounts or mass inventory. We design for clarity, execution discipline, and long-term partnership value.",
  features: [
    {
      icon: "Gem",
      title: "We Do Not Chase Volume",
      desc: "Every itinerary is crafted personally. We focus on depth of experience and quality over mass, cookie-cutter bookings.",
      stat: "Bespoke",
      statLabel: "Personalized Focus",
    },
    {
      icon: "ShieldCheck",
      title: "No Discount Compromises",
      desc: "We never cut corners with unvetted operators. We compete on transparent pricing, clarity, and dependable delivery.",
      stat: "0",
      statLabel: "Hidden Fees or Markups",
    },
    {
      icon: "FileCheck",
      title: "Clarity & Accountability",
      desc: "Structured travel management with single-point ownership. No fragmented vendor handoffs, ambiguity, or rushed planning.",
      stat: "Disciplined",
      statLabel: "Execution SLA",
    },
    {
      icon: "HeartHandshake",
      title: "Long-Term Partnership Value",
      desc: "Building lasting relationships founded on trust, whether managing corporate travel portfolios or bespoke leisure escapes.",
      stat: "Trust-First",
      statLabel: "Enduring Value",
    },
    {
      icon: "Compass",
      title: "Deep Global & Local Expertise",
      desc: "Curated through trusted international partnerships and on-ground specialists to deliver authentic, immersive journeys.",
      stat: "25+",
      statLabel: "Global Destinations",
    },
    {
      icon: "Users",
      title: "Dedicated Human Concierge",
      desc: "Direct support from seasoned travel specialists throughout your journey — real human care before, during, and after.",
      stat: "24/7",
      statLabel: "Human Support",
    },
  ],
};

export const journeySectionData = {
  badge: "Corporate Showcase",
  heading: "Experience the Toe Tripper Difference",
  subheading:
    "Glimpse real corporate offsites, luxury MICE galas, and experiential team retreats organized across the globe.",
  images: [
    { src: `${IMG}/corporate_benefits.jpg`, alt: "Corporate travel desk and airport executive transit" },
    { src: `${IMG}/mice_event_management.jpg`, alt: "MICE plenary conference summit with keynote stage and audience" },
    { src: `${IMG}/corporate_flight_travel.jpg`, alt: "Corporate flight and executive airline transit" },
    { src: `${IMG}/theme_1_adventure.png`, alt: "Experiential outdoor team bonding" },
    { src: `${IMG}/travel_philosophy.jpg`, alt: "Bespoke travel experience at sunset" },
  ],
  ctaLabel: "View Gallery",
  ctaHref: "/gallery",
};

export const guidesSectionData = {
  badge: "Leadership & Expertise",
  heading: "Meet the Visionaries Behind Toe Tripper",
  paragraph1:
    "Founded with a passion for transformative journeys, Toe Tripper brings over a decade of corporate travel expertise, seamless MICE execution, and world-class hospitality.",
  paragraph2:
    "Our team of senior travel architects and event project managers craft customized itineraries that align perfectly with enterprise goals, employee engagement metrics, and executive standards.",
  highlights: [
    { title: "24/7 Dedicated Concierge", desc: "Round-the-clock ground support and immediate travel assistance." },
    { title: "GST & Corporate Compliant", desc: "Streamlined corporate invoicing and full policy compliance." },
  ],
  leadGuide: {
    name: "Toe Tripper Leadership",
    role: "Corporate Travel & MICE Operations",
    bio: "Decades of combined experience managing global corporate retreats, fortune 500 summits, and luxury experiential travel.",
    image: `${IMG}/founder.jpg`,
    badge: "Executive Team",
  },
};

export const processSectionData = {
  badge: "How It Works",
  heading: "From Consultation to Takeoff",
  subheading:
    "Our 4-step corporate travel framework ensures smooth planning, budget optimization, and flawless execution.",
  ctaLabel: "Schedule Consultation",
  ctaHref: "/contact",
  steps: [
    {
      step: "01",
      title: "Consult & Define Objectives",
      desc: "We analyze your company's travel needs, headcount, corporate policies, and event objectives.",
    },
    {
      step: "02",
      title: "Tailored Itinerary & Budgeting",
      desc: "Our travel architects curate customized hotel, flight, venue, and activity options with transparent pricing.",
    },
    {
      step: "03",
      title: "Seamless Operations & Logistics",
      desc: "We secure flights, visas, venue setups, branding, and private ground transport.",
    },
    {
      step: "04",
      title: "On-Ground Concierge & Support",
      desc: "Our dedicated event managers deploy on-site to ensure your team offsite or conference runs flawlessly.",
    },
  ],
};

export const testimonialsSectionData = {
  badge: "Client Testimonials",
  heading: "Trusted by Enterprise Leaders & HR Heads",
  subheading:
    "Read how corporate executives and HR directors rate their offsites, MICE conferences, and retreats with Toe Tripper.",
  testimonials: [
    {
      id: "1",
      quote:
        "Toe Tripper managed our 150-person leadership summit in Dubai impeccably. From gala venue setups to flight management, everything was executed flawlessly.",
      name: "Rajesh Sharma",
      trip: "VP HR, Tech Enterprise",
      rating: 5,
      avatar: `${IMG}/toetripper-logo.png`,
    },
    {
      id: "2",
      quote:
        "The Mauritius team retreat organized by Toe Tripper was the best offsite our company ever had. The attention to detail and 24/7 concierge support was outstanding.",
      name: "Priya Nair",
      trip: "Director of Operations",
      rating: 5,
      avatar: `${BRAND}/Toe Tripper Logo Icon.png`,
    },
    {
      id: "3",
      quote:
        "Seamless corporate billing, excellent hotel partners, and incredible VIP care for our CXO delegation in Australia. Highly recommend Toe Tripper!",
      name: "Anand Verma",
      trip: "Chief Executive Officer",
      rating: 5,
      avatar: `${IMG}/toetripper-logo.png`,
    },
  ],
};

export const journalSectionData = {
  badge: "Corporate Journal",
  heading: "Insights on MICE, Travel ROI & Retreats",
  subheading:
    "Explore strategic guides, corporate travel trends, destination spotlights, and team building tips.",
  ctaLabel: "Read Corporate Journal",
  ctaHref: "/journal",
  posts: [
    {
      slug: "maximizing-roi-on-corporate-retreats",
      title: "Maximizing ROI on Corporate Team Offsites in 2026",
      category: "MICE Strategy",
      readTime: "4 min read",
      image: `${IMG}/corporate_desk.jpg`,
    },
    {
      slug: "top-mice-destinations-for-indian-enterprises",
      title: "Top 5 MICE Destinations for Indian Enterprises This Year",
      category: "Destination Guide",
      readTime: "5 min read",
      image: `${IMG}/indian_corporate_desk.png`,
    },
    {
      slug: "cxo-vip-travel-best-practices",
      title: "Best Practices for Executive & CXO VIP Travel Logistics",
      category: "Executive Care",
      readTime: "3 min read",
      image: `${IMG}/indian_cxo_vip_travel.png`,
    },
  ],
};

export type FaqItem = {
  q: string;
  a: string;
  category?: string;
};

export const faqSectionData = {
  badge: "FAQ & GUIDANCE",
  heading: "Frequently Asked Questions",
  subheading:
    "Everything you need to know about planning corporate travel, MICE events, GST invoicing, and custom experiential itineraries with Toe Tripper.",
  ctaLabel: "Get in Touch",
  ctaHref: "/contact",
  items: [
    {
      q: "What corporate travel services does Toe Tripper provide?",
      a: "We provide end-to-end corporate travel management, MICE (Meetings, Incentives, Conferences, Exhibitions), leadership retreats, CXO VIP travel, group flights, hotel bookings, visa assistance, and 24/7 on-ground concierge support.",
      category: "Corporate & MICE",
    },
    {
      q: "What group sizes do you accommodate for MICE and offsites?",
      a: "We manage corporate groups of all sizes — from intimate 10-person CXO retreats to large 500+ delegate MICE conferences.",
      category: "Delegations",
    },
    {
      q: "Do you provide compliant corporate GST invoices?",
      a: "Yes! Toe Tripper provides fully compliant corporate GST invoices with itemized billing and state-specific GSTIN reconciliation for verified enterprise accounts.",
      category: "GST & Billing",
    },
    {
      q: "How far in advance should we plan a corporate offsite or MICE event?",
      a: "For international MICE events (e.g., Dubai, Singapore, Australia), we recommend starting 6 to 8 weeks in advance. For domestic Indian retreats, 3 to 4 weeks planning is ideal.",
      category: "Planning",
    },
    {
      q: "What happens in case of emergency flight or hotel changes?",
      a: "Our 24/7 Travel Concierge desk responds immediately to handle emergency flight re-bookings, hotel extensions, or itinerary changes with zero operational downtime for your team.",
      category: "24/7 Support",
    },
    {
      q: "Can private groups and families customize experiential holiday itineraries?",
      a: "Yes! Beyond enterprise corporate accounts, our travel architects curate bespoke experiential private journeys and customized luxury itineraries for families, couples, and discerning private groups.",
      category: "Custom Itineraries",
    },
    {
      q: "How do you handle visa processing and international travel logistics?",
      a: "Every trip includes dedicated visa concierge assistance, end-to-end travel insurance coordination, verified luxury transport partners, and a dedicated 24/7 travel desk monitoring flight statuses and ground logistics in real time.",
      category: "Logistics",
    },
  ],
};

export const ctaBannerData = {
  heading: "You Dream, We Deliver.",
  subheading:
    "Partner with a structured travel partner dedicated to clarity, execution discipline, and extraordinary journeys.",
  ctaLabel: "Contact Us",
  ctaHref: "/contact",
  bgImage: `${IMG}/travel_philosophy.jpg`,
};

export const footerData = {
  brandName: "Toe Tripper.",
  logoUrl: `${BRAND}/Toe Tripper Logo.png`,
  iconUrl: `${BRAND}/Toe Tripper Logo Icon.png`,
  tagline:
    "A structured travel partner crafting effortless corporate travel, curated experiential holidays, and seamless MICE execution.",
  contactInfo: {
    email: "nikita@toetripper.com",
    phone: "+91 98866 89001",
    address: "Mehta House, Dhobitalao, Mumbai 400002",
  },
  services: [
    { label: "MICE and Events", href: "/services/mice-incentive" },
    { label: "Corporate Travel Desk", href: "/services/corporate-travels" },
    { label: "Experiential Holidays", href: "/services/experiential-holidays" },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Destinations", href: "/destinations" },
    { label: "Journal", href: "/journal" },
    { label: "Testimonials", href: "/feedback" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Cancellation & Refunds", href: "/cancellation-policy" },
  ],
  copyright: "© 2026 Toe Tripper Travel Agency. All rights reserved.",
};

/* --- Aliases for compatibility --- */
export const hero = heroData;
export const about = aboutData;
export const trustStats = trustStatsData;
export const hikes = featuredHikesData;
export const hikesSection = hikesSectionData;
export const testimonials = testimonialsSectionData.testimonials;
export const testimonialsSection = testimonialsSectionData;
export const journalPosts = journalSectionData.posts;
export const journalSection = journalSectionData;
export const faqs = faqSectionData.items;
export const faqSection = faqSectionData;
export const ctaBanner = ctaBannerData;
