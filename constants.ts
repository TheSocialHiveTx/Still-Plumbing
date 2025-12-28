
export const BUSINESS_INFO = {
  name: "Still Plumbing",
  phone: "(281) 827-3026",
  phoneRaw: "2818273026",
  address: "Gardenia Trail, Pasadena, TX 77505",
  city: "Pasadena",
  state: "TX",
  zip: "77505",
  rating: "5.0",
  reviewsCount: "14",
  hours: "Opens 7 AM",
};

export const PROJECT_DETAILS = {
  summary: "Still Plumbing is a high-converting, local service platform dedicated to providing Pasadena, TX residents with immediate, professional plumbing solutions. The site prioritizes emergency readiness, trust signals, and rapid response times, with click-to-call functionality as the primary driver for lead generation.",
  seo: {
    title: "Still Plumbing | Top-Rated Plumber in Pasadena, TX | Fast Response",
    description: "Expert plumbing services in Pasadena, TX. Same-day repairs, 5-star rated local professionals. Licensed and insured. Call Still Plumbing at (281) 827-3026 now!",
    h1: "Reliable, Same-Day Plumbing in Pasadena, TX",
    keywords: ["plumber Pasadena TX", "emergency plumbing Pasadena", "drain cleaning Pasadena", "water heater repair Pasadena", "Still Plumbing"],
    slug: "plumber-pasadena-tx",
    schema: {
      "@context": "https://schema.org",
      "@type": "PlumbingBusiness",
      "name": "Still Plumbing",
      "image": "https://picsum.photos/800/600",
      "@id": "",
      "url": "https://stillplumbingpasadena.com",
      "telephone": "+12818273026",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Gardenia Trail",
        "addressLocality": "Pasadena",
        "addressRegion": "TX",
        "postalCode": "77505",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 29.6911,
        "longitude": -95.2091
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "07:00",
        "closes": "19:00"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "14"
      }
    }
  }
};

export const SERVICES = [
  {
    title: "Emergency Repairs",
    desc: "Burst pipes, major leaks, or overflowing toilets? We offer rapid response for all Pasadena plumbing emergencies.",
    icon: "AlertCircle"
  },
  {
    title: "Drain Cleaning",
    desc: "Stubborn clogs don't stand a chance. We use professional-grade equipment to clear your lines safely.",
    icon: "Droplets"
  },
  {
    title: "Water Heater Service",
    desc: "Expert repair and installation for traditional and tankless units. Ensure your hot water never runs out.",
    icon: "Thermometer"
  },
  {
    title: "Fixture Upgrades",
    desc: "Installation of faucets, sinks, showers, and toilets. Modernize your kitchen and bathroom efficiently.",
    icon: "Wrench"
  },
  {
    title: "Pipe Inspection",
    desc: "Advanced leak detection and camera inspections to identify issues before they become disasters.",
    icon: "Search"
  },
  {
    title: "Commercial Plumbing",
    desc: "Reliable service for Pasadena businesses. We keep your facility running smoothly with minimal downtime.",
    icon: "Building"
  }
];

export const FAQS = [
  {
    q: "Are you licensed and insured?",
    a: "Yes! Still Plumbing is fully licensed and insured to operate in Pasadena and the surrounding Texas areas, ensuring you and your property are protected."
  },
  {
    q: "Do you offer plumbing inspections?",
    a: "Absolutely. We recommend annual inspections to catch small leaks or sediment build-up in water heaters before they lead to costly repairs."
  },
  {
    q: "How fast can you get to my home in Pasadena?",
    a: "We prioritize local calls in the 77505 area. Most emergency calls receive same-day service, often within a 2-4 hour window."
  },
  {
    q: "What areas do you cover besides Pasadena?",
    a: "While we are based in Pasadena, we proudly serve nearby communities in Southeast Harris County. Call us to confirm coverage for your specific address."
  },
  {
    q: "How do you provide pricing or estimates?",
    a: "We provide upfront, transparent pricing. For most jobs, we'll provide a clear estimate after a brief on-site assessment so there are no surprises."
  }
];

export const LAUNCH_CHECKLIST = [
  "Content Review: Verify all Pasadena-specific keywords and phone numbers.",
  "Click-to-Call: Test all 'Call Now' buttons on both mobile and desktop.",
  "Mobile Responsiveness: Ensure layout holds up on small iPhone and Android screens.",
  "Page Speed: Check image sizes and script loading times.",
  "Local SEO: Confirm Schema.org markup is valid for Pasadena, TX.",
  "Final Go-Live: Point domain (if available) and perform final form/link sweep."
];
