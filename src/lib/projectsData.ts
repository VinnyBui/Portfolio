export interface Project {
  id: string;
  name: string;
  category: string;
  media: string;
  images: string[];
  demoDescription: string;
  overviewDescription: string;
  overviewLink?: string;
  technologies?: string[];
  keyFeatures: string[];
  techStack: {
    frontend: string[];
    backend: string[];
    deployment: string[];
  };
  role: {
    title: string;
    description: string;
    responsibilities: string[];
  };
  challenges: string[];
  futureImprovements: string[];
  githubLink?: string;
}

export const projects: Project[] = [
  { 
    id: "1", 
    name: "Inventory Management Platform",
    category: "Freelance · ProNetworks",
    media: "",
    images: [
      "/projects/pronetworks/01.jpg",
      "/projects/pronetworks/02.jpg",
      "/projects/pronetworks/03.jpg",
      "/projects/pronetworks/04.jpg",
      "/projects/pronetworks/05.jpg"
    ],
    demoDescription: "A full-stack inventory platform tracking 20,000+ serialized hardware units, with role-based staff tools and a public catalog where customers can check availability.",
    overviewDescription: "ProNetworks buys and resells Cisco networking hardware, and every unit has its own serial number, shelf, and condition. In 2024 I built their first inventory system on Firebase. As stock grew past 20,000 units, the document model made it hard to answer simple questions like which units of a product are on which shelf, or what came back in a return. I rebuilt the platform from scratch on Supabase with a relational PostgreSQL schema, role-based staff tools, and a public catalog so customers can check availability themselves.",
    overviewLink: "https://www.we-buy-cisco.com/",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    keyFeatures: [
      "Serialized Unit Tracking: Every unit tracked by product, shelf location, and condition",
      "Shipments & Returns: Records for units moving in and out of stock",
      "Role-Based Access: Supabase Auth with row-level security and user roles",
      "Customer Catalog: Public, searchable catalog so customers can check availability",
      "Automated Backups: Daily database backups to AWS S3 through GitHub Actions"
    ],
    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
      backend: ["Supabase (PostgreSQL, Auth, Row-Level Security)"],
      deployment: ["Vercel", "GitHub Actions", "AWS S3 (backups)"]
    },
    role: {
      title: "Sole developer",
      description: "Sole developer responsible for designing and building the platform end to end:",
      responsibilities: [
        "A relational data model where each serialized unit belongs to a product and carries its own shelf location and condition, so staff can find any unit in seconds",
        "Shipment and return records that move units in and out of stock, keeping counts accurate without manual tallies",
        "Staff tools behind Supabase Auth, with row-level security enforcing what each role can see and change at the database level, not just in the UI",
        "A public, searchable catalog that reads from the same database, so customers see live availability without contacting sales",
        "Daily database backups to AWS S3, run on a schedule by GitHub Actions"
      ]
    },
    challenges: [
      "Moving from Firestore's document model to a relational PostgreSQL schema meant rethinking how products, units, shipments, and returns relate to each other",
      "Writing row-level security policies so each staff role only reaches the data it needs, while the public catalog can read availability without exposing internal records",
      "This was my first time using AWS: setting up an S3 bucket, creating an IAM user limited to uploading to that one bucket, storing its key as a GitHub Actions secret, and wiring it into a scheduled backup workflow",
    ],
    futureImprovements: [
      "Automatically cross-reference unit serial numbers against Cisco's coverage tools to confirm each device's warranty or support contract is still active",
      "Add barcode scanning support via device camera"
    ]
  },
  { 
    id: "2", 
    name: "SilkLash Nbrow",
    category: "Freelance · Client website",
    media: "",
    images: [
      "/projects/silklash/01.jpg",
      "/projects/silklash/02.jpg",
      "/projects/silklash/03.jpg",
      "/projects/silklash/04.jpg",
      "/projects/silklash/05.jpg",
      "/projects/silklash/06.jpg"
    ],
    demoDescription: "A modern, mobile-responsive website designed to help a local lash technician showcase services, attract new clients, and grow her beauty business.",
    overviewDescription: "SilkLash Nbrow is a business website for a local lash technician who had no online presence. It presents her services, pricing, and contact details, and is built mobile-first. Search-friendly pages help people nearby discover the studio, and a booking page lets them schedule an appointment.",
    overviewLink: "https://www.silklashnbrow.com/",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    keyFeatures: [
      "Mobile-First Design: Optimized for all devices",
      "Service Showcase: Clear presentation of beauty services",
      "Online Booking: Clients schedule appointments directly on the site",
      "Fast Performance: Quick loading and smooth navigation"
    ],
    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      backend: ["N/A"],
      deployment: ["Vercel"]
    },
    role: {
      title: "Sole developer",
      description: "Sole developer responsible for designing and delivering a complete client-facing business website from concept to launch:",
      responsibilities: [
        "Translated the client's brand and business needs into a clean, professional visual design with no prior design assets provided",
        "Built the full site with Next.js and Tailwind CSS, implementing responsive layouts optimized for mobile-first browsing",
        "Integrated an online booking flow so clients can schedule appointments directly through the site, with no back-and-forth messaging",
        "Deployed and handed off the site on Vercel, ensuring a stable production environment the client could rely on"
      ]
    },
    challenges: [
      "Working directly with a client and translating informal, non-technical feedback into concrete design and functionality decisions",
      "Designing a visually appealing site without a provided design system or brand guidelines, balancing the client's preferences with sound UI principles",
      "Implementing a booking system that is easy for customers to use and simple for the owner to manage"
    ],
    futureImprovements: [
    ]
  },
];
