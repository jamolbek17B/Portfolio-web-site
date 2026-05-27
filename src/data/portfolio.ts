export const siteConfig = {
  name: "Jamolbek",
  fullName: "Baltabayev Jamolbek Shavkat O'g'li",
  title: "Student & Web Developer",
  email: "baltabayevjamolbek@gmail.com",
  profileImage:"./public/portfolio.jpg.",
  location: "Bog'ot district, Uzbekistan",
  school: "Bog'ot tuman ixtisoslashtirilgan maktabi",
  grade: "11th grade",
  project: "Al-Xorazmiy vorislari",
  greeting: "Welcome to my portfolio",
  social: {
    telegram: "https://t.me/jamol_oo",
    telegramChannel: "https://t.me/+CPeCbDwEJ6NIZjNi",
    instagram: "https://www.instagram.com/jama_.ake/",
    github: "https://github.com/jamolbek17B",
    linkedin: "https://www.linkedin.com/in/jamolbek-baltabayev-558586390/",
    facebook:
      "https://www.facebook.com/profile.php?id=61586087411188",
  },
};

function toTelegramPath(value: string) {
  return value
    .trim()
    .replace(/^https?:\/\/t\.me\//i, "")
    .replace(/^@/, "");
}

export const telegramChannelPath = toTelegramPath(siteConfig.social.telegramChannel);

/** Pre-built strings avoid JSX whitespace hydration mismatches */
export const aboutCopy = {
  intro: `${siteConfig.fullName} is an ${siteConfig.grade} student at ${siteConfig.school}. He is currently studying in the "${siteConfig.project}" education program.`,
  body: "I build modern web applications with React and Next.js, prepare for international admissions with strong SAT and IELTS progress, and continuously improve through real projects and open learning.",
};

export const heroSubtitle = {
  before: `${siteConfig.title} — building modern web apps, preparing for university, and growing through the `,
  highlight: siteConfig.project,
  after: " program.",
};

export const contactCopy = {
  formNote:
    "Send me an email directly from this form. I usually reply within 24 hours.",
};

export const socialLinks = [
  {
    id: "telegram",
    label: "Telegram",
    href: siteConfig.social.telegram,
    handle: "@jamol_oo",
  },
  {
    id: "telegram-channel",
    label: "Telegram Channel",
    href: `https://t.me/${telegramChannelPath}`,
    handle: "Join channel",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
    handle: "Jamolbek Baltabayev",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: siteConfig.social.instagram,
    handle: "@jama_.ake",
  },
  {
    id: "github",
    label: "GitHub",
    href: siteConfig.social.github,
    handle: "jamolbek17B",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: siteConfig.social.facebook,
    handle: "Jamolbek Baltabayev",
  },
] as const;

export const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "Node.js",
  "SQL",
  "Git",
  "Figma",
  "Canva",
  "Photoshop",
  "Next.js"
];

export const aboutStats = [
  { value: "1280", label: "SAT score" },
  { value: "5.5", label: "IELTS band" },
  { value: "B2", label: "CEFR level" },
  { value: "C+", label: "Math certificate" },
  { value: "C", label: "History certificate" },
];

export const projects = [
  {
    id: "dsat",
    title: "DSAT Platform",
    description:
      "SAT prep platform with practice tests, progress tracking, and study tools built for students preparing for university admissions.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    gradient: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    glow: "shadow-glow-violet",
    link: "#",
    github: siteConfig.social.github,
  },
  {
    id: "vocablearn",
    title: "VocabLearn",
    description:
      "Vocabulary learning app with spaced repetition, streaks, and interactive exercises for IELTS and English learners.",
    tags: ["React", "JavaScript", "CSS"],
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    glow: "shadow-glow-cyan",
    link: "#",
    github: siteConfig.social.github,
  },
  {
    id: "resume",
    title: "AI Resume Builder",
    description:
      "Smart resume builder that helps students format achievements, test scores, and projects into polished applications.",
    tags: ["Next.js", "TypeScript", "AI"],
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    glow: "shadow-glow-emerald",
    link: "#",
    github: siteConfig.social.github,
  },
];

export const achievements = [
  {
    year: "2026",
    title: "Al-Xorazmiy University — Early Admission",
    org: "State Grant · 120,000,000 UZS",
    description:
      "Granted early admission with a full state grant. SAT 1280, CEFR B2.",
  },
  {
    year: "2025",
    title: "SAT Score — 1280",
    org: "College Board",
    description:
      "Strong performance supporting university applications and academic goals.",
  },
  {
    year: "2024",
    title: "CEFR B2",
    org: "Agency for assessment of knowledge and competence",
    description: "Agency for assessment of knowledge and competence — confident English for study and communication.",
  },
  {
    year: "2024",
    title: "Mathematics Certificate — C+",
    org: "National Certification",
    description:
      "Officially certified C+ level in Mathematics.",
  },
  {
    year: "2024",
    title: "History Certificate — C",
    org: "National Certification",
    description:
      "Officially certified C level in History.",
  },
  {
    year: "2023",
    title: "Al-Xorazmiy Vorislari",
    org: "National Project",
    description:
      "Selected participant in the prestigious Al-Khwarizmi heirs educational program.",
  },
];
