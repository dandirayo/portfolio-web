const base = import.meta.env.BASE_URL || "/";
const cleanBase = base.endsWith("/") ? base : `${base}/`;

const placeholderImages = {
  profile: `${cleanBase}media/placeholders/profile-placeholder.webp`,
  uiux: `${cleanBase}media/placeholders/project-uiux.webp`,
  itData: `${cleanBase}media/placeholders/project-it-data.webp`,
  creative: `${cleanBase}media/placeholders/project-creative.webp`,
};

const projectImages = {
  occasioWedding: `${cleanBase}media/projects/digital-web-wedding.png`,
  idolaOne: `${cleanBase}media/projects/idola-one-dashboard.png`,
  idolaOneSignIn: `${cleanBase}media/projects/idola-one-signin.png`,
  nextKerja: `${cleanBase}media/projects/nextkerja-dashboard.png`,
  liebeB2B: `${cleanBase}media/projects/liebe-b2b.png`,
  quizzy: `${cleanBase}media/projects/quizzy.png`,
  snackStation: `${cleanBase}media/projects/snackstation.png`,
};

const certificateImages = {
  bangkit: `${cleanBase}media/certificates/bangkit-2021-mobile-dev.jpg`,
  agateCompletion: `${cleanBase}media/certificates/agate-academy-completion-2022.jpg`,
  agateScore: `${cleanBase}media/certificates/agate-academy-2022.jpg`,
  indienesia: `${cleanBase}media/certificates/indienesia-game-festival-2022.jpg`,
  kmmiUiUx: `${cleanBase}media/certificates/kmmi-uiux-2022.jpg`,
  g2DataAnalyst: `${cleanBase}media/certificates/g2academy-data-analyst.jpg`,
  javaOop: `${cleanBase}media/certificates/coursenet-java-oop.jpg`,
  reycomWarehouse: `${cleanBase}media/certificates/reycom-warehouse-design.jpg`,
  dicodingJetpack: `${cleanBase}media/certificates/dicoding-android-jetpack-pro.jpg`,
  dicodingFundamental: `${cleanBase}media/certificates/dicoding-android-fundamental.jpg`,
  dicodingPemula: `${cleanBase}media/certificates/dicoding-android-pemula.jpg`,
  dicodingSolid: `${cleanBase}media/certificates/dicoding-solid.jpg`,
  dicodingKotlin: `${cleanBase}media/certificates/dicoding-kotlin.jpg`,
};

const galleryItem = (url, alt, caption, type = "image") => ({
  type,
  url,
  alt,
  caption,
});

export const profile = {
  name: "Dandi Prayogatama",
  title: "Technical Support L2 | UI/UX Designer | Creative Technologist",
  headline:
    "I design intuitive user experiences and engineer reliable technical solutions.",
  subheadline:
    "Bridging human-centered design, IT operations, web engineering, data thinking, and multimedia execution for products that feel clear, stable, and useful.",
  location: "Jakarta, Indonesia",
  email: "dandi@gmail.com",
  phone: "0815-9933-123",
  linkedin: "https://linkedin.com/in/dandirayo",
  github: "https://github.com/dandirayo",
  portfolioNode: "dandirayo.art",
  cvUrl: `${cleanBase}cv-dandi-prayogatama.pdf`,
  image: placeholderImages.profile,
};

export const expertise = [
  {
    title: "UI/UX & Product Design",
    eyebrow: "Research to Prototype",
    description:
      "Turning user pain points into clear digital flows through research, persona development, wireframing, and high-fidelity web & mobile prototyping.",
    tools: ["Figma", "Wireframing", "Usability Testing", "Design Systems"],
  },
  {
    title: "IT Systems & Technical Support",
    eyebrow: "L2 Operations & Web Engineering",
    description:
      "Resolving escalated issues, supporting critical applications, building operational web tools, testing patches, and monitoring system reliability.",
    tools: ["Troubleshooting", "React / Next.js", "SQL / Data", "System Testing"],
  },
  {
    title: "Multimedia & Game Development",
    eyebrow: "Visual + Interactive",
    description:
      "Creating interactive web apps, game prototypes, visual assets, video edits, and social media content with a practical production mindset.",
    tools: ["Unity", "C#", "Adobe Creative Suite", "CapCut"],
  },
];

export const projects = [
  {
    id: "occasio-wedding",
    slug: "occasio-digital-wedding",
    title: "Occasio — Digital Wedding Invitation Platform",
    summary:
      "Editorial digital wedding invitation platform featuring customizable event invitations, guest RSVP management, and a self-hosted admin dashboard.",
    category: "UI/UX Design",
    workType: "personal",
    year: "2026",
    type: "Personal Product & Web Platform",
    visualLabel: "Live GitHub Pages screenshot",
    image: projectImages.occasioWedding,
    video: "",
    gallery: [
      galleryItem(
        projectImages.occasioWedding,
        "Occasio Digital Wedding Platform homepage screenshot",
        "Live editorial storefront showcasing wedding templates, interactive invitation previews, and consultation flows."
      ),
    ],
    context:
      "Built Occasio as an end-to-end digital wedding invitation platform combining a warm editorial public showcase with a full self-hosted Next.js + SQLite admin dashboard.",
    problem:
      "Many digital invitation templates feel cluttered, generic, or overly dependent on third-party SaaS lock-in, making customization and guest RSVP management cumbersome.",
    solution:
      "Crafted a calm editorial design system with serif typography, curated invitation previews, and a self-hosted invitation builder backed by SQLite and Docker.",
    role: "Full-Stack Developer & UI/UX Designer",
    responsibilities: [
      "Editorial visual direction and landing page design",
      "Invitation template system and live preview experience",
      "Admin dashboard and guest RSVP management",
      "Self-hosted Next.js 16 + Node.js SQLite architecture",
      "GitHub Pages static showcase deployment",
    ],
    tools: ["Next.js 16", "SQLite", "Editorial UI", "Docker", "GitHub Pages"],
    results: [
      "Published a live public showcase at dandirayo.github.io/Digital-Web-Wedding.",
      "Delivered a complete self-hosted wedding invitation and admin platform without external cloud lock-in.",
    ],
    lessonsLearned: [
      "Restrained typography and generous whitespace elevate emotional products like wedding invitations.",
      "Separating the public showcase from the self-hosted admin makes deployment flexible and reliable.",
    ],
    githubUrl: "https://github.com/dandirayo/Digital-Web-Wedding",
    liveDemoUrl: "https://dandirayo.github.io/Digital-Web-Wedding/",
    links: [],
    featured: true,
    displayOrder: 1,
  },
  {
    id: "idola-one",
    slug: "idola-one-operational-pos",
    title: "Idola One — Multi-Business Operational & POS Web App",
    summary:
      "Multi-business laundry operational & POS web application with role-based Owner and Staff dashboards, order tracking, inventory alerts, cashflow, and shift management.",
    category: "IT & Data",
    workType: "personal",
    year: "2026",
    type: "Web Operational & POS System",
    visualLabel: "Live Owner Dashboard screenshot",
    image: projectImages.idolaOne,
    video: "",
    gallery: [
      galleryItem(
        projectImages.idolaOne,
        "Idola One Owner Dashboard screenshot",
        "Role-based Owner dashboard displaying daily order KPIs, revenue summary, low-stock alerts, order activity chart, and action items."
      ),
      galleryItem(
        projectImages.idolaOneSignIn,
        "Idola One role switcher sign-in screen",
        "Preview sign-in screen allowing instant switching between Owner, Cashier, Washing, and Ironing operational roles."
      ),
    ],
    context:
      "Designed and engineered Idola One to replace legacy mobile/admin laundry workflows with a unified, browser-accessible multi-business operational and POS platform.",
    problem:
      "Small service businesses struggle with fragmented order tracking, unpaid invoice visibility, staff shift attendance, and low-stock monitoring across outlets.",
    solution:
      "Built a React 19 + Vite + Tailwind CSS web application with distinct Owner and Staff role views, flexible kilo/unit order flows, cashbook tracking, and CSV reporting.",
    role: "Product Designer & Frontend Engineer",
    responsibilities: [
      "Role-based UX architecture for Owner and Staff workflows",
      "KPI dashboard, order pipeline, and payment tracking UI",
      "Inventory alert, shift schedule, attendance, and cashbook modules",
      "Responsive interface built with React 19, TypeScript, and Tailwind v4",
      "Interactive preview deployment on GitHub Pages",
    ],
    tools: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "POS Workflow"],
    results: [
      "Shipped an interactive multi-role web preview accessible directly via GitHub Pages.",
      "Consolidated 15+ operational modules into one clean, scannable interface.",
    ],
    lessonsLearned: [
      "Operational dashboards should surface urgent actions (unpaid orders, low stock) above the fold.",
      "Role-switching preview mode makes stakeholder testing dramatically faster before backend rollout.",
    ],
    githubUrl: "https://github.com/dandirayo/Idola-One",
    liveDemoUrl: "https://dandirayo.github.io/Idola-One/",
    links: [],
    featured: true,
    displayOrder: 2,
  },
  {
    id: "nextkerja",
    slug: "nextkerja-enterprise-ats",
    title: "NextKerja — Enterprise ATS & Resume Library",
    summary:
      "Offline-first B2B enterprise Applicant Tracking System and Resume Library with dual themes, bilingual ID/EN support, stage filters, CSV import, and recruitment analytics.",
    category: "IT & Data",
    workType: "personal",
    year: "2026",
    type: "B2B Enterprise Web App",
    visualLabel: "Live ATS Dashboard screenshot",
    image: projectImages.nextKerja,
    video: "",
    gallery: [
      galleryItem(
        projectImages.nextKerja,
        "NextKerja Enterprise ATS candidate dashboard screenshot",
        "Populated candidate pipeline showing stage counters, candidate scoring badges, search/filter controls, and bilingual ID/EN interface."
      ),
    ],
    context:
      "Built NextKerja as a standalone, offline-first recruitment management suite for consultants managing high-volume candidate pipelines and resume libraries.",
    problem:
      "Recruitment consultants often juggle spreadsheets and disconnected tools for candidate screening, interview scheduling, offer letters, and 90-day placement guarantees.",
    solution:
      "Created an enterprise-grade ATS web app featuring resizable navigation, Kanban/table candidate views, CSV import/export, bilingual switching, and sample-data onboarding.",
    role: "Full-Stack Developer & UI Architect",
    responsibilities: [
      "Information architecture for multi-stage recruitment pipelines",
      "Candidate table, stage counters, scoring, and CSV import workflows",
      "Dual-theme and bilingual (Indonesian / English) UI system",
      "Offline-first local persistence with Node.js companion server",
      "GitHub Pages live demo deployment",
    ],
    tools: ["JavaScript", "Node.js", "Offline-First ATS", "Bilingual ID/EN", "CSV"],
    results: [
      "Deployed a live, zero-setup interactive ATS preview at dandirayo.github.io/NextKerja.",
      "Included one-click sample candidate loading so evaluators can test the full pipeline immediately.",
    ],
    lessonsLearned: [
      "Dense enterprise tables remain readable when stage filters, score badges, and spacing follow strict visual hierarchy.",
      "One-click demo data removes friction during portfolio and client walkthroughs.",
    ],
    githubUrl: "https://github.com/dandirayo/NextKerja",
    liveDemoUrl: "https://dandirayo.github.io/NextKerja/",
    links: [],
    featured: false,
    displayOrder: 3,
  },
  {
    id: "liebe-b2b",
    slug: "liebe-pyrus-b2b-catalog",
    title: "Liebe Pyrus — Corporate Merchandise & B2B Catalog",
    summary:
      "Corporate merchandise and custom souvenir B2B showcase featuring a 3-layer digital product catalog, seminar kit packages, quality standards, and inquiry workflows.",
    category: "UI/UX Design",
    workType: "freelance",
    year: "2026",
    type: "B2B Company Profile & Catalog",
    visualLabel: "Live B2B Landing Page screenshot",
    image: projectImages.liebeB2B,
    video: "",
    gallery: [
      galleryItem(
        projectImages.liebeB2B,
        "Liebe Pyrus Indonesia B2B merchandise homepage screenshot",
        "Cream-and-gold B2B landing page highlighting corporate merchandise categories, popular products, and inquiry CTAs."
      ),
    ],
    context:
      "Designed and developed a B2B company profile and digital product catalog for PT Liebe Pyrus Indonesia, a corporate merchandise and custom seminar kit supplier.",
    problem:
      "Corporate procurement teams need fast access to MOQ clarity, product categories, in-house printing capabilities, and direct quotation channels.",
    solution:
      "Structured a warm, high-trust B2B storefront with popular product cards, 3-layer catalog browsing, seminar kit highlights, and streamlined consultation CTAs.",
    role: "Web Designer & Frontend Developer",
    responsibilities: [
      "B2B visual identity and conversion-focused landing layout",
      "3-layer product catalog structure and seminar kit showcase",
      "Lead generation CTAs and mobile-responsive browsing",
      "Static deployment via GitHub Pages",
    ],
    tools: ["HTML/CSS", "JavaScript", "B2B UX", "Catalog Architecture"],
    results: [
      "Launched a live B2B showcase at dandirayo.github.io/Liebe-B2B.",
      "Aligned product presentation with corporate procurement decision criteria.",
    ],
    lessonsLearned: [
      "B2B landing pages convert best when credibility signals, production capability, and popular SKUs appear immediately.",
    ],
    githubUrl: "https://github.com/dandirayo/Liebe-B2B",
    liveDemoUrl: "https://dandirayo.github.io/Liebe-B2B/",
    links: [],
    featured: false,
    displayOrder: 4,
  },
  {
    id: "quizzy",
    slug: "quizzy-personality-games",
    title: "Quizzy — Personality Test, Mini Games & Blind Chat",
    summary:
      "Interactive web platform combining personality assessments (MBTI, Big Five, RIASEC, Attachment Style), mini games, shareable profile cards, and blind chat.",
    category: "Video & Game",
    workType: "personal",
    year: "2026",
    type: "Interactive Web App",
    visualLabel: "Live Quizzy App screenshot",
    image: projectImages.quizzy,
    video: "",
    gallery: [
      galleryItem(
        projectImages.quizzy,
        "Quizzy dark-mode homepage screenshot",
        "Dark-mode interactive hub presenting personality quizzes, mini games, blind chat, and guest try-now mode."
      ),
    ],
    context:
      "Built Quizzy as a playful social-discovery web application where users explore concise personality tests, play lightweight mini games, and generate profile cards.",
    problem:
      "Online personality tests are often bloated with ads and require forced sign-ups before users can experience any value.",
    solution:
      "Designed a crisp dark-mode React 19 + Vite application with instant guest demo mode ('Coba tanpa akun'), structured quiz modules, and containerized Nginx delivery.",
    role: "Creative Technologist & Frontend Developer",
    responsibilities: [
      "Interactive quiz UX and dark-mode visual design",
      "Mini games, profile card, and local demo-mode experience",
      "React 19 + Vite build and Docker Nginx deployment setup",
      "GitHub Pages public demo deployment",
    ],
    tools: ["React 19", "Vite", "Interactive UX", "Docker Nginx"],
    results: [
      "Published a live interactive web app at dandirayo.github.io/Quizzy.",
      "Enabled frictionless guest exploration alongside account-based flows.",
    ],
    lessonsLearned: [
      "Letting visitors try the core experience without signing up dramatically improves engagement.",
    ],
    githubUrl: "https://github.com/dandirayo/Quizzy",
    liveDemoUrl: "https://dandirayo.github.io/Quizzy/",
    links: [],
    featured: true,
    displayOrder: 5,
  },
  {
    id: "snackstation",
    slug: "snack-station-ngemil-on-duty",
    title: "Snack Station — Ngemil On Duty Self-Service Storefront",
    summary:
      "Self-contained Neo-Brutalist / retro-paper honesty-canteen storefront with 36 photographed snack items, category filters, search, and instant cart checkout.",
    category: "Video & Game",
    workType: "personal",
    year: "2026",
    type: "Interactive Web Storefront",
    visualLabel: "Live Snack Station screenshot",
    image: projectImages.snackStation,
    video: "",
    gallery: [
      galleryItem(
        projectImages.snackStation,
        "Snack Station Ngemil On Duty storefront screenshot",
        "Neo-Brutalist snack ordering interface with category filters, real product photos, quantity steppers, and live checkout total bar."
      ),
    ],
    context:
      "Created a fast, playful self-service snack ordering app ('Ngemil On Duty') tailored for office honesty canteens on mobile and desktop.",
    problem:
      "Manual honesty-canteen tallying causes calculation errors and slow checkout during busy office breaks.",
    solution:
      "Designed a bold Neo-Brutalist storefront with real product photography, instant category tabs, Mode Simple toggle, and a sticky real-time checkout total bar.",
    role: "UI/UX Designer & Frontend Developer",
    responsibilities: [
      "Neo-Brutalist retro-paper visual styling and micro-interactions",
      "36-item photographed snack catalog with search and category tabs",
      "Mobile-first quantity steppers and live total calculation",
      "Zero-dependency static deployment on GitHub Pages",
    ],
    tools: ["Neo-Brutalist UI", "HTML/CSS", "JavaScript", "Mobile-First"],
    results: [
      "Deployed a fast, zero-backend interactive storefront at dandirayo.github.io/SnackStation.",
      "Optimized for quick thumb-friendly ordering on both iOS and Android browsers.",
    ],
    lessonsLearned: [
      "Strong visual personality works best when paired with effortless utility like instant +/- steppers and a sticky total bar.",
    ],
    githubUrl: "https://github.com/dandirayo/SnackStation",
    liveDemoUrl: "https://dandirayo.github.io/SnackStation/",
    links: [],
    featured: false,
    displayOrder: 6,
  },
  {
    id: "peduli-donasi",
    slug: "peduli-donasi",
    title: "Peduli Donasi — Donation Application",
    summary:
      "End-to-end UI/UX case study and Laravel web platform for a donation flow that helps donors contribute goods to social foundations transparently.",
    category: "UI/UX Design",
    workType: "personal",
    year: "2023",
    type: "Thesis Project",
    visualLabel: "UI/UX case study & Laravel repo",
    image: placeholderImages.uiux,
    video: "",
    gallery: [
      galleryItem(
        placeholderImages.uiux,
        "Concept visual for Peduli Donasi",
        "UI/UX thesis project and Laravel web implementation connecting donors with verified social foundations."
      ),
    ],
    context:
      "Designed an end-to-end donation application for my Computer Science thesis at Bina Nusantara University to help donors contribute goods to social foundations in a simpler, more accessible way.",
    problem:
      "People who want to donate physical goods often face unclear donation flows, fragmented foundation information, and low transparency around validation status.",
    solution:
      "Created a user-friendly donation flow with accessible layouts, foundation discovery, social engagement touchpoints, and clearer status tracking for donated goods.",
    role: "End-to-End UI/UX Designer & Developer",
    responsibilities: [
      "User research & persona development",
      "Wireframing & high-fidelity prototyping",
      "Usability-focused interface design",
      "Web implementation with Laravel & Docker",
    ],
    tools: ["Figma", "Laravel", "UI Research", "Prototype", "Accessibility"],
    results: [
      "Completed end-to-end thesis product from user research through functional web repository.",
      "Clarified donation status and foundation information in the interface.",
    ],
    lessonsLearned: [
      "Donation products need trust signals and clear status feedback.",
      "Physical-good donation flows should reduce ambiguity before users commit to an action.",
    ],
    githubUrl: "https://github.com/dandirayo/peduli-donasi",
    liveDemoUrl: "",
    links: [],
    featured: false,
    displayOrder: 7,
  },
  {
    id: "android-paraphrasing-app",
    slug: "android-paraphrasing-app",
    title: "FRASA — Android Paraphrasing & Literacy Application",
    summary:
      "Bangkit Academy 2021 capstone project combining Android UI/UX design, usability testing, and TensorFlow extractive text summarization.",
    category: "UI/UX Design",
    workType: "intern",
    year: "2021",
    type: "Bangkit Academy / Kampus Merdeka",
    visualLabel: "Android UI/UX & Bangkit Capstone",
    image: placeholderImages.uiux,
    video: "",
    gallery: [
      galleryItem(
        placeholderImages.uiux,
        "Android UI/UX design concept for FRASA paraphrasing and literacy application",
        "Android UI/UX exploration and capstone architecture for FRASA (Bangkit 2021 Mobile Development Path)."
      ),
    ],
    certificateIds: ["bangkit-2021-md", "dicoding-jetpack-pro", "dicoding-android-fundamental"],
    context:
      "Conducted user research, Android UI/UX design, and Mobile Development collaboration for FRASA (Team Potato Tech), a Bangkit 2021 capstone app improving Indonesian reading literacy.",
    problem:
      "Users needed a simple Android reading and text-paraphrasing companion that adapts text length to reading retention without feeling intimidating.",
    solution:
      "Built wireframes and interactive prototypes aligned with Android design guidelines, refined flows through usability testing, and integrated with ML/Cloud backend services.",
    role: "Mobile Development Path & UI/UX Designer",
    responsibilities: [
      "User research and usability testing",
      "Android UI flow design and wireframes",
      "Interactive Figma prototype",
      "Android Kotlin / Jetpack collaboration with ML & Cloud peers",
    ],
    tools: ["Figma", "Kotlin", "Android Design Guidelines", "Usability Testing"],
    results: [
      "Graduated from Bangkit Academy 2021 Mobile Development Path with a working capstone repository.",
      "Completed 5 Dicoding Android developer certifications alongside the capstone.",
    ],
    lessonsLearned: [
      "Mobile reading and writing tools need low-friction input and clean, readable output states.",
      "Cross-disciplinary collaboration between Mobile, ML, and Cloud requires crisp API contracts.",
    ],
    githubUrl: "https://github.com/dandirayo/FRASA",
    liveDemoUrl: "",
    links: [
      { label: "Parafrasa Remark Repo", url: "https://github.com/dandirayo/Parafrasa_Remark" },
    ],
    featured: false,
    displayOrder: 8,
  },
  {
    id: "agate-game-prototype",
    slug: "agate-game-prototype",
    title: "Interactive Game Prototype & DenzGames Launcher",
    summary:
      "Prototype-focused game development from Agate Academy & Indienesia Game Festival, plus a .NET 8 WPF Windows launcher hosting 5 Unity games.",
    category: "Video & Game",
    workType: "intern",
    year: "2021 - 2026",
    type: "PT. Agate International & Personal",
    visualLabel: "Unity Game Prototype & WPF Launcher",
    image: placeholderImages.creative,
    video: "",
    gallery: [
      galleryItem(
        placeholderImages.creative,
        "Interactive game prototype and DenzGames Unity launcher visual",
        "Unity C# game prototypes developed during Agate Academy and packaged with the DenzGames .NET 8 WPF launcher."
      ),
    ],
    certificateIds: ["agate-completion-2022", "agate-score-2022", "indienesia-2022"],
    context:
      "Translated game concepts into design documents, Figma UI prototypes, and Unity C# interactive games during Agate Academy internship, later packaged with a custom .NET 8 WPF launcher (DenzGames).",
    problem:
      "Raw gameplay ideas needed to become testable prototypes with readable interfaces, clear character behavior, and an easy way to launch multiple Unity builds.",
    solution:
      "Designed interfaces and characters in Figma, documented game design specs, implemented mechanics in Unity C#, exhibited at Indienesia Game Festival, and built DenzGames WPF launcher.",
    role: "Game Programmer & Prototype Designer",
    responsibilities: [
      "Game concept documentation (GDD)",
      "Interface and character prototyping in Figma",
      "Unity implementation and C# scripting",
      "Playtesting, debugging, and festival exhibition",
      ".NET 8 WPF game launcher engineering (DenzGames)",
    ],
    tools: ["Unity", "C#", ".NET 8 WPF", "Figma", "Game Design Document"],
    results: [
      "Completed Agate Academy Independent Study in Game Development and exhibited at Indienesia Game Festival 2022.",
      "Built DenzGames, a Windows WPF launcher packaging 5 playable Unity game projects.",
    ],
    lessonsLearned: [
      "Prototype scope needs to be tight enough for fast playtesting iterations.",
      "Game UI decisions become clearer when tested inside an actual interaction loop.",
    ],
    githubUrl: "https://github.com/dandirayo/DenzGames",
    liveDemoUrl: "",
    links: [],
    featured: false,
    displayOrder: 9,
  },
  {
    id: "bni-l2-operations",
    slug: "technical-support-l2-operations",
    title: "Technical Support L2 Operations",
    summary:
      "Non-sensitive case study framing L2 support work: troubleshooting, escalation handling, patch testing, monitoring, and cross-team coordination.",
    category: "IT & Data",
    workType: "freelance",
    year: "2025 - Present",
    type: "PT. Bank Negara Indonesia",
    visualLabel: "Non-sensitive L2 operations study",
    image: placeholderImages.itData,
    video: "",
    gallery: [
      galleryItem(
        placeholderImages.itData,
        "Neutral IT data visual for L2 support operations",
        "Non-sensitive case study summarizing L2 troubleshooting, escalation, and patch validation workflows."
      ),
    ],
    context:
      "Supporting banking systems and applications through L2 troubleshooting, escalation handling, monitoring, and system testing.",
    problem:
      "Critical systems require fast issue analysis, reliable coordination, and careful patch validation without exposing sensitive operational data.",
    solution:
      "Handled escalated issues, collaborated with development teams and vendors, tested updates, monitored system performance, and documented ticket status.",
    role: "Technical Support L2",
    responsibilities: [
      "Troubleshooting banking applications",
      "Escalation handling from L1 support",
      "Patch and update testing",
      "Monitoring and ticket reporting",
      "Vendor and developer coordination",
    ],
    tools: ["Monitoring Tools", "Ticket Reports", "System Testing", "Incident Analysis"],
    results: [
      "Supported escalated issue handling and cross-team coordination in an L2 operations context.",
      "Maintained strict confidentiality while documenting repeatable operational practices.",
    ],
    lessonsLearned: [
      "Operational support work should be documented without exposing internal system details.",
      "Reliable incident handling depends on clear escalation, testing discipline, and concise status reporting.",
    ],
    githubUrl: "",
    liveDemoUrl: "",
    links: [],
    featured: false,
    displayOrder: 10,
  },
  {
    id: "data-analytics-g2academy",
    slug: "data-analytics-predictive-modeling",
    title: "Data Analytics & Predictive Modeling",
    summary:
      "Certified G2Academy Data Analyst program covering SQL data cleaning, exploratory analysis, Python scripting, predictive modeling, and Tableau visualization.",
    category: "IT & Data",
    workType: "personal",
    year: "Certified Program",
    type: "G2Academy (Pra-Kerja)",
    visualLabel: "SQL, Python & Tableau Analytics",
    image: placeholderImages.itData,
    video: "",
    gallery: [
      galleryItem(
        placeholderImages.itData,
        "Data analytics and predictive modeling workflow visual",
        "Data cleaning, exploratory analysis, Python predictive modeling, and Tableau dashboard project workflow."
      ),
    ],
    certificateIds: ["g2academy-data-analyst"],
    context:
      "Completed intensive Data Analyst training applying SQL data cleaning, exploratory data analysis, Python scripting, machine learning basics, and Tableau visualization.",
    problem:
      "Raw datasets need structured staging, analysis, and clear visualization before they can support meaningful business decisions.",
    solution:
      "Used SQL and Python to prepare and analyze data, then translated findings into clean visual dashboards and presentation-ready insights in Tableau.",
    role: "Data Analyst Trainee",
    responsibilities: [
      "SQL data cleaning and querying",
      "Exploratory data analysis (EDA)",
      "Python scripting and predictive modeling",
      "Tableau dashboard visualization",
    ],
    tools: ["SQL", "Python", "Machine Learning", "Tableau"],
    results: [
      "Earned the G2Academy Data Analyst Certificate.",
      "Built repeatable workflows from raw dataset preparation to executive dashboards.",
    ],
    lessonsLearned: [
      "Analysis is easier to trust when data cleaning decisions are transparently documented.",
      "Dashboards need a clear business question before charts become useful.",
    ],
    githubUrl: "",
    liveDemoUrl: "",
    links: [],
    featured: false,
    displayOrder: 11,
  },
  {
    id: "reycom-print-design",
    slug: "reycom-print-production-design",
    title: "Print Production & Warehouse Design",
    summary:
      "Production-oriented design work for print materials at PT. Reycom Document Solusi, supported by Excel-based warehouse data organization.",
    category: "Video & Game",
    workType: "intern",
    year: "2024",
    type: "PT. Reycom Document Solusi",
    visualLabel: "Print Layout & Warehouse Production",
    image: placeholderImages.creative,
    video: "",
    gallery: [
      galleryItem(
        placeholderImages.creative,
        "Print production and warehouse design workflow visual",
        "Print layout refinement (envelopes, folders, certificates, covers) and Excel warehouse data workflow at PT. Reycom Document Solusi."
      ),
    ],
    certificateIds: ["reycom-warehouse-2024"],
    context:
      "Designed and prepared envelope, map, certificate, case, and cover materials while organizing warehouse data in Excel during my internship at PT. Reycom Document Solusi.",
    problem:
      "Print production requires accurate layouting, consistent file preparation, and clean data organization to reduce production errors.",
    solution:
      "Refined designs for printing standards and organized supporting warehouse data for better operational clarity.",
    role: "Warehouse Design Intern",
    responsibilities: [
      "Print layouting for envelopes, folders, certificates, and covers",
      "Design refinement for print specifications",
      "Excel warehouse data organization",
      "Production accuracy checking",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Excel", "Print Production"],
    results: [
      "Completed Warehouse Design internship with verified certification.",
      "Connected visual print preparation with structured warehouse data organization.",
    ],
    lessonsLearned: [
      "Print work rewards careful file setup and bleed/alignment precision more than decorative complexity.",
      "Operational data organization reduces friction across production workflows.",
    ],
    githubUrl: "",
    liveDemoUrl: "",
    links: [],
    featured: false,
    displayOrder: 12,
  },
  {
    id: "rich-music-video",
    slug: "social-media-video-production",
    title: "Social Media Video Production",
    summary:
      "Short-form video production and editing work for music/event social media content, covering Sony A7 Mark II camera operation and post-production.",
    category: "Video & Game",
    workType: "freelance",
    year: "2024",
    type: "Rich Music Freelance",
    visualLabel: "Short-form video & social media",
    image: placeholderImages.creative,
    video: "",
    gallery: [
      galleryItem(
        placeholderImages.creative,
        "Creative visual for Rich Music social media video production",
        "Short-form event video production and Instagram post-production for Rich Music."
      ),
    ],
    context:
      "Produced and edited short-form music/event content for social media using camera production and post-production tools.",
    problem:
      "Social content needs to capture attention quickly while staying clean, rhythmic, and suitable for Instagram consumption.",
    solution:
      "Shot footage using a Sony A7 Mark II and edited compact social media outputs with Photoshop and CapCut.",
    role: "Videographer and Video Editor",
    responsibilities: [
      "Camera operation (Sony A7 Mark II)",
      "Event video production",
      "Short-form editing and pacing",
      "Social media export preparation",
    ],
    tools: ["Sony A7 Mark II", "Photoshop", "CapCut", "Instagram"],
    results: [
      "Produced short-form social media video assets across multiple Jabodetabek event locations.",
    ],
    lessonsLearned: [
      "Short-form edits need rhythm, clarity, and fast visual context within the first 2 seconds.",
    ],
    githubUrl: "",
    liveDemoUrl: "",
    links: [],
    featured: false,
    displayOrder: 13,
  },
];

export const certificates = [
  {
    id: "bangkit-2021-md",
    title: "Bangkit Academy 2021 — Mobile Development Path",
    issuer: "Google, GoTo & Traveloka (Kampus Merdeka)",
    year: "2021",
    category: "Mobile & Software",
    image: certificateImages.bangkit,
    summary: "Graduated from the national Bangkit 2021 Mobile Development track, building the FRASA capstone app.",
  },
  {
    id: "agate-completion-2022",
    title: "Studi Independen Pengembangan Game",
    issuer: "Agate Academy × Kampus Merdeka",
    year: "2022",
    category: "Game & Creative",
    image: certificateImages.agateCompletion,
    summary: "Certificate of Completion for Game Development Independent Study (Aug 2021 – Jan 2022).",
  },
  {
    id: "agate-score-2022",
    title: "Agate Academy 2022 — Evaluasi & Nilai",
    issuer: "PT. Agate International",
    year: "2022",
    category: "Game & Creative",
    image: certificateImages.agateScore,
    summary: "Official competency evaluation transcript covering game design, Unity programming, and production.",
  },
  {
    id: "indienesia-2022",
    title: "Indienesia Game Festival 2022 — Exhibition",
    issuer: "BGDC BINUS University",
    year: "2022",
    category: "Game & Creative",
    image: certificateImages.indienesia,
    summary: "Exhibited playable game prototype at Indienesia Game Festival 2022.",
  },
  {
    id: "kmmi-uiux-2022",
    title: "KMMI — UI/UX Designer (Sertifikat Kelulusan)",
    issuer: "Kemendikbudristek (KMMI)",
    year: "2022",
    category: "UI/UX Design",
    image: certificateImages.kmmiUiUx,
    summary: "Certified in PACT Analysis, website redesign, wireframing, interactive prototyping, and UX documentation.",
  },
  {
    id: "reycom-warehouse-2024",
    title: "Warehouse Design Internship",
    issuer: "PT. Reycom Document Solusi",
    year: "2024",
    category: "Design & Operations",
    image: certificateImages.reycomWarehouse,
    summary: "Completed print production layouting and Excel warehouse data organization internship.",
  },
  {
    id: "g2academy-data-analyst",
    title: "Data Analyst Certificate",
    issuer: "G2Academy (Pra-Kerja)",
    year: "2023",
    category: "IT & Data",
    image: certificateImages.g2DataAnalyst,
    summary: "SQL data cleaning, exploratory data analysis, Python machine learning basics, and Tableau dashboards.",
  },
  {
    id: "coursenet-java-oop",
    title: "Java Object-Oriented Programming (OOP)",
    issuer: "Course-Net (Pra-Kerja)",
    year: "2023",
    category: "Mobile & Software",
    image: certificateImages.javaOop,
    summary: "Java OOP fundamentals covering wrapper classes, collections, inheritance, and polymorphism.",
  },
  {
    id: "dicoding-jetpack-pro",
    title: "Belajar Android Jetpack Pro",
    issuer: "Dicoding Indonesia",
    year: "2021",
    category: "Mobile & Software",
    image: certificateImages.dicodingJetpack,
    summary: "Architecture components, LiveData, ViewModel, Repository pattern, and automated Android testing.",
  },
  {
    id: "dicoding-android-fundamental",
    title: "Belajar Fundamental Aplikasi Android",
    issuer: "Dicoding Indonesia",
    year: "2021",
    category: "Mobile & Software",
    image: certificateImages.dicodingFundamental,
    summary: "Networking, background processing, local storage, navigation, and UI state management in Android.",
  },
  {
    id: "dicoding-android-pemula",
    title: "Belajar Membuat Aplikasi Android untuk Pemula",
    issuer: "Dicoding Indonesia",
    year: "2021",
    category: "Mobile & Software",
    image: certificateImages.dicodingPemula,
    summary: "Activity lifecycle, Intent navigation, RecyclerView, and Android UI layouts.",
  },
  {
    id: "dicoding-solid",
    title: "Belajar Prinsip Pemrograman SOLID",
    issuer: "Dicoding Indonesia",
    year: "2021",
    category: "Mobile & Software",
    image: certificateImages.dicodingSolid,
    summary: "Clean object-oriented architecture and SOLID software design principles.",
  },
  {
    id: "dicoding-kotlin",
    title: "Memulai Pemrograman dengan Kotlin",
    issuer: "Dicoding Indonesia",
    year: "2021",
    category: "Mobile & Software",
    image: certificateImages.dicodingKotlin,
    summary: "Kotlin fundamentals, functional programming, coroutines, and OOP.",
  },
];

export const skillGroups = [
  {
    title: "UI/UX Design & Prototyping",
    level: "Project & Certified Experience",
    usage:
      "Used for research, PACT analysis, wireframes, high-fidelity prototypes, editorial web interfaces, and portfolio case studies.",
    tools: "Figma, Canva, Adobe Photoshop, Adobe Illustrator",
  },
  {
    title: "IT Support, Infrastructure & Web Engineering",
    level: "Professional Experience",
    usage:
      "Used in L2 banking support, escalation handling, monitoring, patch testing, and building operational web applications.",
    tools: "React, Next.js, TypeScript, Node.js, ASP.NET Core, Docker, L2 Support",
  },
  {
    title: "Game Development & Programming",
    level: "Internship / Prototype Experience",
    usage:
      "Used for Unity prototypes, C# scripting, game concept documentation, Windows WPF launchers, and Android Kotlin apps.",
    tools: "Unity, C#, .NET WPF, Kotlin, Java OOP, HTML, CSS, JavaScript",
  },
  {
    title: "Data Analytics & Multimedia",
    level: "Certified / Production Experience",
    usage:
      "Used for SQL data cleaning, Python analysis, Tableau dashboards, Excel organization, and short-form video production.",
    tools: "SQL, Python, Machine Learning, Tableau, Excel, Premiere Pro, CapCut",
  },
];

export const timeline = [
  {
    period: "Jul 2025 - Present",
    title: "Technical Support L2",
    org: "PT. Bank Negara Indonesia",
    description:
      "Troubleshooting banking systems, handling L1 escalations, testing patches/updates, monitoring performance, and reporting ticket status.",
  },
  {
    period: "Aug 2024 - Nov 2024",
    title: "Warehouse Design Intern",
    org: "PT. Reycom Document Solusi",
    description:
      "Prepared print layouts (envelopes, folders, certificates, covers) and organized warehouse data in Excel with production accuracy.",
  },
  {
    period: "May 2024 - Jun 2024",
    title: "Videographer and Video Editor",
    org: "Rich Music",
    description:
      "Shot and edited short-form music/event visual content using Sony A7 Mark II, Photoshop, and CapCut for social media.",
  },
  {
    period: "Sep 2021 - Jan 2022",
    title: "Game Programmer Intern",
    org: "PT. Agate International",
    description:
      "Created game concepts, Figma prototypes, Unity implementations, and C# scripts with playtesting and debugging.",
  },
  {
    period: "Feb 2021 - Jun 2021",
    title: "Mobile Development Path Intern",
    org: "Bangkit Academy / Kampus Merdeka",
    description:
      "Conducted user research, usability testing, and Android UI/UX prototyping using Figma alongside Kotlin Android development.",
  },
];

export const portfolioData = {
  profile,
  expertise,
  projects,
  certificates,
  skillGroups,
  timeline,
};
