export const site = {
  name: "Vinh Bui",
  resume: "/RESUME.pdf",
  github: "https://github.com/VinnyBui?tab=repositories",
  linkedin: "https://www.linkedin.com/in/vinhbui5",
};

export const elsewhereLinks = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Resume", href: site.resume },
].filter((link) => link.href);
