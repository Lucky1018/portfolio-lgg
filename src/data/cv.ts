// ============================================================
//  Contenu du portfolio en français - modifie ce fichier pour mettre à jour le site.
//  La version anglaise (src/data/cv.en.ts) reprend les mêmes faits : pense à
//  y reporter tes changements de texte.
//  Aucune connaissance de React n'est nécessaire ici.
//  Règle : uniquement des informations réelles. Un champ laissé vide
//  (ou absent) n'est simplement pas affiché.
// ============================================================

export const site = {
    url: "https://lucguiguemde.vercel.app",
    locale: "fr_FR",
};

export const profile = {
    firstName: "Luc",
    middleName: "Goulwindin",
    lastName: "GUIGUEMDE",
    fullName: "Luc Goulwindin GUIGUEMDE",
    title: "Architecte de solutions logicielles",
    /** Titre dans l'autre langue, affiché en second (vide = masqué). */
    titleAlt: "Software Solution Architect",
    titleAltLang: "en",
    headline: "Je conçois des systèmes robustes, évolutifs et pensés autour des enjeux métiers.",
    intro:
        "Plus de cinq ans d'expérience en développement logiciel, architecture applicative, conception de solutions métiers et pilotage de projets IT. Je pars du besoin métier, je conçois l'architecture adaptée, je pilote sa réalisation et j'accompagne sa mise en production.",
    // Phrase courte pour Google et les réseaux sociaux
    seoDescription:
        "Architecte de solutions logicielles à Abidjan. Plus de cinq ans en architecture applicative, Java / Spring Boot, plateformes fintech et pilotage de projets IT.",
    city: "Abidjan, Côte d'Ivoire",
    email: "lucguiguemde.lg@gmail.com",
    // CV généré depuis ce fichier (voir README : « Régénérer le CV »).
    cvUrl: "/cv.pdf",
    // Ajoute tes liens quand tu veux les rendre publics ; une entrée vide n'est pas affichée.
    socials: [
        {label: "LinkedIn", url: "https://www.linkedin.com/in/lucguiguemde"},
        {label: "GitHub", url: ""},
    ],
    languages: ["Français, langue maternelle", "Anglais, niveau académique"],
};

/** Manifeste : la vision, puis les principes qui en découlent. */
export const manifesto = {
    title: ["Le métier au centre.", "La technique autour."],
    principles: [
        {
            title: "Comprendre avant de concevoir",
            text: "Une bonne architecture commence par la compréhension du métier : ses règles, ses acteurs, ses contraintes.",
        },
        {
            title: "Au-delà du code",
            text: "La qualité d'une solution tient aussi à sa conception, à sa documentation et à la façon dont elle est livrée.",
        },
        {
            title: "Modulaire pour évoluer",
            text: "Des modules aux frontières claires : on fait évoluer une brique sans fragiliser les autres.",
        },
        {
            title: "Sûre et maintenable dès le départ",
            text: "La sécurité et la maintenabilité se décident à la conception, pas après la mise en production.",
        },
        {
            title: "Utile avant tout",
            text: "Une solution doit répondre à un besoin réel et produire de la valeur pour ceux qui l'utilisent.",
        },
    ],
};

/** Chiffres clés : uniquement des faits vérifiables (CV). */
export const keyFacts = [
    {value: "5+", label: "années d'expérience"},
    {value: "13", label: "projets réalisés"},
    {value: "3", label: "entreprises"},
    {value: "Bac+5", label: "Master 2 génie informatique"},
];

/** Profil : ce qui définit le parcours, en blocs courts. */
export const profileBlocks = [
    {
        title: "Du développement à l'architecture",
        text: "J'ai commencé par le développement web et mobile, puis j'ai évolué vers la conception de solutions et le pilotage de projets. Aujourd'hui, je suis architecte solution et chef de projet.",
    },
    {
        title: "Fintech et environnements bancaires",
        text: "Je conçois des plateformes pour la finance : titres publics, banque en ligne, notation pour l'octroi de prêts, notifications aux clients.",
    },
    {
        title: "Des équipes pluridisciplinaires",
        text: "J'accompagne la transformation digitale d'entreprises en concevant des solutions sur mesure et en encadrant des équipes pluridisciplinaires.",
    },
    {
        title: "Qualité, documentation, client",
        text: "J'accorde une importance particulière à la qualité du code, à la documentation technique et à la satisfaction client.",
    },
];

/** Démarche : une suite d'étapes (d'où la numérotation). */
export const approach = [
    {title: "Comprendre le besoin", text: "Analyse du métier et modélisation UML des systèmes."},
    {title: "Concevoir l'architecture", text: "Choix d'architecture, interfaces conçues sur Figma, spécifications."},
    {title: "Piloter la réalisation", text: "Coordination de l'équipe en Scrum, développement Java / Spring Boot."},
    {title: "Livrer et documenter", text: "Mise en production, documentation d'API et catalogues d'écrans."},
];

/**
 * Domaines d'expertise. `zones` relie chaque domaine aux parties du schéma
 * d'architecture qu'il éclaire (voir src/components/SystemDiagram.tsx).
 */
export type Zone = "core" | "ports" | "web" | "api" | "identity" | "data" | "notify" | "external" | "frame";

export const expertise: { id: string; title: string; summary: string; items: string[]; zones: Zone[] }[] = [
    {
        id: "architecture",
        title: "Architecture logicielle",
        summary: "Isoler le métier, définir des frontières claires entre les briques.",
        items: ["Architecture hexagonale", "Microservices", "MVC", "UML", "MERISE"],
        zones: ["core", "ports"],
    },
    {
        id: "backend",
        title: "Backend Engineering",
        summary: "Le cœur applicatif et ses API.",
        items: ["Java", "Spring Boot", "Spring Security", "API REST"],
        zones: ["core", "api"],
    },
    {
        id: "security",
        title: "Identity & Security",
        summary: "Authentifier, autoriser, protéger.",
        items: ["OAuth2", "Keycloak", "JWT", "OWASP"],
        zones: ["identity"],
    },
    {
        id: "infra",
        title: "Infrastructure & Data",
        summary: "Persister, intégrer, livrer en continu.",
        items: ["Docker", "Git", "CI/CD (GitHub Actions)", "MySQL", "PostgreSQL", "Oracle"],
        zones: ["data", "external", "notify"],
    },
    {
        id: "frontend",
        title: "Frontend Engineering",
        summary: "Les interfaces qui exposent le métier aux utilisateurs.",
        items: ["JavaScript", "HTML5 / CSS3", "JSF / PrimeFaces", "JoinFaces", "Figma"],
        zones: ["web"],
    },
    {
        id: "delivery",
        title: "Software Delivery",
        summary: "Mener un projet jusqu'à la production.",
        items: ["Gestion de projet", "Scrum", "Documentation technique", "Coordination d'équipes"],
        zones: ["frame"],
    },
];

export type ExperienceItem = {
    role: string;
    company: string;
    place: string;
    period: string;
    start: string;
    current: boolean;
    summary: string;
    tasks: string[];
    projects: string[];
};

export const experiences: ExperienceItem[] = [
    {
        role: "Architecte Solution - Chef de projet",
        company: "IT CENTREX",
        place: "Abidjan",
        period: "Août 2022 - aujourd'hui",
        start: "2022-08",
        current: true,
        summary:
            "Conception et pilotage de plateformes fintech et d'applications métiers, de l'analyse à la mise en production.",
        tasks: [
            "Conception et développement de plateformes fintech dans l'écosystème GIM-UEMOA (GIMpay)",
            "Architecture hexagonale (Ports & Adapters) avec Java et Spring Boot",
            "Conception et réalisation de BDT Finance et du module SMS Banking de BDT Online",
            "Réalisation d'Enotify, de SynotaV3 et de Gproj",
            "Conception et développement d'Unic Digital Proxy, de PowerProject et des outils d'intégration ApiExecutor et DataSync",
            "Pilotage et coordination des projets informatiques",
            "Analyse UML des systèmes et conception d'interfaces sur Figma",
            "Rédaction de spécifications fonctionnelles et techniques, documentation d'API et catalogues d'écrans",
        ],
        projects: [
            "gimpay",
            "bdt-finance",
            "sms-banking",
            "synotav3",
            "unic-digital-proxy",
            "apiexecutor",
            "datasync",
            "enotify",
            "gproj",
            "powerproject",
        ],
    },
    {
        role: "Développeur Web",
        company: "LB Expertise",
        place: "Abidjan",
        period: "Août 2020 - novembre 2020",
        start: "2020-08",
        current: false,
        summary: "Réalisation de sites web et de supports de communication.",
        tasks: [
            "Réalisation du site web de Hertys Energies",
            "Création de supports visuels pour la communication clients et interne",
            "Formation des clients sur la suite Office",
        ],
        projects: ["hertys-energies"],
    },
    {
        role: "Développeur Web et Mobile",
        company: "Quazzars SA",
        place: "Abidjan",
        period: "Janvier 2019 - septembre 2019",
        start: "2019-01",
        current: false,
        summary: "Développement d'applications web et mobiles.",
        tasks: [
            "Développement d'applications web et mobiles",
            "Réalisation de QsERP et du site conseilheveapalmier.ci",
            "Administration et formation des utilisateurs de la plateforme e-learning Moodle",
        ],
        projects: ["qserp", "conseil-hevea-palmier"],
    },
];

/**
 * Études de cas. Remplis les champs au fur et à mesure : seuls les champs
 * renseignés s'affichent sur la page du projet.
 * Projets confidentiels : pas de données clients, d'informations bancaires,
 * d'URL privées ni de détails internes.
 */
export type Project = {
    slug: string;
    title: string;
    tagline: string;
    sector: string;
    company: string;
    period: string;
    summary: string;
    role: string;
    context?: string;
    problem?: string;
    objectives?: string[];
    solution?: string;
    features?: string[];
    architecture?: string;
    technologies?: string[];
    responsibilities?: string[];
    results?: string[];
    url?: string;
    confidential?: boolean;
    featured?: boolean;
    /** Illustration originale du projet (voir src/components/ProjectFigure.tsx). */
    figure:
        | "payment"
        | "treasury"
        | "sms"
        | "score"
        | "proxy"
        | "executor"
        | "sync"
        | "notify"
        | "board"
        | "sheet"
        | "pos"
        | "energy"
        | "agri";
};

export const projects: Project[] = [
    {
        slug: "gimpay",
        title: "GIMpay",
        tagline: "Écosystème de plateformes fintech",
        sector: "Fintech, monétique",
        company: "IT CENTREX",
        period: "2024 - 2026",
        summary:
            "Programme fintech de l'écosystème GIM-UEMOA : 35 plateformes conçues en architecture hexagonale avec Spring Boot, un cœur métier isolé et des intégrations interchangeables.",
        role: "Conception et développement",
        context:
            "GIMpay est un écosystème régional de services financiers et digitaux, conçu et opéré par le GIM-UEMOA. Il s'adresse aux banques, institutions de microfinance, fintechs, Trésors publics, commerçants et autres contributeurs. Le programme compte 35 plateformes, réalisées par une équipe pluridisciplinaire d'IT CENTREX.",
        problem:
            "Une offre de paiement numérique repose sur de nombreuses briques (identité et KYC des usagers, portefeuilles, abonnements, opérations, terminaux, notifications, archivage) qui doivent dialoguer avec les systèmes des banques contributrices, avec des exigences fortes de sécurité et de traçabilité.",
        objectives: [
            "Accélérer la digitalisation : fournir aux contributeurs des canaux digitaux prêts à l'emploi, notamment des SuperApps mobiles et web, et faciliter leur accès aux services financiers numériques",
            "Développer l'activité transactionnelle : favoriser de nouveaux usages, élargir les réseaux d'acceptation et accroître les transactions traitées par l'écosystème",
            "Créer et partager de la valeur : commercialiser des services digitaux de confiance, distribuer des services tiers et partager les revenus issus de leur facturation",
        ],
        solution:
            "Une architecture modulaire, ouverte et interopérable : chaque contributeur accède à des capacités technologiques mutualisées, distribue ses services et valorise ceux proposés par des tiers. Concrètement, un découpage en plateformes indépendantes, chacune responsable d'un domaine, qui exposent des API REST documentées et une interface d'administration. L'identité et les droits sont centralisés dans un portail de sécurité adossé à Keycloak.",
        architecture:
            "Chaque plateforme suit l'architecture hexagonale (Ports & Adapters) en deux modules Maven : un domaine en Java pur (modèles, services, ports) et des adaptateurs (API REST, persistance JPA, interface JSF / PrimeFaces). Les API sont protégées par des jetons JWT émis par Keycloak (OAuth2 / OpenID Connect).",
        responsibilities: [
            "Conception et développement de plusieurs plateformes : vérification d'identité des usagers (KYC), documents d'identité par pays, archivage et transfert de fichiers, notifications SMS, e-mail et WhatsApp, gestion des terminaux",
            "Contribution aux plateformes d'opérations, d'abonnements et de portefeuilles de paiement, et au référentiel des contributeurs",
            "API REST documentées avec OpenAPI et interfaces d'administration JSF / PrimeFaces : tableaux de bord, menus dynamiques, visites guidées",
            "Intégration du portail de sécurité (Keycloak) dans les plateformes et gestion des profils utilisateurs",
            "Traçabilité : journalisation des actions et marquage des logs",
            "Intégration d'un fournisseur SMS, rapports JasperReports et tests d'intégration des API",
        ],
        results: [
            "Un socle commun réutilisé d'une plateforme à l'autre : architecture hexagonale, sécurité Keycloak, interface d'administration",
        ],
        technologies: [
            "Java 17",
            "Spring Boot 3",
            "Architecture hexagonale",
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
        confidential: true,
        featured: true,
        figure: "payment",
    },
    {
        slug: "bdt-finance",
        title: "BDT Finance",
        tagline: "Gestion et vente de bons et obligations du Trésor",
        sector: "Finance, titres publics",
        company: "IT CENTREX",
        period: "2025",
        summary: "Application de gestion et de vente des bons et obligations du Trésor public.",
        role: "Conception et réalisation",
        context:
            "Gestion et vente des bons et obligations du Trésor public, à travers un réseau de points de vente. Application développée par une équipe d'IT CENTREX.",
        problem:
            "La vente de titres publics suit tout un cycle : souscription, paiement, émission du bulletin, versement des intérêts, remboursement à l'échéance ou par anticipation, reconduction des placements. Chaque étape doit être validée, tracée et produire des documents fiables.",
        solution:
            "Une application qui couvre le cycle de vie des titres, de la publication des émissions jusqu'au remboursement, avec des circuits de validation et des états générés automatiquement.",
        features: [
            "Publication des bons et obligations et souscription par les points de vente, y compris depuis un smartphone",
            "Gestion des souscripteurs, importation de souscriptions et bulletins de souscription en PDF",
            "Paiement des intérêts et du capital échu, remboursements anticipés et tableaux d'amortissement",
            "Reconduction des placements, fichiers de paiement et tableaux de bord de suivi des ventes",
        ],
        architecture:
            "Architecture hexagonale (Ports & Adapters) en deux modules Maven : un domaine en Java pur (modèles, services, ports) et des adaptateurs (API REST, persistance JPA / MariaDB, interface JSF / PrimeFaces). Les API sont sécurisées par jetons JWT.",
        responsibilities: [
            "Achat par titre et API REST de souscription",
            "Génération et validation des états de reconduction",
            "Remboursement anticipé, validation des tableaux d'amortissement et correction des bulletins de souscription",
            "Génération et consultation des fichiers de paiement, stockage des fichiers et rapports JasperReports",
            "Module de signature avec authentification, récupération du mot de passe et sécurité de l'application",
            "Paramètres de base de l'application",
        ],
        technologies: [
            "Java 17",
            "Spring Boot 3",
            "Architecture hexagonale",
            "JWT",
            "Spring Security",
            "Spring Data JPA",
            "MariaDB",
            "JSF / PrimeFaces",
            "OpenAPI",
            "JasperReports",],
        confidential: true,
        featured: true,
        figure: "treasury",
    },
    {
        slug: "sms-banking",
        title: "SMS Banking",
        tagline: "Module de la plateforme BDT Online",
        sector: "Banque en ligne",
        company: "IT CENTREX",
        period: "2024 - 2025",
        summary: "Module SMS Banking de la plateforme BDT Online.",
        role: "Conception et réalisation du module",
        context:
            "Module SMS Banking intégré à la plateforme BDT Online, développé par une équipe d'IT CENTREX.",
        problem:
            "Les clients de la banque doivent être prévenus rapidement des événements sur leurs comptes (mouvements importants, virements, salaire disponible, chéquier ou carte disponible, incident de paiement…). Ces alertes doivent partir vers les bons destinataires, être facturées et suivies jusqu'à leur livraison.",
        solution:
            "Un module qui reçoit les événements du système bancaire, retrouve les abonnements concernés, compose les messages à partir de modèles et les envoie par la plateforme de notifications, en historisant chaque envoi.",
        features: [
            "13 types d'alertes bancaires, avec des modèles de messages à variables complétées automatiquement",
            "Abonnements des particuliers et des entreprises, validation des demandes et résiliation",
            "Campagnes de messages planifiées vers des groupes de destinataires importés depuis Excel, avec arrêt et redémarrage",
            "Suivi de chaque notification (initiée, envoyée, en échec, avec la raison de l'échec) et renvoi automatique des échecs chaque heure",
            "Facturation des abonnements et des messages selon le canal et le pays, et statistiques d'activité",
        ],
        architecture:
            "Architecture hexagonale (Ports & Adapters) en deux modules Maven : un domaine en Java pur (services métier, ports) et des adaptateurs (API REST, persistance JPA / MariaDB, interface JSF / PrimeFaces). Deux adaptateurs sortants relient le module à l'API du système bancaire et à la plateforme de notifications. Des tâches planifiées gèrent le renvoi des notifications en échec.",
        responsibilities: [
            "Génération et envoi des alertes : collecte des destinataires abonnés, composition des messages et historisation",
            "Intégration de l'API du système bancaire et de la plateforme de notifications",
            "Abonnements des entreprises",
            "Création, planification, arrêt et redémarrage des campagnes",
            "Facturation des services",
            "Tâches planifiées : renvoi des notifications en échec et envoi périodique du solde",
            "Sécurité de l'application : utilisateurs et profils d'accès",
        ],
        technologies: [
            "Java 17",
            "Spring Boot 3",
            "Architecture hexagonale",
            "Spring Security",
            "Spring Data JPA",
            "MariaDB",
            "JSF / PrimeFaces",
            "OpenAPI",
            "Apache POI",
        ],
        confidential: true,
        featured: true,
        figure: "sms",
    },
    {
        slug: "synotav3",
        title: "SynotaV3",
        tagline: "Notation pour l'attribution de prêts bancaires",
        sector: "Banque, crédit",
        company: "IT CENTREX",
        period: "2023 - 2024",
        summary: "Application de notation des entreprises et particuliers pour l'attribution de prêts bancaires.",
        role: "Réalisation",
        context:
            "Notation des entreprises et des particuliers qui demandent un prêt, pour éclairer la décision de la banque. Application développée par une équipe d'IT CENTREX.",
        problem:
            "Une demande de crédit passe entre plusieurs mains (chargé de compte, chef d'agence, analystes crédit et risque, direction des risques, comité de crédit). Chaque étape doit s'appuyer sur une notation objective du client, calculée à partir de ses états financiers et de critères qualitatifs paramétrables.",
        solution:
            "Une application web qui suit chaque demande de crédit d'étape en étape, calcule la note du client à partir de grilles paramétrables et produit un rapport de notation.",
        features: [
            "Circuit de validation de la demande, de la saisie jusqu'à la décision du comité et la mise en place du crédit",
            "Importation des états financiers depuis Excel et calcul des ratios financiers",
            "Notation à partir de facteurs d'évaluation, de questions qualitatives, de malus et d'intervalles de notes, tous paramétrables",
            "Rapport de notation en PDF avec code QR, et export des notes vers le système de la banque",
        ],
        architecture:
            "Application Spring Boot en architecture MVC : les modèles (entités JPA), les vues JSF / PrimeFaces et les contrôleurs (managed beans), qui s'appuient sur une couche de services, de dépôts, de DTO et de mappers.",
        responsibilities: [
            "Rattachement des chargés de compte, analystes crédit et analystes risque aux demandes de crédit",
            "Tableau de bord du comité de crédit",
            "Ratios financiers à trois niveaux de références, ratios propres aux TPE et questions qualitatives",
            "Gestion des scores, des intervalles de notes et des malus par catégorie d'entreprise",
            "Paramétrage des états financiers, validation des saisies et organisation des écrans de paramétrage",
            "Rapport de notation avec code QR, consultation des documents et export des notes",
        ],
        technologies: [
            "Java 11",
            "Spring Boot 2.7",
            "MVC",
            "Spring Data JPA",
            "MariaDB",
            "JSF / PrimeFaces",
            "Apache POI",
            "JasperReports",
            "GitLab CI",
        ],
        confidential: true,
        figure: "score",
    },
    {
        slug: "unic-digital-proxy",
        title: "Unic Digital Proxy",
        tagline: "Services de banque numérique",
        sector: "Banque digitale",
        company: "IT CENTREX",
        period: "2026",
        summary: "Services de banque numérique : abonnements, agences, autorisations de retrait et ayants droit.",
        role: "Conception et développement",
        context:
            "Services qui exposent aux canaux numériques de la banque (web, mobile) la gestion des abonnements, des agences, des autorisations de retrait et des ayants droit.",
        architecture:
            "Architecture hexagonale : les règles de chaque service restent dans le domaine, les canaux et le système bancaire sont branchés par des adaptateurs.",
        technologies: ["Java", "Spring Boot", "Architecture hexagonale"],
        confidential: true,
        figure: "proxy",
    },
    {
        slug: "apiexecutor",
        title: "ApiExecutor",
        tagline: "Moteur générique d'appel d'API",
        sector: "Intégration",
        company: "IT CENTREX",
        period: "2026",
        summary:
            "Moteur générique d'appel d'API : un nouveau partenaire s'intègre par configuration, sans nouveau code.",
        role: "Conception et développement",
        context: "Outil d'intégration utilisé par les plateformes GIMpay pour appeler les API de leurs partenaires.",
        problem:
            "Chaque partenaire (banque, service tiers) expose une API différente, avec sa propre méthode d'authentification : écrire un client par partenaire multiplie le code à maintenir.",
        solution:
            "Une plateforme transmet une configuration à ApiExecutor, qui exécute l'appel vers l'API du partenaire en gérant lui-même l'authentification.",
        features: [
            "Requête décrite par configuration : URL, verbe HTTP, en-têtes, paramètres, corps",
            "Authentification Basic, Bearer, clé d'API ou OAuth2 (client credentials, code d'autorisation, jeton de rafraîchissement)",
            "Cache des jetons d'accès pour éviter les authentifications inutiles",
            "API REST documentée avec OpenAPI (Swagger)",
        ],
        technologies: ["Java", "Spring Boot", "REST", "OAuth2", "OpenAPI"],
        figure: "executor",
    },
    {
        slug: "datasync",
        title: "DataSync",
        tagline: "Synchronisation de données entre bases hétérogènes",
        sector: "Données, réplication",
        company: "IT CENTREX",
        period: "2026",
        summary:
            "Outil de synchronisation de données entre bases hétérogènes, qui ne réplique que les lignes modifiées.",
        role: "Conception et développement",
        problem:
            "Des applications doivent partager des données stockées dans des bases de natures différentes, sans recopier des tables entières à chaque fois.",
        solution:
            "Des jobs relient une base source à une base destination ; des tâches planifiées répliquent chaque table et n'appliquent que les lignes modifiées.",
        features: [
            "Bases Oracle, MySQL, MariaDB, PostgreSQL et SQL Server",
            "Tâches planifiées par table, avec leur propre intervalle, exécutées en parallèle",
            "Détection des différences par clé : insertion, mise à jour ou suppression ciblée",
            "Interface d'administration (jobs, tâches, paramètres) et journal des exécutions",
        ],
        architecture: "Architecture hexagonale ; accès aux bases par JDBC.",
        technologies: ["Java", "Spring Boot", "JDBC", "JSF / PrimeFaces", "Architecture hexagonale"],
        figure: "sync",
    },
    {
        slug: "enotify",
        title: "Enotify",
        tagline: "Gestion et envoi de SMS et d'e-mails",
        sector: "Communication",
        company: "IT CENTREX",
        period: "2024",
        summary: "Plateforme de gestion et d'envoi de SMS et d'e-mails.",
        role: "Réalisation",
        figure: "notify",
    },
    {
        slug: "gproj",
        title: "Gproj",
        tagline: "Application de gestion de projet",
        sector: "Gestion de projet",
        company: "IT CENTREX",
        period: "2023",
        summary: "Application de gestion de projet.",
        role: "Réalisation",
        figure: "board",
    },
    {
        slug: "powerproject",
        title: "PowerProject",
        tagline: "Gestion, suivi d'évaluation et de projet",
        sector: "Gestion de projet",
        company: "IT CENTREX",
        period: "2024",
        summary: "Application de gestion, de suivi d'évaluation et de projet, avec exports Excel.",
        role: "Conception et développement",
        technologies: ["Java", "Spring Boot", "JSF / PrimeFaces", "Apache POI"],
        figure: "sheet",
    },
    {
        slug: "qserp",
        title: "QsERP",
        tagline: "Gestion de points de vente sur mobile",
        sector: "Commerce",
        company: "Quazzars SA",
        period: "2019",
        summary: "Application mobile de gestion de points de vente.",
        role: "Réalisation",
        figure: "pos",
    },
    {
        slug: "hertys-energies",
        title: "Hertys Energies",
        tagline: "Site web de l'entreprise",
        sector: "Énergie",
        company: "LB Expertise",
        period: "2020",
        summary: "Site web de l'entreprise Hertys Energies.",
        role: "Réalisation du site",
        figure: "energy",
    },
    {
        slug: "conseil-hevea-palmier",
        title: "Conseil Hévéa Palmier",
        tagline: "Site web institutionnel",
        sector: "Agriculture",
        company: "Quazzars SA",
        period: "2019",
        summary: "Site web du Conseil Hévéa Palmier.",
        role: "Réalisation du site",
        url: "https://conseilheveapalmier.ci",
        figure: "agri",
    },
];

export const education = [
    {year: "2022", title: "Master 2 Génie Informatique et Réseaux", level: "Bac+5", school: "Pigier Côte d'Ivoire"},
    {
        year: "2018",
        title: "Licence professionnelle Réseaux et Génie Logiciel",
        level: "Bac+3",
        school: "Pigier Côte d'Ivoire"
    },
    {
        year: "2016",
        title: "BTS Informatique Développeur d'Application",
        level: "Bac+2",
        school: "École Pratique de la CCI de Côte d'Ivoire"
    },
    {year: "2014", title: "Baccalauréat scientifique", level: "Bac", school: "Lycée Moderne Adjamé Harris"},
];

export const volunteering = [
    {
        role: "Responsable commission presse et communication",
        org: "Paroisse Saint Joseph Artisan, Attécoubé",
        period: "2016 - aujourd'hui"
    },
    {
        role: "Responsable Jeunesse Étudiante Catholique",
        org: "Paroisse Saint Joseph Artisan, Attécoubé",
        period: "2015 - 2017"
    },
    {role: "Secrétaire général JEC", org: "Paroisse Saint Joseph Artisan, Attécoubé", period: "2013 - 2015"},
];

export const interests = ["Lecture", "Musique", "Cinéma"];

/** Sections de la page d'accueil, dans l'ordre (navigation, raccourcis, numérotation). */
export type SectionKey = "manifesto" | "profile" | "expertise" | "experience" | "projects" | "education" | "contact";
export type PageSection = { key: SectionKey; id: string; label: string; nav: boolean };

/** `id` = ancre dans l'adresse (/#projets) ; `key` = identifiant commun aux deux langues. */
export const sections: PageSection[] = [
    {key: "manifesto", id: "manifeste", label: "Manifeste", nav: false},
    {key: "profile", id: "profil", label: "Profil", nav: true},
    {key: "expertise", id: "expertise", label: "Expertise", nav: true},
    {key: "experience", id: "experience", label: "Expérience", nav: true},
    {key: "projects", id: "projets", label: "Projets", nav: true},
    {key: "education", id: "formation", label: "Formation", nav: false},
    {key: "contact", id: "contact", label: "Contact", nav: true},
];
