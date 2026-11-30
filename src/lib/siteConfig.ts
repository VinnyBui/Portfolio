export const site = {
  name: "Vinh Bui",
  resume: "/RESUME.pdf",
  email: "",
  github: "",
  linkedin: "",
};

export const contactLinks = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Email", href: site.email ? `mailto:${site.email}` : "" },
  { label: "Resume", href: site.resume },
].filter((link) => link.href);
