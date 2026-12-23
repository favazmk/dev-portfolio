/* ============================================================================
 * SITE CONTENT
 * The only file you need to edit to change copy, add work, or reorder things.
 * ========================================================================= */

/** Which half of the portfolio a project belongs to. */
export type Track = "systems" | "craft";

export interface Fact {
  label: string;
  value: string;
}

export interface CaseSection {
  heading: string;
  body: string[];
  /** Rendered as a spec panel beside the prose */
  points?: string[];
}

export interface Project {
  slug: string;
  /** Exact GitHub repo name. "" hides the Source link, for private repos. */
  repo: string;
  track: Track;
  title: string;
  client: string;
  /** Client's own mark, under /public/logos. "" falls back to a wordmark. */
  logo: string;
  /** One line on the card */
  summary: string;
  /** Standfirst at the top of the case study */
  standfirst: string;
  date: string;
  /** "" hides the live link */
  live: string;
  /** Path under /public. Empty renders a generated typographic panel. */
  image: string;
  tags: string[];
  /** Fallback when the GitHub API is unreachable */
  language: string;
  /** Headline stack chips */
  stack: string[];
  facts: Fact[];
  sections: CaseSection[];
}

export const site = {
  name: "Favaz MK",
  fullName: "Muhammed Favaz MK",
  initials: "FMK",
  role: "Full-Stack Web Developer",
  secondRole: "Web Developer at The Web Branding",
  location: "Kochi, Kerala, India",
  availability: "Open for work",
  year: "2026",

  tagline:
    "I build web products that handle money, data and real customers — from the first commit to the live domain.",

  /** The big hero statement, set one line per array entry */
  statement: ["Systems", "that ship."],

  email: "favazmk12@gmail.com",
  phone: "+91 90619 26060",
  github: "favazmk",

  /** Set this to the production domain after deploying */
  url: "https://dev-portfolio-gold-six.vercel.app",

  socials: {
    github: "https://github.com/favazmk",
    instagram: "https://www.instagram.com/fa_was.mk",
    linkedin: "",
    x: "",
  },

  /** The two oversized scrolling bands — one after the contents, one before contact */
  kinetic: {
    opening: ["Design", "Build", "Ship", "Repeat"],
    closing: ["Systems that ship", "Sites that land"],
  },

  /** Numbered contents list, mirroring the section ids on the page */
  index: [
    { n: "01", label: "Profile", href: "#profile" },
    { n: "02", label: "Clients", href: "#clients" },
    { n: "03", label: "Platforms & Systems", href: "#systems" },
    { n: "04", label: "Brand & Marketing Sites", href: "#craft" },
    { n: "05", label: "Archive", href: "#archive" },
    { n: "06", label: "Contact", href: "#contact" },
  ],

  intro: [
    "I'm a full-stack developer at The Web Branding, working with businesses across the UAE and India — clinics, freight, events, cafés, retail — and taking on freelance builds of my own.",
    "Half my work is plumbing: payments, databases, admin panels, the parts that have to be right or someone loses money. The other half is making a page feel like somewhere worth staying.",
    "Most of what I build ends up on a client's own domain, run by people who never open the code. So the admin panel, the handover and the redirects from the old site get the same care as the home page.",
  ],

  bio:
    "Full-stack developer building for businesses across the UAE and India. I take projects from an empty repo to a live product: schema, payments, admin tooling, and the front end people actually see.",

  /** The two halves of the build practice */
  tracks: {
    systems: {
      label: "Platforms & Systems",
      note: "Payments, databases, admin panels, live tracking. Work where being wrong has consequences.",
    },
    craft: {
      label: "Brand & Marketing Sites",
      note: "Sites whose job is to make someone feel something in the first three seconds — then get out of the way.",
    },
  },

  disciplines: [
    {
      n: "01",
      title: "Engineering",
      note: "Next.js, TypeScript and SQL against real payment rails and production data.",
      points: [
        "Payments — Stripe, Razorpay, webhook-verified fulfilment",
        "Data — MySQL, Prisma, Firestore, Supabase",
        "Admin tooling built for non-technical staff",
        "Static exports that deploy anywhere",
      ],
    },
    {
      n: "02",
      title: "Motion & 3D",
      note: "Scroll-driven scenes that stay fast, survive a reload and respect reduced motion.",
      points: [
        "Scroll film — GSAP ScrollTrigger and Lenis",
        "Real-time 3D — Three.js and custom shaders",
        "Maps and globes — d3-geo and MapLibre",
        "A readable static version for reduced motion",
      ],
    },
  ],

  skills: [
    "TypeScript", "Next.js", "React", "Node & Express", "Prisma / SQL",
    "Stripe & Razorpay", "Firebase", "GSAP", "Astro", "Tailwind CSS",
    "Three.js", "MySQL", "PHP", "n8n",
  ],

  stats: [
    { value: "53", label: "GitHub repositories" },
    { value: "46", label: "Brands worked with" },
    { value: "12", label: "Live on client domains" },
    { value: "2", label: "Years building for the web" },
  ],

  contact: {
    heading: "Let's talk",
    note: "Got a project, a hard problem, or just want to say hi? Send it over — I read every message.",
  },
} as const;

/* ---------------------------------------------------------------------------
 * CLIENTS
 * Marks are normalised to white silhouettes so a mixed set reads as one wall.
 * `work` separates brands I built for from agency brands whose campaigns I
 * worked on.
 * ------------------------------------------------------------------------ */
export interface Client {
  name: string;
  logo: string;
  work: "build" | "brand";
}

export const clients: Client[] = [
  { name: "STEPS Clinic", logo: "/logos/steps.png", work: "build" },
  { name: "Little Cherries", logo: "/logos/little-cherries.png", work: "build" },
  { name: "Alnajd Decor", logo: "/logos/alnajd.png", work: "build" },
  { name: "German Mirror", logo: "/logos/german-mirror.png", work: "build" },
  { name: "Bun Mee", logo: "/logos/bun-mee.png", work: "build" },
  { name: "Speed Point", logo: "/logos/speed-point.png", work: "build" },
  { name: "Lyon Movers", logo: "/logos/lyon-movers.png", work: "build" },
  { name: "Greenway Cargo", logo: "/logos/greenway-cargo.png", work: "build" },
  { name: "HarrietBuildesign", logo: "/logos/harriet.png", work: "build" },
  { name: "Mio Frames", logo: "", work: "build" },
  { name: "Nimisha", logo: "", work: "build" },
  { name: "Fly Wheel", logo: "", work: "build" },
  { name: "Haya Digital", logo: "", work: "build" },
  { name: "Rodos Kitchen", logo: "/logos/rodos.png", work: "build" },
  { name: "Royal Marble", logo: "/logos/royal-marble.png", work: "build" },
  { name: "Pandur", logo: "/logos/pandur.svg", work: "build" },
  { name: "MENAARC", logo: "/logos/menaarc.svg", work: "build" },
  { name: "Safeway Switchgears", logo: "/logos/safeway.png", work: "build" },
  { name: "Flyzone Freight", logo: "/logos/flyzone.svg", work: "build" },
  { name: "Netex Freight", logo: "/logos/netex.png", work: "build" },
  { name: "Rashid Ali Hassan Cafeteria", logo: "/logos/rashid-ali.png", work: "build" },
  { name: "Mice Media", logo: "/logos/micemedia.png", work: "build" },
  { name: "Bandhan Contracting", logo: "/logos/bandhan.png", work: "build" },
  { name: "Today's Fit Gym", logo: "/logos/todaysfit.png", work: "build" },
  { name: "The Web Branding", logo: "/logos/web-branding.png", work: "build" },
  { name: "Attention Reset", logo: "/logos/attention-reset.svg", work: "build" },
  { name: "Gala IT Care", logo: "/logos/gala.svg", work: "build" },
  { name: "Shaista Fathima", logo: "/logos/shaista.svg", work: "build" },
  { name: "Hashir Nisam", logo: "/logos/hashir-nisam.svg", work: "build" },
  { name: "DocMate", logo: "/logos/docmate.png", work: "build" },
  { name: "Zevaa", logo: "/logos/zevaa.svg", work: "build" },
  { name: "Imperial Star Events", logo: "/logos/imperial-star.png", work: "build" },
  { name: "Sam Fitness", logo: "/logos/sam-fitness.png", work: "build" },

  { name: "Cedar Cosmetics", logo: "/logos/agency/cedar-cosmetics.png", work: "brand" },
  { name: "Vogue Venue", logo: "/logos/agency/vogue-venue.png", work: "brand" },
  { name: "Silvan Global", logo: "/logos/agency/silvan-global.png", work: "brand" },
  { name: "Ray Sports UAE", logo: "/logos/agency/ray-sports.png", work: "brand" },
  { name: "The Specs Store", logo: "/logos/agency/the-specs-store.png", work: "brand" },
  { name: "Brod", logo: "/logos/agency/brod.png", work: "brand" },
  { name: "Indus Jewellers", logo: "/logos/agency/indus-jewellers.png", work: "brand" },
  { name: "Magic Mirror Beauty Salon", logo: "/logos/agency/magic-mirror.png", work: "brand" },
  { name: "The Leather Doctor", logo: "/logos/agency/leather-doctor.png", work: "brand" },
  { name: "Desert Fresh Market", logo: "/logos/agency/desert-fresh.png", work: "brand" },
  { name: "Extragram Jewels", logo: "/logos/agency/extragram-jewels.png", work: "brand" },
  { name: "Diora Jewellery", logo: "/logos/agency/diora-jewellery.png", work: "brand" },
  { name: "Zawaya", logo: "/logos/agency/zawaya.png", work: "brand" },
];

/* ---------------------------------------------------------------------------
 * PROJECTS
 * `track` decides which gallery a project appears in. Every project here gets
 * a case study at /work/<slug>.
 * ------------------------------------------------------------------------ */
export const projects: Project[] = [
  /* ===================== SYSTEMS ===================== */
  {
    slug: "steps-clinic",
    logo: "/logos/steps.png",
    repo: "",
    track: "systems",
    title: "STEPS Clinic",
    client: "STEPS Clinic — Al Nahda, Dubai",
    summary:
      "Two clinic sites from one codebase — polyclinic and aesthetics — with live appointment booking and a lead inbox for paid ads.",
    standfirst:
      "One clinic, two audiences. Someone with a fever and someone considering a skin treatment should not land on the same page, but the booking system behind them is the same.",
    date: "DEC 2026",
    live: "https://stepsclinic.ae",
    image: "/work/steps.webp",
    tags: ["Healthcare", "Booking"],
    language: "Astro",
    stack: ["Astro", "TypeScript", "PHP", "SQLite"],
    facts: [
      { label: "Role", value: "Design, build, deploy" },
      { label: "Sites", value: "Polyclinic + aesthetics" },
      { label: "Pages", value: "220+ across both" },
      { label: "Booking", value: "Wellnox API" },
    ],
    sections: [
      {
        heading: "Two sites, one booking flow.",
        body: [
          "stepsclinic.ae and aesthetic.stepsclinic.ae look and read differently, but they live in one workspace. The booking flow, the accessible dropdowns and the icons are shared code, so a fix to booking reaches both sites at once.",
          "Appointments go to Wellnox, the clinic's own booking system, through a small PHP proxy. The API key stays on the server and never reaches the browser.",
        ],
        points: [
          "Shared booking flow across both sites",
          "Server-side proxy to the clinic's booking system",
          "Doctors not in the system fall back to call or WhatsApp",
          "Static Astro pages on ordinary shared hosting",
        ],
      },
      {
        heading: "Ads need somewhere to land, and leads need somewhere to go.",
        body: [
          "Paid campaigns get their own landing page, kept out of search. Each enquiry is saved with the click ID and campaign tags that brought it in, so the clinic can see which ad produced which lead.",
          "Staff work through those leads in a password-protected inbox with status, date filters, search and CSV export.",
        ],
      },
    ],
  },
  {
    slug: "little-cherries",
    logo: "/logos/little-cherries.png",
    repo: "",
    track: "systems",
    title: "Little Cherries",
    client: "Little Cherries — Abu Dhabi, UAE",
    summary:
      "Kids' wear store moved off Shopify onto its own engine: 40 products, shop-by-age, UAE delivery rules and an admin the client runs.",
    standfirst:
      "Parents shop by age before they shop by style. The store is built around that, and around never showing a price the checkout won't honour.",
    date: "DEC 2026",
    live: "https://littlecherries.ae",
    image: "/work/little-cherries.webp",
    tags: ["E-commerce", "Migration"],
    language: "TypeScript",
    stack: ["Next.js 15", "MySQL", "Tailwind CSS", "Hostinger"],
    facts: [
      { label: "Role", value: "Design, build, deploy" },
      { label: "Built on", value: "Zevaa Commerce Engine" },
      { label: "Catalogue", value: "40 products" },
      { label: "From", value: "Shopify" },
    ],
    sections: [
      {
        heading: "The shared engine, under a very different skin.",
        body: [
          "This is a client store built from the Zevaa commerce engine. Orders, stock, coupons and the admin come from the core. The scrapbook look, the hand-drawn accents and the shop-by-age navigation belong to Little Cherries alone.",
          "Every old Shopify URL redirects to its new page, so existing links and search results keep working.",
        ],
      },
      {
        heading: "The price shown is the price charged.",
        body: [
          "Delivery is a flat rate, free above a threshold, and free on a first order. That last rule is the awkward one: it has to know whether this shopper has ordered before, even if they type their phone number differently the second time.",
          "The server decides it, and the same calculation runs for the cart display and for the final order, so the two can't drift apart.",
        ],
        points: [
          "First-order check on account, email and normalised phone",
          "Size filter matches only variants in stock",
          "Scheduled sales that start and end on their own",
          "Delivery rates and promotions editable in the admin",
        ],
      },
    ],
  },
  {
    slug: "alnajd-decor",
    logo: "/logos/alnajd.png",
    repo: "",
    track: "systems",
    title: "Alnajd Decor",
    client: "Alnajd Decor — UAE",
    summary:
      "Store for laser-cut metal wall art, with a size guide drawn to scale, Stripe Checkout and cash on delivery.",
    standfirst:
      "The catalogue arrived as handwritten price sheets. The hard question for a buyer is how big a piece will look on their own wall.",
    date: "DEC 2026",
    live: "",
    image: "/work/alnajd.webp",
    tags: ["E-commerce", "Payments"],
    language: "TypeScript",
    stack: ["Next.js 15", "MySQL", "Stripe", "Tailwind v4"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Catalogue", value: "61 designs" },
      { label: "Payments", value: "Stripe + cash on delivery" },
      { label: "Status", value: "Built, not yet public" },
    ],
    sections: [
      {
        heading: "From handwritten sheets to a catalogue.",
        body: [
          "Sixty-one designs — calligraphy, wildlife, cars, landmarks — were taken from the client's price sheets and given a name, description, category and size. Pieces renumbered on a newer sheet keep their old codes, so re-importing renames a product instead of duplicating it.",
          "Each product page shows the piece as a cut-out, on a wall and in a real photograph, with a size guide drawn to scale. A design with no price cannot be published.",
        ],
      },
      {
        heading: "Stock is reserved, then released.",
        body: [
          "The server re-prices the bag from the database, reserves stock and creates the order before sending anyone to Stripe. If the payment page expires unpaid, a webhook cancels the order and puts the stock back.",
        ],
        points: [
          "Prices never trusted from the browser",
          "Signed webhook confirms payment even if the tab closes",
          "Expired checkouts return their stock",
          "Admin for orders, products, enquiries and delivery rates",
        ],
      },
    ],
  },
  {
    slug: "bun-mee",
    logo: "/logos/bun-mee.png",
    repo: "",
    track: "systems",
    title: "Bun Mee",
    client: "Bun Mee Café — Ajman, UAE",
    summary:
      "Burger café site with a 3D burger build, a full cart and WhatsApp ordering limited to a 10 km delivery radius.",
    standfirst:
      "The café already takes orders on WhatsApp. The site's job was to make those orders complete, priced correctly and close enough to deliver.",
    date: "DEC 2026",
    live: "https://bunmee.ae",
    image: "/work/bun-mee.webp",
    tags: ["Ordering", "3D"],
    language: "JavaScript",
    stack: ["Vite", "Three.js", "GSAP", "PHP"],
    facts: [
      { label: "Role", value: "Design, build, deploy" },
      { label: "Menu", value: "46 items" },
      { label: "Ordering", value: "WhatsApp + order log" },
      { label: "Maps", value: "Leaflet, OpenStreetMap" },
    ],
    sections: [
      {
        heading: "Keep WhatsApp, fix the order.",
        body: [
          "Guests build a cart, drop a pin on the map and place the order. The server prices it again from the menu, checks the delivery radius again and saves it. Then WhatsApp opens with the whole order written out and a private receipt link staff can check it against.",
          "If the server can't be reached, the same written order still goes out on WhatsApp.",
        ],
        points: [
          "Outside 10 km, the order button stays locked",
          "Prices and radius re-checked on the server",
          "Private receipt link with live order status",
          "Staff order log with statuses and CSV export",
        ],
      },
      {
        heading: "One menu file runs everything.",
        body: [
          "The home page, the full menu, the combos and the server all read the same menu data. A price change is one edit, and meal savings are worked out from it rather than typed in.",
          "Around that sits the fun part: a Three.js burger that builds itself as you scroll.",
        ],
      },
    ],
  },
  {
    slug: "docmate",
    logo: "/logos/docmate.png",
    repo: "docmate-app",
    track: "systems",
    title: "DocMate",
    client: "docmate.ae — UAE",
    summary:
      "Doctor booking platform across Dubai, Sharjah and Ajman. Hospital networks, specialties, appointment requests and an admin panel on live data.",
    standfirst:
      "Patients search for specialists across three emirates and request an appointment. A coordinator calls back to confirm. The platform books requests, not slots — and that one decision shaped the whole system.",
    date: "OCT 2026",
    live: "https://docmate.ae",
    image: "/work/docmate.webp",
    tags: ["Full-stack", "Healthcare"],
    language: "TypeScript",
    stack: ["Next.js 14", "MySQL", "Prisma 6", "NextAuth"],
    facts: [
      { label: "Role", value: "Design, build, deploy" },
      { label: "Database", value: "MySQL / MariaDB" },
      { label: "Auth", value: "NextAuth v4 (JWT)" },
      { label: "Hosting", value: "Hostinger, Node 22" },
    ],
    sections: [
      {
        heading: "Booking a real slot is a promise you can't keep.",
        body: [
          "The obvious build is a calendar: show the doctor's free slots, let the patient take one, send a confirmation. It demos beautifully and breaks on contact with how clinics actually run — a consultant overruns, an emergency lands, the receptionist moves three people, and now the website has told four patients something that isn't true.",
          "So DocMate books an appointment request, not a booking. The patient picks a doctor and a preferred window, a coordinator calls back and confirms the real time. The site never makes a promise the clinic hasn't agreed to.",
        ],
      },
      {
        heading: "A schema that matches how hospitals are organised.",
        body: [
          "UAE healthcare runs in groups: a hospital brand owns several branches, each branch staffs doctors, each doctor holds specialties. Flattening that into 'doctors with an address' makes search wrong the moment a consultant works at two branches.",
          "The data model mirrors the real hierarchy, so a doctor can appear under every branch they work at without duplicating the record.",
        ],
        points: [
          "HospitalGroup → Clinic → Doctor → Appointment",
          "Specialty as a join, not a string on the doctor",
          "Reviews attached to doctors, moderated in admin",
          "Prebuilt search index endpoint for fast lookup",
        ],
      },
      {
        heading: "One database, no staging, so the admin panel had to be safe.",
        body: [
          "The admin panel edits production data directly — there is one database and no staging environment. That's a constraint, not an ideal, and it changes how you build: destructive actions confirm, writes are scoped by role, and uploads land behind an authenticated route rather than a public bucket.",
          "Auth is NextAuth with JWT sessions and bcrypt-hashed credentials. Appointment notifications go out over SMTP with Nodemailer.",
        ],
      },
      {
        heading: "What shipped.",
        body: [
          "A live platform at docmate.ae, deploying on every push to master, that clinic staff run day to day without a developer in the loop.",
        ],
      },
    ],
  },
  {
    slug: "zevaa-commerce",
    logo: "/logos/zevaa.svg",
    repo: "zevaa-ecommerce",
    track: "systems",
    title: "Zevaa Commerce Engine",
    client: "Multi-client agency template",
    summary:
      "A reusable commerce engine. Client stores are created from it and customised through config and a theme layer — never by editing the core.",
    standfirst:
      "Every agency ends up with six nearly identical e-commerce codebases and no way to fix a bug once. This is the attempt to not do that.",
    date: "OCT 2026",
    live: "",
    image: "/work/zevaa.webp",
    tags: ["Architecture", "E-commerce"],
    language: "TypeScript",
    stack: ["Next.js 15", "MySQL / Supabase", "Razorpay", "Zod"],
    facts: [
      { label: "Role", value: "Architect & author" },
      { label: "Pattern", value: "Core / theme / providers" },
      { label: "Payments", value: "Razorpay" },
      { label: "Data", value: "MySQL or Supabase" },
    ],
    sections: [
      {
        heading: "The copy-paste store problem.",
        body: [
          "Build three client stores by forking the last one and you now maintain three divergent codebases. A tax bug fixed in one never reaches the others. Six months later nobody remembers which fork has the good checkout.",
          "The fix is boring and structural: make the commerce logic a core that clients cannot edit, and push everything client-specific into configuration and a theme layer.",
        ],
      },
      {
        heading: "Four layers, enforced.",
        body: [
          "The repository is the master template. Client stores are generated from it, and the rules that keep it generic are written down so future work doesn't quietly erode the boundary.",
        ],
        points: [
          "Commerce Core — orders, inventory, cart maths, tax, shipping, coupons",
          "Theme — branding, tokens, layouts, product card variants",
          "Providers — payment and email behind stable interfaces",
          "Repositories — data access behind interfaces, no queries in UI",
        ],
      },
      {
        heading: "The admin surface is the actual product.",
        body: [
          "Storefronts are the easy half. What makes a store usable by a client is the back office: bulk product edits, CSV import and export with a downloadable template, inventory, order history, moderated reviews, media, settings and sales charts.",
          "Swapping the database between self-hosted MySQL and Supabase is a provider change, not a rewrite — because data access sits behind repository interfaces rather than being sprinkled through components.",
        ],
      },
    ],
  },
  {
    slug: "imperial-star",
    logo: "/logos/imperial-star.png",
    repo: "imperial-star-events",
    track: "systems",
    title: "Imperial Star Events",
    client: "Events & ticketing",
    summary:
      "Event ticketing with Stripe checkout, signed webhooks and QR-coded tickets issued on confirmed payment.",
    standfirst:
      "Taking money is easy. Taking money reliably — so every paid ticket exists and no unpaid one does — is the whole job.",
    date: "OCT 2026",
    live: "https://imperial-star-events.vercel.app",
    image: "/work/imperial-star.webp",
    tags: ["Payments", "Ticketing"],
    language: "TypeScript",
    stack: ["Next.js", "Stripe", "QR", "Framer Motion"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Payments", value: "Stripe Checkout" },
      { label: "Fulfilment", value: "Webhook-driven" },
      { label: "Ticket", value: "Generated QR code" },
    ],
    sections: [
      {
        heading: "Never issue a ticket from the browser.",
        body: [
          "The tempting shortcut is to generate the ticket when the customer lands on the success page. It works right up until someone closes the tab during redirect, or opens the success URL directly, and now you've either lost a paying customer's ticket or minted a free one.",
          "So the browser never issues anything. Checkout hands off to Stripe, and the ticket is created only when Stripe's webhook confirms the payment — server to server, signature verified.",
        ],
        points: [
          "/api/checkout creates the Stripe session",
          "/api/stripe/webhook verifies the signature and fulfils",
          "QR ticket generated only on confirmed payment",
          "Closing the tab mid-redirect still delivers the ticket",
        ],
      },
      {
        heading: "The front of house still has to sell.",
        body: [
          "An events company is selling an atmosphere, so the marketing side carries real imagery and motion — Framer Motion transitions, scroll-driven reveals — while the money path underneath stays strict and boring.",
        ],
      },
    ],
  },
  {
    slug: "attention-reset",
    logo: "/logos/attention-reset.svg",
    repo: "Attention-Reset",
    track: "systems",
    title: "Attention Reset",
    client: "Direct-to-consumer product",
    summary:
      "A paid digital product with Razorpay checkout, Firebase auth, and Meta pixel tracking that dedupes browser and server events.",
    standfirst:
      "A product that sells directly to consumers lives or dies on whether its ad tracking tells the truth. Most implementations quietly lie.",
    date: "SEP 2026",
    live: "https://attention-reset.vercel.app",
    image: "/work/attention-reset.png",
    tags: ["Payments", "Analytics"],
    language: "JavaScript",
    stack: ["React", "Firebase", "Razorpay", "Meta CAPI"],
    facts: [
      { label: "Role", value: "Build" },
      { label: "Payments", value: "Razorpay" },
      { label: "Auth", value: "Firebase" },
      { label: "Tracking", value: "Pixel + Conversions API" },
    ],
    sections: [
      {
        heading: "Browser tracking is blocked. Server tracking is blind.",
        body: [
          "The Meta pixel in the browser carries the richest context — but ad blockers, Safari's protections and plain network failures mean a large share of real traffic never reports. Server-side events always arrive, but know less.",
          "Sending both is the answer, and the trap: do it naively and Meta counts every conversion twice, your cost-per-acquisition looks half what it is, and you scale spend on a number that isn't real.",
        ],
      },
      {
        heading: "Fire both, share an event ID, let Meta collapse them.",
        body: [
          "Every event is issued once with a single generated event ID, then sent from both the browser and the server carrying that same ID. Whichever copy arrives — or both — Meta deduplicates to exactly one event.",
        ],
        points: [
          "One event ID generated per event, shared by both copies",
          "Browser copy carries full context, server copy always lands",
          "Purchase is excluded from the shared helper on purpose",
          "Purchase fires only after Razorpay confirms the money server-side",
        ],
      },
      {
        heading: "A conversion can never be reported for a payment that didn't happen.",
        body: [
          "Purchase is deliberately handled outside the general tracking path: the browser fires at the moment of success, and the server fires only after payment verification confirms Razorpay actually took the money. Optimistic conversion reporting is how ad accounts learn the wrong thing.",
        ],
      },
    ],
  },
  {
    slug: "netex-freight",
    logo: "/logos/netex.png",
    repo: "Netex-Freight",
    track: "systems",
    title: "Netex Freight",
    client: "Netex Freight FZE LLC — Dubai",
    summary:
      "Carrier network hub with real-time cargo tracking on Firestore, an interactive route map and a secure dispatch portal.",
    standfirst:
      "A freight customer has exactly one question: where is my container. Everything else on the site is secondary to answering it.",
    date: "AUG 2026",
    live: "https://favazmk.github.io/Netex-Freight/",
    image: "/work/netex.webp",
    tags: ["Real-time", "Logistics"],
    language: "JavaScript",
    stack: ["Firebase Firestore", "Vanilla SPA", "Admin portal"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Data", value: "Firebase Firestore" },
      { label: "Admin", value: "Dispatch management" },
      { label: "Build", value: "No framework" },
    ],
    sections: [
      {
        heading: "Tracking is the product; the brochure is the wrapper.",
        body: [
          "Netex operates sea, air and land corridors out of Dubai. Customers arrive with a reference number, not an interest in the company's values — so tracking is reachable immediately and reads clearly on a phone in a yard.",
          "Shipment state lives in Firestore, so a status pushed by dispatch appears on the customer's screen without a refresh.",
        ],
        points: [
          "Firestore subscriptions for live shipment status",
          "Secure admin portal for dispatch to update consignments",
          "Interactive global route mapping",
          "Multi-page SPA, hand-written, no framework",
        ],
      },
      {
        heading: "Hand-written, because the dependency budget was zero.",
        body: [
          "The whole thing is plain JavaScript against the Firestore SDK. For a site this size a framework would have added build complexity and bundle weight without removing a single real problem.",
        ],
      },
    ],
  },
  {
    slug: "review-collector",
    logo: "/logos/web-branding.png",
    repo: "review-collector",
    track: "systems",
    title: "Review Collector",
    client: "The Web Branding",
    summary:
      "Collects a customer's review on your own page, then hands them to Google with their text already on the clipboard.",
    standfirst:
      "The feature everyone asks for — 'just post the review to Google for them' — is impossible. This is the honest version of it.",
    date: "AUG 2026",
    live: "https://review-collector-eosin.vercel.app",
    image: "",
    tags: ["Product", "Node"],
    language: "JavaScript",
    stack: ["Node", "Express", "Postgres"],
    facts: [
      { label: "Role", value: "Build" },
      { label: "Stack", value: "Node + Express + Postgres" },
      { label: "Build step", value: "None" },
      { label: "Hosting", value: "Vercel" },
    ],
    sections: [
      {
        heading: "Read the terms before building the feature.",
        body: [
          "The brief was to let a business collect reviews and publish them to Google automatically. There is no API that creates a Google review, and Google's review form cannot be pre-filled. The Business Profile API reads reviews; it does not write them.",
          "Building it anyway means either a scraper that breaks and risks the client's listing, or a feature that silently doesn't work. Both are worse than saying so up front.",
        ],
      },
      {
        heading: "Remove the friction you're actually allowed to remove.",
        body: [
          "The real obstacle isn't the click through to Google — it's the blank box. People agree to leave a review and then don't know what to write.",
          "So the customer writes their review on the business's own page, where it can be captured and kept. Then they're handed to Google with their own text already on their clipboard: one paste, one submit. Nothing is faked, no terms are bent, and the business keeps a copy either way.",
        ],
        points: [
          "Review captured and stored before the hand-off",
          "Customer's own words placed on their clipboard",
          "No scraping, no impersonation, no pre-filled Google form",
          "Node + Express + Postgres, no build step, no framework",
        ],
      },
    ],
  },
  {
    slug: "catalogue-generator",
    logo: "",
    repo: "catalogue-generator",
    track: "systems",
    title: "Catalogue Generator",
    client: "Internal tool",
    summary:
      "Drop in a spreadsheet of products, get back a print-ready PDF catalogue — generated in the browser.",
    standfirst:
      "A sales team was rebuilding the same PDF catalogue by hand in a design tool every time a price changed.",
    date: "JUN 2026",
    live: "https://catalogue-generator-a.vercel.app",
    image: "",
    tags: ["Tooling", "PDF"],
    language: "TypeScript",
    stack: ["React", "@react-pdf/renderer", "SheetJS"],
    facts: [
      { label: "Role", value: "Build" },
      { label: "Input", value: "CSV / XLSX" },
      { label: "Output", value: "Print-ready PDF" },
      { label: "Server", value: "None — all client-side" },
    ],
    sections: [
      {
        heading: "The spreadsheet is already the source of truth.",
        body: [
          "Product data lived in a spreadsheet and the catalogue lived in a design file, so every price change meant somebody manually retyping rows into layouts and re-exporting. Slow, and reliably wrong by a few rows.",
          "The tool takes the spreadsheet as the input it already is: drag in a CSV or Excel export, get a laid-out PDF back.",
        ],
        points: [
          "Drag-and-drop CSV or XLSX parsing",
          "PDF composed with @react-pdf/renderer",
          "Runs entirely in the browser — no upload, no server",
          "Product data never leaves the user's machine",
        ],
      },
      {
        heading: "No server, on purpose.",
        body: [
          "Generating PDFs in the browser removes the entire question of where customer pricing data is stored and who can reach it. Nothing is uploaded, so there is nothing to secure, bill for, or leak.",
        ],
      },
    ],
  },

  /* ===================== CRAFT ===================== */
  {
    slug: "german-mirror",
    logo: "/logos/german-mirror.png",
    repo: "",
    track: "craft",
    title: "German Mirror",
    client: "German Mirror (Mirr Oils) — Hamriyah Free Zone, UAE",
    summary:
      "Six-language site for a lubricants manufacturer: 49 products, a 3D pack hero and data sheets that generate themselves.",
    standfirst:
      "A lubricants buyer wants a grade, a pack size and a data sheet, in their own language. Everything on the site is arranged around getting them there.",
    date: "DEC 2026",
    live: "",
    image: "/work/german-mirror.webp",
    tags: ["Catalogue", "Multilingual"],
    language: "TypeScript",
    stack: ["Next.js 16", "GSAP", "Three.js", "Lenis"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Languages", value: "Six, including Arabic" },
      { label: "Products", value: "49" },
      { label: "Status", value: "Built, awaiting domain switch" },
    ],
    sections: [
      {
        heading: "Six languages, one source of truth.",
        body: [
          "English, Arabic, French, German, Russian and Spanish, with a full right-to-left layout for Arabic. English is the reference, and any missing line falls back to it instead of leaving a gap.",
          "First-time visitors are sent to their browser's language, and the site remembers if they choose another.",
        ],
      },
      {
        heading: "Every product comes with its paperwork.",
        body: [
          "All 49 products have a page with grades, pack sizes and a 3D pack viewer. Each one also generates a print-ready A4 data sheet in the visitor's language.",
          "When the client has an official PDF, they upload it through a protected admin page and it replaces the generated one.",
        ],
        points: [
          "Filter by category, range and grade",
          "Deep links straight to a filtered catalogue",
          "Product and safety data sheets per product",
          "Enquiries written out and sent on WhatsApp",
        ],
      },
      {
        heading: "Oil that behaves like oil.",
        body: [
          "The home hero orbits a pack over 130 frames as you scroll, with WebGL oil particles around it. Further down, a liquid-gold surface is drawn live by a shader rather than played as video.",
        ],
      },
    ],
  },
  {
    slug: "speed-point",
    logo: "/logos/speed-point.png",
    repo: "",
    track: "craft",
    title: "Speed Point",
    client: "Speed Point Business Services — Al Muteena, Dubai",
    summary:
      "Business setup and documentation office, opened by a scroll-driven film and built around twelve services with a page each.",
    standfirst:
      "Company formation is paperwork, and paperwork is hard to make anyone look at. So the site opens with a stamp coming down.",
    date: "NOV 2026",
    live: "https://speedpoint.ae",
    image: "/work/speed-point.webp",
    tags: ["Corporate", "Motion"],
    language: "TypeScript",
    stack: ["Next.js 16", "React 19", "GSAP", "Tailwind v4"],
    facts: [
      { label: "Role", value: "Design, build, deploy" },
      { label: "Services", value: "12, one page each" },
      { label: "Rendering", value: "Fully static" },
      { label: "Enquiries", value: "WhatsApp" },
    ],
    sections: [
      {
        heading: "The scroll is the playhead.",
        body: [
          "A ten-second film runs under the opening: a folder gets stamped, the camera pulls back out of the office, and the building assembles around it. Scrolling moves the film while six short statements in very large type name each part of the job.",
          "There is a wide cut and a tall cut, chosen by screen orientation. With reduced motion, the film stays still and the statements read as a plain list.",
        ],
      },
      {
        heading: "Real people, real office.",
        body: [
          "The photographs of the office and the 17 staff are the client's own. In a business built on trusting someone with your documents, that matters more than a polished stock image.",
        ],
        points: [
          "Services, contact details and hours in one file",
          "A new service creates its page, card and sitemap entry",
          "Enquiry form opens WhatsApp with the message written",
          "Structured data from the same source as the pages",
        ],
      },
    ],
  },
  {
    slug: "lyon-movers",
    logo: "/logos/lyon-movers.png",
    repo: "",
    track: "craft",
    title: "Lyon Movers",
    client: "Lyon Smart Movers — Dubai",
    summary:
      "Movers and packers site with a scroll-driven before-and-after hero, a moving guide and a quote form that opens WhatsApp.",
    standfirst:
      "Most people hire a mover once every few years, in a hurry, and a little worried. The site answers the worry first and the quote second.",
    date: "NOV 2026",
    live: "https://lyonmovers.com",
    image: "/work/lyon-movers.webp",
    tags: ["Marketing site", "Local services"],
    language: "TypeScript",
    stack: ["Next.js 16", "GSAP ScrollTrigger", "Lenis", "Tailwind v4"],
    facts: [
      { label: "Role", value: "Design, build, deploy" },
      { label: "Services", value: "11" },
      { label: "From", value: "WordPress" },
      { label: "Enquiries", value: "WhatsApp or email" },
    ],
    sections: [
      {
        heading: "Useful before it asks for anything.",
        body: [
          "The moving guide carries checklists, packing tips and answers to common questions. The services page keeps an index beside the content, so finding one service among eleven takes one click.",
        ],
      },
      {
        heading: "Only claims that check out.",
        body: [
          "Business facts were checked against the company's existing site. Customer counts, ratings and placeholder testimonials that couldn't be confirmed were left out.",
          "Old WordPress addresses redirect to their new pages, so the move didn't break existing links.",
        ],
        points: [
          "Pinned process section on the home page",
          "Quote form validates before it opens WhatsApp",
          "FAQ marked up for search",
          "Custom accessible dropdowns",
        ],
      },
    ],
  },
  {
    slug: "greenway-cargo",
    logo: "/logos/greenway-cargo.png",
    repo: "",
    track: "craft",
    title: "Greenway Cargo",
    client: "Greenway Cargo — Dubai",
    summary:
      "Freight site that follows one container from a Dubai yard to Africa as you scroll, with shipment tracking and a dispatch desk.",
    standfirst:
      "Greenway moves cargo from Dubai into Africa. The home page makes that journey in a single scroll.",
    date: "NOV 2026",
    live: "https://greenwaycargo.net",
    image: "/work/greenway-cargo.webp",
    tags: ["Logistics", "Motion"],
    language: "JavaScript",
    stack: ["Vite", "GSAP", "PHP", "MySQL"],
    facts: [
      { label: "Role", value: "Design, build, deploy" },
      { label: "Tracking", value: "Public lookup" },
      { label: "Dispatch", value: "Staff admin, CSV import" },
      { label: "Map", value: "d3-geo" },
    ],
    sections: [
      {
        heading: "One container, one scroll.",
        body: [
          "A container is lowered onto a truck. The truck drives past the services, the road meets the sea and becomes a ship, and a cargo jet crosses the clouds. It is one pinned scene from start to finish.",
          "Every frame is worked out from scroll position alone, so reloading or scrolling back always shows the right moment.",
        ],
      },
      {
        heading: "Tracking that dispatch can run.",
        body: [
          "Customers look up a shipment by its number. Staff add shipments and checkpoints from a protected desk, one at a time or by importing a spreadsheet.",
        ],
        points: [
          "Rate-limited public tracking",
          "Checkpoints added by dispatch staff",
          "Route map generated from real geography",
          "Runs on ordinary PHP hosting",
        ],
      },
    ],
  },
  {
    slug: "mio-frames",
    logo: "",
    repo: "",
    track: "craft",
    title: "Mio Frames",
    client: "Freelance — wedding & event videographer",
    summary:
      "One-page portfolio where a curved film strip plays real wedding films, then straightens and pulls you inside one.",
    standfirst:
      "A videographer's portfolio should move. This one is built as a strip of film, and every frame on it is playing.",
    date: "DEC 2026",
    live: "https://mio-portfolio-indol.vercel.app",
    image: "/work/mio-frames.webp",
    tags: ["Freelance", "Portfolio"],
    language: "TypeScript",
    stack: ["Next.js 16", "GSAP ScrollTrigger", "TypeScript"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Engagement", value: "Freelance" },
      { label: "Films", value: "11" },
      { label: "Format", value: "One page" },
    ],
    sections: [
      {
        heading: "Into the frame.",
        body: [
          "The hero is a sagging strip of film threaded between two enormous words. On scroll the letters leave, colour sweeps across, the strip straightens and one frame grows until it fills the screen.",
          "From there, scrolling moves along the strip from film to film. A plain grid of all eleven sits below for anyone who just wants to pick one.",
        ],
      },
      {
        heading: "Heavy media, light page.",
        body: [
          "The strip plays short silent loops. A full film loads only when someone asks to watch it.",
        ],
        points: [
          "Only the loops on screen play",
          "Full films open in an accessible player",
          "Portrait films shown at 9:16, never cropped wide",
          "Motion can be paused from the header",
        ],
      },
    ],
  },
  {
    slug: "nimisha",
    logo: "",
    repo: "",
    track: "craft",
    title: "Nimisha",
    client: "Freelance — graphic designer, Kannur",
    summary:
      "Portfolio for a graphic designer whose portrait follows your cursor, with brand, social and print work told in 3D scroll.",
    standfirst:
      "A designer's work should be the loudest thing on the page. The one exception is the first second, when she looks at you.",
    date: "NOV 2026",
    live: "https://nimisha-portfolio-pi.vercel.app",
    image: "/work/nimisha.webp",
    tags: ["Freelance", "Portfolio"],
    language: "HTML",
    stack: ["HTML & CSS", "JavaScript", "GSAP", "Lenis"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Engagement", value: "Freelance" },
      { label: "Framework", value: "None" },
      { label: "Work shown", value: "Brand, social, print" },
    ],
    sections: [
      {
        heading: "She looks where you point.",
        body: [
          "The portrait in the hero turns to follow the cursor, or a finger on a phone. It is a set of still frames, each labelled by hand with the direction of the gaze, cross-faded as the pointer moves. No video is streamed.",
          "When the pointer leaves, she looks straight back at you.",
        ],
      },
      {
        heading: "Hand-written, no build step.",
        body: [
          "The site is plain HTML, CSS and one script, with GSAP and Lenis driving the scroll. Visitors who prefer reduced motion get native scrolling instead.",
        ],
      },
    ],
  },
  {
    slug: "harriet",
    logo: "/logos/harriet.png",
    repo: "",
    track: "craft",
    title: "HarrietBuildesign",
    client: "Freelance — construction & interiors, Kerala",
    summary:
      "Multi-page site for a Kerala construction and interior design company. My first client project.",
    standfirst:
      "The first site I built for a client: a construction company that wanted homeowners to understand how it works before they call.",
    date: "JAN 2026",
    live: "https://harrietbuildesign.com",
    image: "/work/harriet.webp",
    tags: ["Freelance", "First client"],
    language: "TypeScript",
    stack: ["React", "Vite", "Tailwind CSS", "GSAP"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Engagement", value: "Freelance" },
      { label: "Built", value: "Dec 2025 – Jan 2026" },
      { label: "Enquiries", value: "EmailJS" },
    ],
    sections: [
      {
        heading: "Explain the process, then ask for the call.",
        body: [
          "Building a house is a long commitment to a company you've just met. The site gives the process its own page, reduced to four clear steps, next to pages for services, past work and why to choose the firm.",
          "Every route leads to one action: book a consultation.",
        ],
        points: [
          "Separate pages for services, process and portfolio",
          "Consultation form delivered by email",
          "Separate hero artwork for desktop and phones",
          "React and Vite with shadcn/ui components",
        ],
      },
    ],
  },
  {
    slug: "rodos",
    logo: "/logos/rodos.png",
    repo: "rodos-kitchen",
    track: "craft",
    title: "RODOS",
    client: "Rodos Kitchen — Ras Al Khaimah, UAE",
    summary:
      "Brand site for a luxury dry-kitchen maker. A scroll-driven 3D steel island, a draggable ring of projects, and not a single framework.",
    standfirst:
      "The product is a slab of brushed stainless steel you will live with for twenty years. Photographs of it look like every other kitchen website, so the steel got built in the browser instead.",
    date: "NOV 2026",
    live: "https://rodos-kitchen.vercel.app",
    image: "/work/rodos.webp",
    tags: ["Brand site", "3D"],
    language: "HTML",
    stack: ["Three.js", "GSAP ScrollTrigger", "Lenis", "Static HTML"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Rendering", value: "Hand-written HTML, no build step" },
      { label: "3D", value: "Three.js via import map" },
      { label: "Pages", value: "Five, clean URLs" },
    ],
    sections: [
      {
        heading: "Photographs of steel all look the same.",
        body: [
          "Rodos manufactures stainless steel dry kitchens in Ras Al Khaimah and fits them in villas and apartments across the Emirates. The selling point is the material: marine-grade ply, full steel carcasses, finishes that survive Gulf humidity. Every competitor sells that with the same lit showroom photograph, and a photograph can't be turned over.",
          "So the home page builds the island instead. A Three.js scene takes a stainless kitchen island apart as you scroll — carcass, counter, drawer bank, fittings — with the brushed-steel grain generated procedurally onto a canvas rather than sampled from a photo. The material is lit by the page, which means it reacts to the viewport rather than to whatever the photographer's softbox was doing.",
        ],
      },
      {
        heading: "A ring of projects you can grab.",
        body: [
          "The projects page is a tilted ring of cards in 3D that answers to drag, to scroll and to a click. Each card is its own shader: a rounded-box mask in the fragment stage so corners stay crisp at any scale, and a vertex stage that bows the card in proportion to the ring's angular velocity.",
          "The effect is that the cards flex like thin steel sheets when you spin them hard and settle flat when you let go — the material behaving like itself, in the navigation.",
        ],
        points: [
          "Custom GLSL, no post-processing passes",
          "Drag, wheel and click all drive one velocity value",
          "Aspect-corrected textures, so no card crops wrong",
          "Labelled cursor switches between Drag and View",
        ],
      },
      {
        heading: "No framework, deliberately.",
        body: [
          "Five pages of hand-written HTML, one stylesheet, three modules. Three.js arrives through an import map from a CDN, so there is no bundler, no node_modules and no build step between the source and what ships. The client can be handed the folder.",
          "That restraint costs nothing in motion. Lenis drives smooth scroll on GSAP's ticker, ScrollTrigger pins the 3D scenes, and SplitText handles the type. What it buys is a site that will still build in three years, because there is nothing to build.",
        ],
      },
      {
        heading: "Motion that survives a reload.",
        body: [
          "Every animation is a function of scroll position rather than a timeline that fires once, so landing mid-page or scrolling back shows the same state the first pass did. A reduced-motion preference drops the pins and the 3D entirely and leaves a readable static layout.",
          "Clean URLs, robots.txt and a sitemap ship with it, and a set of launch specs covers the home, kitchens and projects pages plus site-wide checks.",
        ],
      },
    ],
  },
  {
    slug: "royal-marble",
    logo: "/logos/royal-marble.png",
    repo: "royal-marble-website",
    track: "craft",
    title: "Royal Marble",
    client: "Royal Marble Factory L.L.C — Umm Al Quwain, UAE",
    summary:
      "Marketing site for an ISO-certified stone factory. A scroll-scrubbed film, a three.js slab that flips through five stones, and one credential deliberately left offline.",
    standfirst:
      "A factory that clad the Spain Pavilion at Expo 2020 was selling itself with a page of stock photography and a PDF that quietly published its employees' names.",
    date: "NOV 2026",
    live: "https://royal-marble-hazel.vercel.app",
    image: "/work/royal-marble.webp",
    tags: ["Brand site", "3D"],
    language: "TypeScript",
    stack: ["Next.js 16", "three.js", "GSAP ScrollTrigger", "Tailwind v4"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Rendering", value: "Static export" },
      { label: "Hero", value: "240-frame scroll film" },
      { label: "Pages", value: "Seven" },
    ],
    sections: [
      {
        heading: "The best credential on the site is the one not published.",
        body: [
          "Royal Marble's pre-qualification document is the strongest sales asset the company owns: Expo 2020's Spain Pavilion, Facebook's TECOM fit-out, Firmenich, Marsa Al Arab, Sharjah Healthcare City, Al Reem's Najmat Towers. The previous site linked the whole PDF for download.",
          "It also contains the landlord's name, employee names, trade licence and lease details. Publishing a document because the good parts are good is how personal data ends up indexed. The track record is on the new site as project and main contractor only, contract values withheld on purpose, and the PDF is not linked at all.",
        ],
      },
      {
        heading: "A stone company should not be selling stone in stock photography.",
        body: [
          "The materials section is a polished slab rendered in three.js that flips through five stones as you scroll, with the stone's name sitting behind the slab and pointer tilt giving the surface something to catch. Swatches jump straight to a stone for anyone who already knows what they want.",
          "The home hero is a canvas frame sequence scrubbed by scroll — 240 frames at 1920 wide on desktop, 160 at 1080 on mobile, generated from master clips by a script rather than hand-exported. Swapping the film is three commands and no code change.",
        ],
        points: [
          "Pinned canvas film, inset card opening to full bleed",
          "Pinned horizontal facade rail on desktop, swipe on touch",
          "Liquid-ink wipe and an elastic headline on the closing CTA",
          "Photography is the client's own factory and site shoot",
        ],
      },
      {
        heading: "No image and no paragraph appears twice.",
        body: [
          "Seven pages covering the same six services will quietly repeat themselves — the same slab photo on home, services and materials, the same sentence about ISO certification in three places. It reads as a thin site even when the work behind it is not.",
          "So the rule is written into the repository: the home page owns the 3D materials studio, the service renders and the recent-work rail, and inner pages use different photography for the same topics. It is verified after a build by grepping the exported HTML for repeated image sources rather than trusted to memory.",
        ],
      },
      {
        heading: "Static, and honest about motion.",
        body: [
          "The whole site is a Next.js static export — it builds to a folder that can sit on any host, which matters for a client whose own domain still serves the previous site. Content that is really data lives in one file, so services, materials, projects and FAQs change without touching a component.",
          "As on every site in this track, motion is a function of scroll position, so reload and scroll-back states match. A reduced-motion preference gets static layouts with no pinning at all.",
        ],
      },
    ],
  },
  {
    slug: "pandur",
    logo: "/logos/pandur.svg",
    repo: "pandur-website",
    track: "craft",
    title: "Pandur",
    client: "Royal Quality Bakes LLC — Khorfakkan, UAE",
    summary:
      "Editorial brand site for a premium cookie label, telling 45 years of heritage through scroll-driven storytelling.",
    standfirst:
      "A 45-year-old bakery with international ambitions and a brand that had never been told properly online.",
    date: "SEP 2026",
    live: "https://pandur-website.vercel.app",
    image: "/work/pandur.webp",
    tags: ["Brand site", "Editorial"],
    language: "TypeScript",
    stack: ["Next.js 16", "Framer Motion", "Lenis", "Tailwind v4"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Motion", value: "Framer Motion" },
      { label: "Rendering", value: "Fully static" },
      { label: "Palette", value: "Ink, cream, deep red" },
    ],
    sections: [
      {
        heading: "Heritage is a story, not a paragraph in an About page.",
        body: [
          "Pandur is the signature cookie brand of Royal Quality Bakes in Khorfakkan. The thing worth selling is 45 years of manufacturing and a serious growth plan — neither of which survives being compressed into a company-history blurb nobody scrolls to.",
          "So the heritage became the spine of the page: scroll-driven sequences map the company's growth from the UAE outward, and the manufacturing process is shown as a pipeline rather than described.",
        ],
      },
      {
        heading: "Typography-led, with stark contrast.",
        body: [
          "The design system is editorial — ink, cream and a deep red, type doing the heavy lifting, sophisticated grid work rather than decoration. Premium in this category means restraint, not gloss.",
        ],
        points: [
          "Staggered text reveals with Framer Motion",
          "Lenis-smoothed scroll driving the heritage sequence",
          "translate3d for GPU-accelerated animation",
          "Fluid type scaling across every breakpoint",
        ],
      },
      {
        heading: "Static, accessible, and honest about motion.",
        body: [
          "The whole site prerenders statically, which keeps it fast and sidesteps hydration mismatch entirely. Every animation respects prefers-reduced-motion, so the story still reads with motion turned off.",
        ],
      },
    ],
  },
  {
    slug: "menaarc",
    logo: "/logos/menaarc.svg",
    repo: "menaarc",
    track: "craft",
    title: "MENAARC",
    client: "MENAARC Architectural Consultants — Dubai",
    summary:
      "Practice site for an architecture consultancy: scroll film hero, mapped project locations, and a grid that stays out of the way.",
    standfirst:
      "Architects are judged on their drawings. The site's only job is to present them at a size where the detail survives.",
    date: "OCT 2026",
    live: "https://menaarc.com",
    image: "/work/menaarc.webp",
    tags: ["Corporate", "Editorial"],
    language: "TypeScript",
    stack: ["Next.js 16", "GSAP ScrollTrigger", "MapLibre", "Lenis"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Motion", value: "GSAP ScrollTrigger" },
      { label: "Maps", value: "MapLibre GL" },
      { label: "Hero", value: "Scrubbed film sequence" },
    ],
    sections: [
      {
        heading: "The work is the argument.",
        body: [
          "A consultancy sells judgement, and judgement is demonstrated by showing projects properly. That meant generous margins, one typeface working hard across several sizes, and images allowed to run large — no carousel fighting the plans for attention.",
        ],
      },
      {
        heading: "Scroll film and a real map.",
        body: [
          "The hero scrubs a film sequence frame by frame as you scroll, so the page opens with movement and weight. Project locations render on a MapLibre map rather than a static image, so the practice's geographic spread is something you can read at a glance.",
        ],
        points: [
          "GSAP ScrollTrigger driving the frame sequence",
          "MapLibre GL for project locations",
          "Typographic scale tuned for long project names",
          "Structure holds whether a project has 2 images or 20",
        ],
      },
    ],
  },
  {
    slug: "rashid-ali-cafe",
    logo: "/logos/rashid-ali.png",
    repo: "rashidali-cafe",
    track: "craft",
    title: "Rashid Ali Cafeteria",
    client: "Rashid Ali Hassan Cafeteria — UAE",
    summary:
      "Light-theme rebuild of a 35-branch cafeteria chain, moving off WordPress to a static Astro build.",
    standfirst:
      "Thirty-five branches, a full menu, and a WordPress install carrying years of plugin weight.",
    date: "OCT 2026",
    live: "https://rashidali-cafe.vercel.app",
    image: "/work/rashidali.jpg",
    tags: ["Rebuild", "Multi-location"],
    language: "Astro",
    stack: ["Astro", "GSAP", "Lenis", "Static output"],
    facts: [
      { label: "Role", value: "Rebuild & design" },
      { label: "Branches", value: "35" },
      { label: "Output", value: "Fully static" },
      { label: "From", value: "WordPress" },
    ],
    sections: [
      {
        heading: "A menu and 35 branches are structured data, not pages.",
        body: [
          "The previous WordPress build treated every branch and menu item as hand-maintained content, which is how a site ends up with a branch that closed two years ago still listed.",
          "In the rebuild, menu items, branches and reviews are typed data files. Adding a branch is one entry; the location list, the map links and the search queries all follow from it.",
        ],
        points: [
          "Menu items, prices, tags and descriptions as data",
          "35 branches with addresses and Maps links from one source",
          "Existing Google reviews carried across word for word",
          "Background-removed food cutouts, served as WebP",
        ],
      },
      {
        heading: "Astro, because almost none of it needs JavaScript.",
        body: [
          "A menu site is content. Astro ships static HTML with JavaScript only where motion actually runs, so the pages are fast on the mid-range phones most customers are holding — and the whole thing deploys to any static host.",
        ],
      },
    ],
  },
  {
    slug: "safeway-switchgears",
    logo: "/logos/safeway.png",
    repo: "safeway-switchgears",
    track: "craft",
    title: "Safeway Switchgears",
    client: "Safeway Electric Switchgear Trading LLC",
    summary:
      "Five-page corporate site for an electrical switchgear trader, exported as plain static HTML with a scroll-film hero.",
    standfirst:
      "B2B buyers arrive with a part number and a deadline. Everything between them and an answer is friction.",
    date: "OCT 2026",
    live: "https://safeway-switchgears.vercel.app",
    image: "/work/safeway.jpg",
    tags: ["Corporate", "Static"],
    language: "TypeScript",
    stack: ["Next.js 16", "Tailwind v4", "GSAP", "Static export"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Pages", value: "5" },
      { label: "Output", value: "Static HTML/CSS/JS" },
      { label: "Server", value: "None needed" },
    ],
    sections: [
      {
        heading: "Flat structure for people in a hurry.",
        body: [
          "Switchgear buyers want to know whether you carry a thing and how fast they can reach you. Five pages — Home, About, Solutions, Products, Contact — with products and contact reachable from anywhere, and phone and email never more than a tap away.",
        ],
      },
      {
        heading: "Static export, because nothing here needs a server.",
        body: [
          "The content changes a few times a year, so the site builds to plain HTML, CSS and JavaScript and uploads anywhere — Hostinger, cPanel, Netlify, S3. No Node runtime, nothing to patch, nothing to go down at 2am.",
          "The home hero still plays a film frame by frame as you scroll, with a still poster standing in until the footage lands.",
        ],
        points: [
          "next build → ./out, uploadable to any host",
          "Scroll-scrubbed hero film with poster fallback",
          "Product categories structured for search",
          "Contact details marked up for rich results",
        ],
      },
    ],
  },
  {
    slug: "flyzone-freight",
    logo: "/logos/flyzone.svg",
    repo: "flyzone-freights",
    track: "craft",
    title: "Flyzone Freight",
    client: "Fly Zone Freight — Deira, Dubai",
    summary:
      "Five-page freight site with a d3-geo routes globe and a canvas hero that scrubs from a cargo hold to a container port.",
    standfirst:
      "Logistics sites all look the same because they all use the same stock container photo. This one animates the journey instead.",
    date: "OCT 2026",
    live: "https://flyzone-freights.vercel.app",
    image: "/work/flyzone.jpg",
    tags: ["Marketing site", "Motion"],
    language: "JavaScript",
    stack: ["Vite", "GSAP", "d3-geo", "Lenis"],
    facts: [
      { label: "Role", value: "Design & build" },
      { label: "Pages", value: "5" },
      { label: "Globe", value: "d3-geo + world-atlas" },
      { label: "Hero", value: "Canvas frame sequence" },
    ],
    sections: [
      {
        heading: "Show the route, don't describe it.",
        body: [
          "The home hero scrubs a frame sequence on a canvas as you scroll — out of a cargo hold, through the clouds, down to a container port. Desktop and portrait phones get separately generated sequences, so a phone held upright gets a native 9:16 shot instead of a letterboxed widescreen crop.",
          "Trade corridors render on a d3-geo globe built from world-atlas topology, so the route network is drawn from real geography rather than illustrated.",
        ],
        points: [
          "Canvas frame sequence, separate desktop and mobile sets",
          "d3-geo + topojson routes globe",
          "GSAP ScrollTrigger for every scroll animation",
          "Loader runs once per session, on the home page only",
        ],
      },
      {
        heading: "A static build with shared partials.",
        body: [
          "Five pages share a header and footer through Vite config injection rather than a framework — markers in each page are replaced at build time. The output is static files that upload anywhere.",
        ],
      },
    ],
  },
  {
    slug: "web-branding",
    logo: "/logos/web-branding.png",
    repo: "Web-Branding",
    track: "craft",
    title: "The Web Branding",
    client: "Creative agency — brand & web",
    summary:
      "Agency site covering brand identity, web development, SEO and motion — with before/after work and a full team section.",
    standfirst:
      "An agency site has a harder brief than its clients' sites: it is the proof.",
    date: "OCT 2026",
    live: "https://webbranding.ae",
    image: "/work/web-branding.webp",
    tags: ["Agency", "Brand"],
    language: "HTML",
    stack: ["Static", "Video", "Before/after"],
    facts: [
      { label: "Role", value: "Build" },
      { label: "Services", value: "Brand, web, SEO, motion" },
      { label: "Media", value: "Video + stills" },
      { label: "Sections", value: "Work, team, services" },
    ],
    sections: [
      {
        heading: "Show the delta, not just the finish.",
        body: [
          "Rebrand work is easy to under-sell with a gallery of polished finals — pretty, but it doesn't prove anything happened. The work section pairs before and after states so the improvement is the thing you look at.",
          "Case media runs as short looping video where motion is the point and as stills everywhere else, so the page stays light.",
        ],
      },
      {
        heading: "Services pages that answer the pricing question early.",
        body: [
          "Separate pages for web development and digital marketing let each service make its own argument, rather than compressing everything into one scroll that serves nobody.",
        ],
      },
    ],
  },];

/* ---------------------------------------------------------------------------
 * ARCHIVE — the "more work" table. The curated note and live URL here are
 * always rendered; language and star counts are merged in from the GitHub API
 * at build time when it is reachable.
 * ------------------------------------------------------------------------ */
export interface ArchiveEntry {
  repo: string;
  /** Display name — the repo name is often not the brand name. */
  title: string;
  note: string;
  live: string;
  language: string;
  /** Client's own mark, under /public/logos. "" renders the title alone. */
  logo?: string;
  /** Private repo — hides the Code link, which would 404 for visitors. */
  private?: boolean;
}

export const archiveRepos: ArchiveEntry[] = [
  {
    repo: "fly-wheel",
    title: "Fly Wheel Tyre Fixing",
    note: "Mobile tyre service site for a Dubai workshop.",
    live: "https://fly-wheel-two.vercel.app",
    language: "HTML",
    private: true,
  },
  {
    repo: "Haya-Digital",
    title: "Haya Digital",
    note: "Studio site for The Web Branding's sister brand, built with React and Three.js.",
    live: "https://hayadigital.ae",
    language: "JavaScript",
    private: true,
  },
  {
    repo: "todaysfit-gym",
    title: "Today's Fit Gym",
    note: "Five-page commercial site for a Bur Dubai gym.",
    live: "https://todaysfitgym.com",
    language: "HTML",
    logo: "/logos/todaysfit.png",
  },
  {
    repo: "sam-fitness",
    title: "Sam Fitness",
    note: "Dubai gym site with a scroll-scrubbed hero frame sequence.",
    live: "https://sam-fitness-delta.vercel.app",
    language: "JavaScript",
    logo: "/logos/sam-fitness.png",
  },
  {
    repo: "Micemedia",
    title: "Mice Media",
    note: "Event-management platform — bookings, showcases, services.",
    live: "https://micemediaevents.com",
    language: "TypeScript",
    logo: "/logos/micemedia.png",
  },
  {
    repo: "e-commerce-template",
    title: "Agency Storefront",
    note: "Storefront template the commerce engine grew out of.",
    live: "https://agency-ecommerce.vercel.app",
    language: "TypeScript",
  },
  {
    repo: "Shaista-Real-estate-portfolio-",
    title: "Shaista Fathima",
    note: "Personal portfolio for a real-estate consultant.",
    live: "https://shaista-portfolio-gold.vercel.app",
    language: "JavaScript",
    logo: "/logos/shaista.svg",
  },
  {
    repo: "hashir-nisam-portfolio",
    title: "Hashir Nisam",
    note: "Personal site for a Dubai marketing consultant.",
    live: "",
    language: "TypeScript",
    logo: "/logos/hashir-nisam.svg",
  },
  {
    repo: "gala-it-care",
    title: "Gala IT Care",
    note: "Marketing site for an IT services company.",
    live: "https://gala-it-care.vercel.app",
    language: "HTML",
    logo: "/logos/gala.svg",
  },
  {
    repo: "Bandhan",
    title: "Bandhan Contracting",
    note: "Contracting brand site, built end to end and deployed.",
    live: "https://bandhan-psi.vercel.app",
    language: "HTML",
    logo: "/logos/bandhan.png",
  },
  {
    repo: "Mujeeb-Perfumes",
    title: "Mujeeb Perfumes",
    note: "Brand site for a perfume retailer.",
    live: "",
    language: "TypeScript",
  },
  {
    repo: "openwear",
    title: "OpenWear",
    note: "Wearable telemetry hub unifying Apple Health, Google Fit, Strava, Garmin and BLE.",
    live: "",
    language: "JavaScript",
  },
  {
    repo: "core-habit-lab",
    title: "Core Habit Lab",
    note: "Habit-tracking experiment.",
    live: "",
    language: "TypeScript",
  },
  {
    repo: "WB-Clients-List",
    title: "WB Clients List",
    note: "Internal client-tracking tool in Python.",
    live: "https://wb-clients-list.vercel.app",
    language: "Python",
  },
];

export const systemsProjects = projects.filter((p) => p.track === "systems");
export const craftProjects = projects.filter((p) => p.track === "craft");
export const buildClients = clients.filter((c) => c.work === "build");
export const brandClients = clients.filter((c) => c.work === "brand");

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Case studies in page order, so a study can link to the next one. */
export const orderedProjects = [...systemsProjects, ...craftProjects];
