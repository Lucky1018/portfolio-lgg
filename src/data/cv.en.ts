// ============================================================
//  English version of the portfolio content.
//  Facts (e-mail, dates, slugs, illustrations, links) come from the French
//  file src/data/cv.ts; this file only translates the text.
//  Rule: real information only, same as the French version.
// ============================================================

import * as fr from "./cv";
import type { ExperienceItem, PageSection, Project } from "./cv";

export const site = { ...fr.site, locale: "en_US" };

export const profile: typeof fr.profile = {
  ...fr.profile,
  title: "Software Solution Architect",
  titleAlt: "",
  titleAltLang: "",
  headline: "I design robust, scalable systems built around business needs.",
  intro:
    "Over five years of experience in software development, application architecture, business solution design and IT project management. I start from the business need, design the right architecture, lead its delivery and support it into production.",
  seoDescription:
    "Software solution architect based in Abidjan. Over five years in application architecture, Java / Spring Boot, fintech platforms and IT project management.",
  cvUrl: "/cv-en.pdf",
  languages: ["French, native", "English, academic proficiency"],
};

export const manifesto: typeof fr.manifesto = {
  title: ["Business at the core.", "Technology around it."],
  principles: [
    {
      title: "Understand before designing",
      text: "Good architecture starts with understanding the business: its rules, its people, its constraints.",
    },
    {
      title: "Beyond the code",
      text: "The quality of a solution also lies in its design, its documentation and the way it is delivered.",
    },
    {
      title: "Modular to evolve",
      text: "Modules with clear boundaries: one building block can change without weakening the others.",
    },
    {
      title: "Secure and maintainable from day one",
      text: "Security and maintainability are decided at design time, not after going live.",
    },
    {
      title: "Useful above all",
      text: "A solution must meet a real need and create value for the people who use it.",
    },
  ],
};

export const keyFacts: typeof fr.keyFacts = [
  { value: "5+", label: "years of experience" },
  { value: "9", label: "projects delivered" },
  { value: "3", label: "companies" },
  { value: "Master's", label: "computer engineering and networks" },
];

export const profileBlocks: typeof fr.profileBlocks = [
  {
    title: "From development to architecture",
    text: "I started in web and mobile development, then moved on to solution design and project management. Today I am a solution architect and project manager.",
  },
  {
    title: "Fintech and banking",
    text: "I design platforms for finance: government securities, online banking, credit scoring for loan decisions, customer notifications.",
  },
  {
    title: "Cross-functional teams",
    text: "I support companies' digital transformation by designing tailor-made solutions and leading cross-functional teams.",
  },
  {
    title: "Quality, documentation, clients",
    text: "I pay particular attention to code quality, technical documentation and client satisfaction.",
  },
];

export const approach: typeof fr.approach = [
  { title: "Understand the need", text: "Business analysis and UML modelling of the systems." },
  { title: "Design the architecture", text: "Architecture choices, interfaces designed in Figma, specifications." },
  { title: "Lead the delivery", text: "Team coordination with Scrum, Java / Spring Boot development." },
  { title: "Ship and document", text: "Go-live, API documentation and screen catalogues." },
];

const expertiseText: Record<string, { title: string; summary: string; items: string[] }> = {
  architecture: {
    title: "Software architecture",
    summary: "Isolate the business logic, draw clear boundaries between building blocks.",
    items: ["Hexagonal architecture", "Microservices", "MVC", "UML", "MERISE"],
  },
  backend: {
    title: "Backend Engineering",
    summary: "The application core and its APIs.",
    items: ["Java", "Spring Boot", "Spring Security", "REST APIs"],
  },
  security: {
    title: "Identity & Security",
    summary: "Authenticate, authorize, protect.",
    items: ["OAuth2", "Keycloak", "JWT", "OWASP"],
  },
  infra: {
    title: "Infrastructure & Data",
    summary: "Persist, integrate, deliver continuously.",
    items: ["Docker", "Git", "CI/CD (GitHub Actions)", "MySQL", "PostgreSQL", "Oracle"],
  },
  frontend: {
    title: "Frontend Engineering",
    summary: "The interfaces that bring the business to its users.",
    items: ["JavaScript", "HTML5 / CSS3", "JSF / PrimeFaces", "JoinFaces", "Figma"],
  },
  delivery: {
    title: "Software Delivery",
    summary: "Taking a project all the way to production.",
    items: ["Project management", "Scrum", "Technical documentation", "Team coordination"],
  },
};

export const expertise: typeof fr.expertise = fr.expertise.map((d) => ({ ...d, ...expertiseText[d.id] }));

const experienceText: Record<string, Pick<ExperienceItem, "role" | "period" | "summary" | "tasks">> = {
  "IT CENTREX": {
    role: "Solution Architect - Project Manager",
    period: "August 2022 - present",
    summary: "Designing and leading fintech platforms and business applications, from analysis to production.",
    tasks: [
      "Design and development of fintech platforms in the GIM-UEMOA ecosystem (GIMpay)",
      "Hexagonal architecture (Ports & Adapters) with Java and Spring Boot",
      "Design and delivery of BDT Finance and of the SMS Banking module of BDT Online",
      "Delivery of Enotify, SynotaV3 and Gproj",
      "Leading and coordinating IT projects",
      "UML analysis of systems and interface design in Figma",
      "Functional and technical specifications, API documentation and screen catalogues",
    ],
  },
  "LB Expertise": {
    role: "Web Developer",
    period: "August 2020 - November 2020",
    summary: "Building websites and communication materials.",
    tasks: [
      "Built the Hertys Energies website",
      "Created visual materials for client and internal communication",
      "Trained clients on the Office suite",
    ],
  },
  "Quazzars SA": {
    role: "Web and Mobile Developer",
    period: "January 2019 - September 2019",
    summary: "Developing web and mobile applications.",
    tasks: [
      "Developed web and mobile applications",
      "Built QsERP and the conseilheveapalmier.ci website",
      "Administered the Moodle e-learning platform and trained its users",
    ],
  },
};

export const experiences: ExperienceItem[] = fr.experiences.map((x) => ({ ...x, ...experienceText[x.company] }));

type ProjectText = Pick<Project, "tagline" | "sector" | "period" | "summary" | "role"> &
  Partial<Pick<Project, "context" | "problem" | "objectives" | "solution" | "architecture" | "technologies" | "responsibilities" | "results">>;

const projectText: Record<string, ProjectText> = {
  gimpay: {
    tagline: "An ecosystem of fintech platforms",
    sector: "Fintech, card payments",
    period: "Since 2022",
    summary:
      "Fintech platforms of the GIM-UEMOA ecosystem, built with a hexagonal architecture on Spring Boot: an isolated business core, interchangeable integrations.",
    role: "Design and development",
    context: "Fintech platforms of the GIM-UEMOA ecosystem (GIMpay).",
    architecture:
      "Hexagonal architecture (Ports & Adapters): business rules stay independent of databases, security and interfaces, which are plugged in through adapters.",
    technologies: ["Java", "Spring Boot", "Hexagonal architecture"],
  },
  "bdt-finance": {
    tagline: "Management and sale of Treasury bills and bonds",
    sector: "Finance, government securities",
    period: "Since 2022",
    summary: "An application to manage and sell government Treasury bills and bonds.",
    role: "Design and delivery",
    context: "Management and sale of government Treasury bills and bonds.",
  },
  "sms-banking": {
    tagline: "A module of the BDT Online platform",
    sector: "Online banking",
    period: "Since 2022",
    summary: "The SMS Banking module of the BDT Online platform.",
    role: "Design and delivery of the module",
    context: "SMS Banking module built into the BDT Online platform.",
  },
  synotav3: {
    tagline: "Credit scoring for bank loan decisions",
    sector: "Banking, credit",
    period: "Since 2022",
    summary: "A scoring application used to decide on bank loans.",
    role: "Delivery",
  },
  enotify: {
    tagline: "Managing and sending SMS and e-mail",
    sector: "Communication",
    period: "Since 2022",
    summary: "A platform to manage and send SMS and e-mail.",
    role: "Delivery",
  },
  gproj: {
    tagline: "Project management application",
    sector: "Project management",
    period: "Since 2022",
    summary: "A project management application.",
    role: "Delivery",
  },
  qserp: {
    tagline: "Mobile point-of-sale management",
    sector: "Retail",
    period: "2019",
    summary: "A mobile application to manage points of sale.",
    role: "Delivery",
  },
  "hertys-energies": {
    tagline: "Company website",
    sector: "Energy",
    period: "2020",
    summary: "The website of the company Hertys Energies.",
    role: "Website delivery",
  },
  "conseil-hevea-palmier": {
    tagline: "Institutional website",
    sector: "Agriculture",
    period: "2019",
    summary: "The website of the Conseil Hévéa Palmier.",
    role: "Website delivery",
  },
};

export const projects: Project[] = fr.projects.map((p) => ({ ...p, ...projectText[p.slug] }));

const educationText: Record<string, { title: string; level: string }> = {
  "2022": { title: "Master's degree (M2) in Computer Engineering and Networks", level: "Master's" },
  "2018": { title: "Professional Bachelor's degree in Networks and Software Engineering", level: "Bachelor's" },
  "2016": { title: "BTS (two-year technical degree) in Computer Science, Application Development", level: "2-year degree" },
  "2014": { title: "Scientific Baccalaureate", level: "High school" },
};

export const education: typeof fr.education = fr.education.map((e) => ({ ...e, ...educationText[e.year] }));

export const volunteering: typeof fr.volunteering = [
  { role: "Head of the press and communication committee", org: fr.volunteering[0].org, period: "2016 - present" },
  { role: "Head of Catholic Student Youth (JEC)", org: fr.volunteering[1].org, period: "2015 - 2017" },
  { role: "Secretary General, JEC", org: fr.volunteering[2].org, period: "2013 - 2015" },
];

export const interests = ["Reading", "Music", "Film"];

export const sections: PageSection[] = [
  { key: "manifesto", id: "manifesto", label: "Manifesto", nav: false },
  { key: "profile", id: "profile", label: "Profile", nav: true },
  { key: "expertise", id: "expertise", label: "Expertise", nav: true },
  { key: "experience", id: "experience", label: "Experience", nav: true },
  { key: "projects", id: "projects", label: "Projects", nav: true },
  { key: "education", id: "education", label: "Education", nav: false },
  { key: "contact", id: "contact", label: "Contact", nav: true },
];
