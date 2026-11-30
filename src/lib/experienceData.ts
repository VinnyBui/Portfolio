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
    year: "2025",
    experiences: [
      {
        company: "Coding Minds",
        role: "Coding Instructor",
        period: "April 2025 - August 2026",
        description: "",
        responsibilities: [
          "Deliver one-on-one coding instruction to K through 12 students, tailoring lessons to individual learning styles and skill levels.",
          "Teach programming fundamentals and problem-solving using Python and Scratch to build a strong foundation in computer science.",
          "Introduce students to mobile app development with Flutter, incorporating OpenAI APIs to build AI-enhanced applications",
        ],
      },
    ],
  },
  {
    year: "2024",
    experiences: [
      {
        company: "ProNetworks",
        role: "Software Engineer",
        period: "January 2024 - March 2025",
        description: "",
        responsibilities: [
          "Designed and maintained a web-based inventory management system, implementing data validation and automated checks to ensure accuracy in tracking hardware",
          "Implemented real-time synchronization between the client and Firebase backend by integrating Firestore and Authentication APIs, ensuring accurate inventory tracking and secure user access.",
          "Collaborated with staff to gather feedback on system usability and iteratively improved features, resulting in a more intuitive and efficient inventory workflow",
          "Conducted software testing on the inventory system, identifying and debugging issues to improve system reliability and user experience.",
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
