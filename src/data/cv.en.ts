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
  { value: "13", label: "projects delivered" },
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
      "Design and development of Unic Digital Proxy, PowerProject and the ApiExecutor and DataSync integration tools",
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
  Partial<Pick<Project, "context" | "problem" | "objectives" | "solution" | "features" | "architecture" | "technologies" | "responsibilities" | "results">>;

const projectText: Record<string, ProjectText> = {
  gimpay: {
    tagline: "An ecosystem of fintech platforms",
    sector: "Fintech, card payments",
    period: "Since 2022",
    summary:
      "A fintech programme of the GIM-UEMOA ecosystem: 35 platforms built with a hexagonal architecture on Spring Boot, an isolated business core and interchangeable integrations.",
    role: "Design and development",
    context:
      "GIMpay is a regional ecosystem of financial and digital services, designed and operated by GIM-UEMOA. It serves banks, microfinance institutions, fintechs, public Treasuries, merchants and other contributors. The programme has 35 platforms, built by a cross-functional team at IT CENTREX.",
    problem:
      "A digital payment offering relies on many building blocks (user identity and KYC, wallets, subscriptions, operations, terminals, notifications, archiving) that must talk to the systems of the contributing banks, with strict security and traceability requirements.",
    objectives: [
      "Accelerate digitalisation: give contributors ready-to-use digital channels, including mobile and web SuperApps, and ease their access to digital financial services",
      "Grow transaction volumes: encourage new uses, widen acceptance networks and increase the transactions processed by the ecosystem",
      "Create and share value: sell trusted digital services, distribute third-party services and share the revenue from billing them",
    ],
    solution:
      "A modular, open and interoperable architecture: each contributor uses shared technology capabilities, distributes its own services and builds on those offered by third parties. In practice, a split into independent platforms, each owning one domain and exposing documented REST APIs and an administration interface. Identity and access rights are centralised in a security portal backed by Keycloak.",
    architecture:
      "Each platform follows the hexagonal architecture (Ports & Adapters) in two Maven modules: a pure Java domain (models, services, ports) and adapters (REST APIs, JPA persistence, JSF / PrimeFaces interface). APIs are protected by JWT tokens issued by Keycloak (OAuth2 / OpenID Connect).",
    responsibilities: [
      "Design and development of several platforms: user identity verification (KYC), identity documents by country, file archiving and transfer, SMS, e-mail and WhatsApp notifications, terminal management",
      "Contributions to the operations, subscriptions and payment wallet platforms, and to the contributor registry",
      "REST APIs documented with OpenAPI and JSF / PrimeFaces administration interfaces: dashboards, dynamic menus, guided tours",
      "Integration of the security portal (Keycloak) into the platforms and user profile management",
      "Traceability: action logging and log tagging",
      "Integration of an SMS provider, JasperReports reports and API integration tests",
    ],
    results: [
      "A shared foundation reused from one platform to the next: hexagonal architecture, Keycloak security, administration interface",
    ],
    technologies: [
      "Java 17",
      "Spring Boot 3",
      "Hexagonal architecture",
      "Spring Security",
      "OAuth2 / OIDC",
      "Keycloak",
      "JWT",
      "Spring Data JPA",
      "MariaDB",
      "JSF / PrimeFaces",
      "OpenAPI",
      "JasperReports",
      "JUnit 5",
    ],
  },
  "bdt-finance": {
    tagline: "Management and sale of Treasury bills and bonds",
    sector: "Finance, government securities",
    period: "2025",
    summary: "An application to manage and sell government Treasury bills and bonds.",
    role: "Design and delivery",
    context:
      "Management and sale of government Treasury bills and bonds through a network of points of sale. Built by a team at IT CENTREX.",
    problem:
      "Selling government securities follows a full cycle: subscription, payment, issuing the subscription form, interest payments, repayment at maturity or early, and rollover of investments. Each step must be approved, traced and produce reliable documents.",
    solution:
      "An application that covers the life cycle of the securities, from publishing the issues to repayment, with approval workflows and automatically generated statements.",
    features: [
      "Publication of bills and bonds and subscription by points of sale, including from a smartphone",
      "Subscriber management, subscription import and PDF subscription forms",
      "Payment of interest and matured capital, early repayments and amortisation schedules",
      "Rollover of investments, payment files and sales dashboards",
    ],
    architecture:
      "Hexagonal architecture (Ports & Adapters) in two Maven modules: a pure Java domain (models, services, ports) and adapters (REST APIs, JPA / MariaDB persistence, JSF / PrimeFaces interface). APIs are secured with JWT tokens.",
    responsibilities: [
      "Purchase by security and the subscription REST API",
      "Generation and approval of rollover statements",
      "Early repayment, approval of amortisation schedules and correction of subscription forms",
      "Generation and viewing of payment files, file storage and JasperReports reports",
      "Signature module with authentication, password recovery and application security",
      "Basic application settings",
    ],
  },
  "sms-banking": {
    tagline: "A module of the BDT Online platform",
    sector: "Online banking",
    period: "2024 - 2025",
    summary: "The SMS Banking module of the BDT Online platform.",
    role: "Design and delivery of the module",
    context: "SMS Banking module built into the BDT Online platform, developed by a team at IT CENTREX.",
    problem:
      "The bank's clients must be told quickly about events on their accounts (large movements, transfers, salary received, chequebook or card ready, payment incident…). These alerts must reach the right recipients, be billed and be tracked until delivery.",
    solution:
      "A module that receives events from the banking system, finds the matching subscriptions, builds the messages from templates and sends them through the notification platform, keeping a record of every send.",
    features: [
      "13 types of banking alerts, with message templates whose variables are filled in automatically",
      "Subscriptions for individuals and companies, approval of requests and cancellation",
      "Scheduled message campaigns to recipient groups imported from Excel, which can be stopped and restarted",
      "Tracking of every notification (initiated, sent, failed, with the failure reason) and automatic retry of failures every hour",
      "Billing of subscriptions and messages by channel and country, and activity statistics",
    ],
    architecture:
      "Hexagonal architecture (Ports & Adapters) in two Maven modules: a pure Java domain (business services, ports) and adapters (REST APIs, JPA / MariaDB persistence, JSF / PrimeFaces interface). Two outbound adapters connect the module to the banking system's API and to the notification platform. Scheduled jobs retry failed notifications.",
    responsibilities: [
      "Generating and sending alerts: collecting subscribed recipients, building messages and recording them",
      "Integration of the banking system's API and of the notification platform",
      "Company subscriptions",
      "Creating, scheduling, stopping and restarting campaigns",
      "Billing of the services",
      "Scheduled jobs: retrying failed notifications and sending the balance periodically",
      "Application security: users and access profiles",
    ],
  },
  synotav3: {
    tagline: "Credit scoring for bank loan decisions",
    sector: "Banking, credit",
    period: "2023 - 2024",
    summary: "An application that scores companies and individuals to support bank loan decisions.",
    role: "Delivery",
    context:
      "Scoring the companies and individuals that apply for a loan, to inform the bank's decision. Built by a team at IT CENTREX.",
    problem:
      "A loan application passes through many hands (account manager, branch manager, credit and risk analysts, risk management, credit committee). Each step must rely on an objective score of the client, computed from its financial statements and configurable qualitative criteria.",
    solution:
      "A web application that tracks each loan application from step to step, computes the client's score from configurable grids and produces a scoring report.",
    features: [
      "Approval workflow for the application, from data entry to the committee decision and the loan set-up",
      "Import of financial statements from Excel and computation of financial ratios",
      "Scoring based on evaluation factors, qualitative questions, penalties and score ranges, all configurable",
      "PDF scoring report with a QR code, and export of scores to the bank's system",
    ],
    architecture:
      "A Spring Boot application built on the MVC architecture: models (JPA entities), JSF / PrimeFaces views and controllers (managed beans), backed by a layer of services, repositories, DTOs and mappers.",
    responsibilities: [
      "Assigning account managers, credit analysts and risk analysts to loan applications",
      "Credit committee dashboard",
      "Financial ratios with three levels of references, ratios specific to very small businesses, and qualitative questions",
      "Management of scores, score ranges and penalties by company category",
      "Financial statement settings, input validation and organisation of the settings screens",
      "Scoring report with a QR code, document viewing and score export",
    ],
  },
  "unic-digital-proxy": {
    tagline: "Digital banking services",
    sector: "Digital banking",
    period: "Since 2022",
    summary: "Digital banking services: subscriptions, branches, withdrawal authorisations and beneficiaries.",
    role: "Design and development",
    context:
      "Services that give the bank's digital channels (web, mobile) access to subscriptions, branches, withdrawal authorisations and beneficiaries.",
    architecture:
      "Hexagonal architecture: each service's rules stay in the domain; the channels and the banking system are plugged in through adapters.",
    technologies: ["Java", "Spring Boot", "Hexagonal architecture"],
  },
  apiexecutor: {
    tagline: "A generic API call engine",
    sector: "Integration",
    period: "Since 2022",
    summary: "A generic API call engine: a new partner is integrated through configuration, with no new code.",
    role: "Design and development",
    context: "An integration tool used by the GIMpay platforms to call their partners' APIs.",
    problem:
      "Each partner (bank, third-party service) exposes a different API with its own authentication method: writing one client per partner multiplies the code to maintain.",
    solution:
      "A platform sends a configuration to ApiExecutor, which calls the partner's API and handles authentication itself.",
    features: [
      "Requests described by configuration: URL, HTTP verb, headers, parameters, body",
      "Basic, Bearer, API key or OAuth2 authentication (client credentials, authorization code, refresh token)",
      "Access token cache to avoid needless authentication",
      "REST API documented with OpenAPI (Swagger)",
    ],
  },
  datasync: {
    tagline: "Data synchronisation between heterogeneous databases",
    sector: "Data, replication",
    period: "Since 2022",
    summary: "A tool that synchronises data between heterogeneous databases and only replicates changed rows.",
    role: "Design and development",
    problem:
      "Applications need to share data stored in different kinds of databases, without copying whole tables every time.",
    solution:
      "Jobs link a source database to a target database; scheduled tasks replicate each table and only apply the rows that changed.",
    features: [
      "Oracle, MySQL, MariaDB, PostgreSQL and SQL Server databases",
      "Scheduled tasks per table, each with its own interval, run in parallel",
      "Key-based change detection: targeted insert, update or delete",
      "Administration interface (jobs, tasks, settings) and run log",
    ],
    architecture: "Hexagonal architecture; database access through JDBC.",
    technologies: ["Java", "Spring Boot", "JDBC", "JSF / PrimeFaces", "Hexagonal architecture"],
  },
  powerproject: {
    tagline: "Management, evaluation and project tracking",
    sector: "Project management",
    period: "Since 2022",
    summary: "An application for management, evaluation tracking and project tracking, with Excel exports.",
    role: "Design and development",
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
