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
    overviewDescription: "A full-stack inventory platform for ProNetworks that tracks more than 20,000 serialized hardware units by product, shelf location, and condition. Staff manage products, units, shipments, and returns behind role-based access, while a customer-facing website offers a searchable catalog so customers can check availability. It replaces the company's earlier Firebase system with a relational PostgreSQL schema on Supabase.",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    keyFeatures: [
      "Serialized Unit Tracking: Every unit tracked by product, shelf location, and condition",
      "Shipments & Returns: Records for units moving in and out of stock",
      "Role-Based Access: Supabase Auth with row-level security and user roles",
      "Customer Catalog: Public, searchable catalog so customers can check availability",
      "Automated Backups: Daily database backups to AWS S3 through GitHub Actions"
    ],
    techStack: {
      frontend: ["Next.js", "TypeScript", "TailwindCSS"],
      backend: ["Supabase (PostgreSQL, Auth, Row-Level Security)"],
      deployment: ["Vercel", "GitHub Actions", "AWS S3 (backups)"]
    },
    role: {
      title: "Sole developer",
      description: "Sole developer responsible for designing and building the platform end to end:",
      responsibilities: [
        "Designed and built the full-stack platform with Next.js, TypeScript, Supabase/PostgreSQL, and Vercel",
        "Structured a new database schema for products, serialized units, shipments, and returns, replacing the previous Firebase document model",
        "Secured the app with Supabase Auth, row-level security, and user roles",
        "Automated daily database backups to AWS S3 through GitHub Actions",
        "Added a customer-facing website with a searchable catalog so customers can check availability"
      ]
    },
    challenges: [
      "Moving from Firestore's document model to a relational PostgreSQL schema meant rethinking how products, units, shipments, and returns relate to each other",
    ],
    futureImprovements: [
      "Automatically cross-reference unit serial numbers against Cisco's coverage tools to confirm each device's warranty or support contract is still active",
      "Add barcode scanning support via device camera"
    ]
  },
  { 
    id: "2", 
    name: "SilkLash Nbrow",
    category: "Freelance - Client website",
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
    overviewDescription: "SilkLash Nbrow is an elegant business website built for a local lash technician to establish an online presence and attract clientele. The site highlights services, pricing, and contact information, with a strong focus on mobile usability and SEO optimization to drive local discovery. Designed with simplicity and professionalism in mind, it enables potential clients to quickly learn about offerings and book appointments.",
    overviewLink: "https://www.silklashnbrow.com/",
    technologies: ["Next.js", "TypeScript", "Vercel"],
    keyFeatures: [
      "Mobile-First Design: Optimized for all devices",
      "Service Showcase: Clear presentation of beauty services",
      "Contact Integration: Easy appointment booking system",
      "Fast Performance: Quick loading and smooth navigation"
    ],
    techStack: {
      frontend: ["Next.js", "TypeScript", "TailwindCSS", "Motion"],
      backend: ["N/A"],
      deployment: ["Vercel"]
    },
    role: {
      title: "Sole developer",
      description: "Sole developer responsible for designing and delivering a complete client-facing business website from concept to launch:",
      responsibilities: [
        "Translated the client's brand and business needs into a clean, professional visual design with no prior design assets provided",
        "Built the full site with Next.js and TailwindCSS, implementing responsive layouts optimized for mobile-first browsing",
        "Integrated contact and appointment inquiry functionality to enable potential clients to reach out directly through the site",
        "Deployed and handed off the site on Vercel, ensuring a stable production environment the client could rely on"
      ]
    },
    challenges: [
      "Working directly with a client and translating informal, non-technical feedback into concrete design and functionality decisions",
      "Designing a visually appealing site without a provided design system or brand guidelines, balancing the client's preferences with sound UI principles",
      "Implement a book system that is easy for clients to use while also being simple for the client to manage and maintain"
    ],
    futureImprovements: [
    ]
  },
];
