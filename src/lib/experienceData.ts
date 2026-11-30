export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  responsibilities: string[];
}

export interface ExperienceYear {
  year: string;
  experiences: Experience[];
}

export const experienceData: ExperienceYear[] = [
  {
    year: "2026",
    experiences: [
      {
        company: "ProNetworks",
        role: "Software Engineer (Freelance)",
        period: "June 2026 - Present",
        description: "",
        responsibilities: [
          "Designed and built a full-stack inventory platform (Next.js, TypeScript, Supabase/PostgreSQL, Vercel) tracking 20,000+ serialized hardware units by product, shelf location, and condition.",
          "Structured a new database schema for products, serialized units, shipments, and returns, replacing the previous Firebase document model.",
          "Secured the app with Supabase Auth, row-level security, and user roles.",
          "Automated daily database backups to AWS S3 through GitHub Actions.",
          "Added a customer-facing website with a searchable catalog so customers can check availability.",
        ],
      },
    ],
  },
  {
    year: "2025",
    experiences: [
      {
        company: "Coding Minds",
        role: "Coding Instructor",
        period: "April 2025 - August 2026",
        description: "",
        responsibilities: [
          "Delivered one-on-one coding instruction to K–12 students, tailoring lessons to individual learning styles and skill levels.",
          "Taught programming fundamentals and problem-solving skills through hands-on projects in Python and Scratch.",
          "Introduced students to mobile app development with Flutter, incorporating OpenAI APIs to build AI-enhanced applications.",
        ],
      },
    ],
  },
  {
    year: "2024",
    experiences: [
      {
        company: "ProNetworks",
        role: "Software Engineer (Contract)",
        period: "January 2024 - March 2025",
        description: "",
        responsibilities: [
          "Developed and maintained a web-based inventory management system with data validation and automated checks to ensure accuracy in tracking hardware.",
          "Integrated Firestore and Firebase Authentication APIs to synchronize the client and backend in real time, ensuring accurate inventory tracking and secure user access.",
          "Collaborated with staff to gather feedback on system usability and iteratively improved features, resulting in a more intuitive and efficient inventory workflow.",
        ],
      },
    ],
  },
  {
    year: "2022",
    experiences: [
      {
        company: "The Code School",
        role: "Tutor",
        period: "February 2022 - January 2023",
        description: "",
        responsibilities: [
          "Designed and delivered weekly coding lessons, enhancing students' ability to problem-solve like programmers through hands-on exercises.",
          "Provided one-on-one coaching, leading to an improvement in Python proficiency among students",
          "Taught and guided students in programming languages including Scratch, Python, HTML/CSS, and JavaScript, managing a class of up to 6 students",
        ],
      },
    ],
  },
];
