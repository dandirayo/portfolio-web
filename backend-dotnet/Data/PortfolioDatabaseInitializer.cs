using System.Text.Json;
using backend_dotnet.Models;
using backend_dotnet.Options;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace backend_dotnet.Data
{
    public static class PortfolioDatabaseInitializer
    {
        public static async Task InitializeAsync(IServiceProvider services, ILogger logger)
        {
            using var scope = services.CreateScope();
            var options = scope.ServiceProvider.GetRequiredService<IOptions<PortfolioDatabaseOptions>>().Value;

            if (!options.AutoInitialize)
            {
                return;
            }

            try
            {
                var context = scope.ServiceProvider.GetRequiredService<PortfolioDbContext>();
                await context.Database.EnsureCreatedAsync();
                await SeedAsync(context);
            }
            catch (Exception exception)
            {
                logger.LogWarning(
                    exception,
                    "Portfolio database could not be initialized. Start XAMPP MySQL/MariaDB or import backend-dotnet/database/portfolio_web.sql.");
            }
        }

        private static async Task SeedAsync(PortfolioDbContext context)
        {
            if (!await context.PortfolioProfiles.AnyAsync())
            {
                context.PortfolioProfiles.Add(new PortfolioProfile
                {
                    Name = "Dandi Prayogatama",
                    Title = "Full-Stack Developer | Technical Support L2 | Creative Technologist",
                    Headline = "I engineer full-stack digital products and maintain reliable technical systems.",
                    Subheadline = "Building end-to-end web applications, operational tools, interactive games, and dependable IT systems from interface to backend and deployment.",
                    Location = "Jakarta, Indonesia",
                    Email = "dandi@gmail.com",
                    Phone = "0815-9933-123",
                    Linkedin = "https://linkedin.com/in/dandirayo",
                    Github = "https://github.com/dandirayo",
                    PortfolioNode = "dandirayo.art",
                    CvUrl = "/cv-dandi-prayogatama.pdf",
                    ImageUrl = "/media/placeholders/profile-placeholder.webp",
                });
            }

            if (!await context.ExpertiseItems.AnyAsync())
            {
                context.ExpertiseItems.AddRange(
                    new ExpertiseItem
                    {
                        SortOrder = 1,
                        Title = "Full-Stack Web & App Development",
                        Eyebrow = "End-to-End Engineering",
                        Description = "Designing and developing complete web applications from responsive frontends to APIs, SQL databases, and self-hosted Docker deployments.",
                        ToolsJson = JsonArray("React / Next.js", "Node.js / .NET", "Laravel / SQL", "Docker"),
                    },
                    new ExpertiseItem
                    {
                        SortOrder = 2,
                        Title = "IT Systems & Technical Support",
                        Eyebrow = "L2 Operations & Web Engineering",
                        Description = "Resolving escalated issues, supporting critical applications, building operational web tools, testing patches, and monitoring system reliability.",
                        ToolsJson = JsonArray("Troubleshooting", "React / Next.js", "SQL / Data", "System Testing"),
                    },
                    new ExpertiseItem
                    {
                        SortOrder = 3,
                        Title = "Multimedia & Game Development",
                        Eyebrow = "Visual + Interactive",
                        Description = "Creating interactive web apps, game prototypes, visual assets, video edits, and social media content with a practical production mindset.",
                        ToolsJson = JsonArray("Unity", "C#", "Adobe Creative Suite", "CapCut"),
                    });
            }

            if (!await context.PortfolioProjects.AnyAsync())
            {
                context.PortfolioProjects.AddRange(
                    new PortfolioProject
                    {
                        SortOrder = 1,
                        DisplayOrder = 1,
                        ProjectId = "occasio-wedding",
                        Slug = "occasio-digital-wedding",
                        Title = "Occasio — Digital Wedding Invitation Platform",
                        Category = "Full-Stack Development",
                        Year = "2026",
                        Type = "Personal Product & Web Platform",
                        Summary = "Editorial digital wedding invitation platform featuring customizable event invitations, guest RSVP management, and a self-hosted admin dashboard.",
                        VisualLabel = "Live GitHub Pages screenshot",
                        ImageUrl = "/media/projects/digital-web-wedding.png",
                        GalleryJson = JsonGallery(("image", "/media/projects/digital-web-wedding.png", "Occasio Digital Wedding Platform homepage screenshot", "Live editorial storefront showcasing wedding templates, interactive invitation previews, and consultation flows.")),
                        Context = "Built Occasio as an end-to-end digital wedding invitation platform combining a warm editorial public showcase with a full self-hosted Next.js + SQLite admin dashboard.",
                        Problem = "Many digital invitation templates feel cluttered, generic, or overly dependent on third-party SaaS lock-in, making customization and guest RSVP management cumbersome.",
                        Solution = "Crafted a calm editorial design system with serif typography, curated invitation previews, and a self-hosted invitation builder backed by SQLite and Docker.",
                        Role = "Full-Stack Developer & UI/UX Designer",
                        ResponsibilitiesJson = JsonArray("Editorial visual direction and landing page design", "Invitation template system and live preview experience", "Admin dashboard and guest RSVP management", "Self-hosted Next.js 16 + Node.js SQLite architecture", "GitHub Pages static showcase deployment"),
                        ToolsJson = JsonArray("Next.js 16", "SQLite", "Editorial UI", "Docker", "GitHub Pages"),
                        ResultsJson = JsonArray("Published a live public showcase at dandirayo.github.io/Digital-Web-Wedding.", "Delivered a complete self-hosted wedding invitation and admin platform without external cloud lock-in."),
                        LessonsLearnedJson = JsonArray("Restrained typography and generous whitespace elevate emotional products like wedding invitations.", "Separating the public showcase from the self-hosted admin makes deployment flexible and reliable."),
                        GithubUrl = "https://github.com/dandirayo/Digital-Web-Wedding",
                        LiveDemoUrl = "https://dandirayo.github.io/Digital-Web-Wedding/",
                        LinksJson = JsonLinks(),
                        Featured = true,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 2,
                        DisplayOrder = 2,
                        ProjectId = "idola-one",
                        Slug = "idola-one-operational-pos",
                        Title = "Idola One — Multi-Business Operational & POS Web App",
                        Category = "IT & Data",
                        Year = "2026",
                        Type = "Web Operational & POS System",
                        Summary = "Multi-business laundry operational & POS web application with role-based Owner and Staff dashboards, order tracking, inventory alerts, cashflow, and shift management.",
                        VisualLabel = "Live Owner Dashboard screenshot",
                        ImageUrl = "/media/projects/idola-one-dashboard.png",
                        GalleryJson = JsonGallery(
                            ("image", "/media/projects/idola-one-dashboard.png", "Idola One Owner Dashboard screenshot", "Role-based Owner dashboard displaying daily order KPIs, revenue summary, low-stock alerts, order activity chart, and action items."),
                            ("image", "/media/projects/idola-one-signin.png", "Idola One role switcher sign-in screen", "Preview sign-in screen allowing instant switching between Owner, Cashier, Washing, and Ironing operational roles.")),
                        Context = "Designed and engineered Idola One to replace legacy mobile/admin laundry workflows with a unified, browser-accessible multi-business operational and POS platform.",
                        Problem = "Small service businesses struggle with fragmented order tracking, unpaid invoice visibility, staff shift attendance, and low-stock monitoring across outlets.",
                        Solution = "Built a React 19 + Vite + Tailwind CSS web application with distinct Owner and Staff role views, flexible kilo/unit order flows, cashbook tracking, and CSV reporting.",
                        Role = "Product Designer & Frontend Engineer",
                        ResponsibilitiesJson = JsonArray("Role-based UX architecture for Owner and Staff workflows", "KPI dashboard, order pipeline, and payment tracking UI", "Inventory alert, shift schedule, attendance, and cashbook modules", "Responsive interface built with React 19, TypeScript, and Tailwind v4", "Interactive preview deployment on GitHub Pages"),
                        ToolsJson = JsonArray("React 19", "TypeScript", "Vite", "Tailwind CSS", "POS Workflow"),
                        ResultsJson = JsonArray("Shipped an interactive multi-role web preview accessible directly via GitHub Pages.", "Consolidated 15+ operational modules into one clean, scannable interface."),
                        LessonsLearnedJson = JsonArray("Operational dashboards should surface urgent actions (unpaid orders, low stock) above the fold.", "Role-switching preview mode makes stakeholder testing dramatically faster before backend rollout."),
                        GithubUrl = "https://github.com/dandirayo/Idola-One",
                        LiveDemoUrl = "https://dandirayo.github.io/Idola-One/",
                        LinksJson = JsonLinks(),
                        Featured = true,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 3,
                        DisplayOrder = 3,
                        ProjectId = "nextkerja",
                        Slug = "nextkerja-enterprise-ats",
                        Title = "NextKerja — Enterprise ATS & Resume Library",
                        Category = "IT & Data",
                        Year = "2026",
                        Type = "B2B Enterprise Web App",
                        Summary = "Offline-first B2B enterprise Applicant Tracking System and Resume Library with dual themes, bilingual ID/EN support, stage filters, CSV import, and recruitment analytics.",
                        VisualLabel = "Live ATS Dashboard screenshot",
                        ImageUrl = "/media/projects/nextkerja-dashboard.png",
                        GalleryJson = JsonGallery(("image", "/media/projects/nextkerja-dashboard.png", "NextKerja Enterprise ATS candidate dashboard screenshot", "Populated candidate pipeline showing stage counters, candidate scoring badges, search/filter controls, and bilingual ID/EN interface.")),
                        Context = "Built NextKerja as a standalone, offline-first recruitment management suite for consultants managing high-volume candidate pipelines and resume libraries.",
                        Problem = "Recruitment consultants often juggle spreadsheets and disconnected tools for candidate screening, interview scheduling, offer letters, and 90-day placement guarantees.",
                        Solution = "Created an enterprise-grade ATS web app featuring resizable navigation, Kanban/table candidate views, CSV import/export, bilingual switching, and sample-data onboarding.",
                        Role = "Full-Stack Developer & UI Architect",
                        ResponsibilitiesJson = JsonArray("Information architecture for multi-stage recruitment pipelines", "Candidate table, stage counters, scoring, and CSV import workflows", "Dual-theme and bilingual (Indonesian / English) UI system", "Offline-first local persistence with Node.js companion server", "GitHub Pages live demo deployment"),
                        ToolsJson = JsonArray("JavaScript", "Node.js", "Offline-First ATS", "Bilingual ID/EN", "CSV"),
                        ResultsJson = JsonArray("Deployed a live, zero-setup interactive ATS preview at dandirayo.github.io/NextKerja.", "Included one-click sample candidate loading so evaluators can test the full pipeline immediately."),
                        LessonsLearnedJson = JsonArray("Dense enterprise tables remain readable when stage filters, score badges, and spacing follow strict visual hierarchy.", "One-click demo data removes friction during portfolio and client walkthroughs."),
                        GithubUrl = "https://github.com/dandirayo/NextKerja",
                        LiveDemoUrl = "https://dandirayo.github.io/NextKerja/",
                        LinksJson = JsonLinks(),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 4,
                        DisplayOrder = 4,
                        ProjectId = "liebe-b2b",
                        Slug = "liebe-pyrus-b2b-catalog",
                        Title = "Liebe Pyrus — Corporate Merchandise & B2B Catalog",
                        Category = "Full-Stack Development",
                        Year = "2026",
                        Type = "B2B Company Profile & Catalog",
                        Summary = "Corporate merchandise and custom souvenir B2B showcase featuring a 3-layer digital product catalog, seminar kit packages, quality standards, and inquiry workflows.",
                        VisualLabel = "Live B2B Landing Page screenshot",
                        ImageUrl = "/media/projects/liebe-b2b.png",
                        GalleryJson = JsonGallery(("image", "/media/projects/liebe-b2b.png", "Liebe Pyrus Indonesia B2B merchandise homepage screenshot", "Cream-and-gold B2B landing page highlighting corporate merchandise categories, popular products, and inquiry CTAs.")),
                        Context = "Designed and developed a B2B company profile and digital product catalog for PT Liebe Pyrus Indonesia, a corporate merchandise and custom seminar kit supplier.",
                        Problem = "Corporate procurement teams need fast access to MOQ clarity, product categories, in-house printing capabilities, and direct quotation channels.",
                        Solution = "Structured a warm, high-trust B2B storefront with popular product cards, 3-layer catalog browsing, seminar kit highlights, and streamlined consultation CTAs.",
                        Role = "Web Designer & Frontend Developer",
                        ResponsibilitiesJson = JsonArray("B2B visual identity and conversion-focused landing layout", "3-layer product catalog structure and seminar kit showcase", "Lead generation CTAs and mobile-responsive browsing", "Static deployment via GitHub Pages"),
                        ToolsJson = JsonArray("HTML/CSS", "JavaScript", "B2B UX", "Catalog Architecture"),
                        ResultsJson = JsonArray("Launched a live B2B showcase at dandirayo.github.io/Liebe-B2B.", "Aligned product presentation with corporate procurement decision criteria."),
                        LessonsLearnedJson = JsonArray("B2B landing pages convert best when credibility signals, production capability, and popular SKUs appear immediately."),
                        GithubUrl = "https://github.com/dandirayo/Liebe-B2B",
                        LiveDemoUrl = "https://dandirayo.github.io/Liebe-B2B/",
                        LinksJson = JsonLinks(),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 5,
                        DisplayOrder = 5,
                        ProjectId = "quizzy",
                        Slug = "quizzy-personality-games",
                        Title = "Quizzy — Personality Test, Mini Games & Blind Chat",
                        Category = "Video & Game",
                        Year = "2026",
                        Type = "Interactive Web App",
                        Summary = "Interactive web platform combining personality assessments (MBTI, Big Five, RIASEC, Attachment Style), mini games, shareable profile cards, and blind chat.",
                        VisualLabel = "Live Quizzy App screenshot",
                        ImageUrl = "/media/projects/quizzy.png",
                        GalleryJson = JsonGallery(("image", "/media/projects/quizzy.png", "Quizzy dark-mode homepage screenshot", "Dark-mode interactive hub presenting personality quizzes, mini games, blind chat, and guest try-now mode.")),
                        Context = "Built Quizzy as a playful social-discovery web application where users explore concise personality tests, play lightweight mini games, and generate profile cards.",
                        Problem = "Online personality tests are often bloated with ads and require forced sign-ups before users can experience any value.",
                        Solution = "Designed a crisp dark-mode React 19 + Vite application with instant guest demo mode ('Coba tanpa akun'), structured quiz modules, and containerized Nginx delivery.",
                        Role = "Creative Technologist & Frontend Developer",
                        ResponsibilitiesJson = JsonArray("Interactive quiz UX and dark-mode visual design", "Mini games, profile card, and local demo-mode experience", "React 19 + Vite build and Docker Nginx deployment setup", "GitHub Pages public demo deployment"),
                        ToolsJson = JsonArray("React 19", "Vite", "Interactive UX", "Docker Nginx"),
                        ResultsJson = JsonArray("Published a live interactive web app at dandirayo.github.io/Quizzy.", "Enabled frictionless guest exploration alongside account-based flows."),
                        LessonsLearnedJson = JsonArray("Letting visitors try the core experience without signing up dramatically improves engagement."),
                        GithubUrl = "https://github.com/dandirayo/Quizzy",
                        LiveDemoUrl = "https://dandirayo.github.io/Quizzy/",
                        LinksJson = JsonLinks(),
                        Featured = true,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 6,
                        DisplayOrder = 6,
                        ProjectId = "snackstation",
                        Slug = "snack-station-ngemil-on-duty",
                        Title = "Snack Station — Ngemil On Duty Self-Service Storefront",
                        Category = "Video & Game",
                        Year = "2026",
                        Type = "Interactive Web Storefront",
                        Summary = "Self-contained Neo-Brutalist / retro-paper honesty-canteen storefront with 36 photographed snack items, category filters, search, and instant cart checkout.",
                        VisualLabel = "Live Snack Station screenshot",
                        ImageUrl = "/media/projects/snackstation.png",
                        GalleryJson = JsonGallery(("image", "/media/projects/snackstation.png", "Snack Station Ngemil On Duty storefront screenshot", "Neo-Brutalist snack ordering interface with category filters, real product photos, quantity steppers, and live checkout total bar.")),
                        Context = "Created a fast, playful self-service snack ordering app ('Ngemil On Duty') tailored for office honesty canteens on mobile and desktop.",
                        Problem = "Manual honesty-canteen tallying causes calculation errors and slow checkout during busy office breaks.",
                        Solution = "Designed a bold Neo-Brutalist storefront with real product photography, instant category tabs, Mode Simple toggle, and a sticky real-time checkout total bar.",
                        Role = "UI/UX Designer & Frontend Developer",
                        ResponsibilitiesJson = JsonArray("Neo-Brutalist retro-paper visual styling and micro-interactions", "36-item photographed snack catalog with search and category tabs", "Mobile-first quantity steppers and live total calculation", "Zero-dependency static deployment on GitHub Pages"),
                        ToolsJson = JsonArray("Neo-Brutalist UI", "HTML/CSS", "JavaScript", "Mobile-First"),
                        ResultsJson = JsonArray("Deployed a fast, zero-backend interactive storefront at dandirayo.github.io/SnackStation.", "Optimized for quick thumb-friendly ordering on both iOS and Android browsers."),
                        LessonsLearnedJson = JsonArray("Strong visual personality works best when paired with effortless utility like instant +/- steppers and a sticky total bar."),
                        GithubUrl = "https://github.com/dandirayo/SnackStation",
                        LiveDemoUrl = "https://dandirayo.github.io/SnackStation/",
                        LinksJson = JsonLinks(),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 7,
                        DisplayOrder = 7,
                        ProjectId = "malaysia-college-reg",
                        Slug = "topalumniglobal-malaysia-college",
                        Title = "TopAlumniGlobal — Malaysia Study Consulting Platform",
                        Category = "Full-Stack Development",
                        Year = "2025 - 2026",
                        Type = "Freelance Web Platform",
                        Summary = "Full-stack education consulting platform helping Indonesian students explore Malaysian universities, accommodation guidance, student activities, and consultation registration.",
                        VisualLabel = "Full-Stack Consulting Platform",
                        ImageUrl = "/media/placeholders/project-uiux.webp",
                        GalleryJson = JsonGallery(("image", "/media/placeholders/project-uiux.webp", "TopAlumniGlobal Malaysia university consulting web platform", "Full-stack Node.js + PostgreSQL + Docker education consulting platform for Indonesian students studying in Malaysia.")),
                        Context = "Developed TopAlumniGlobal (MalaysiaCollegeReg) as a freelance full-stack web platform presenting Malaysian university options, student accommodation guidance, activity galleries, and consultation workflows.",
                        Problem = "Prospective Indonesian students and parents needed one trustworthy portal to compare Malaysian campuses, accommodation options, and direct registration consultations.",
                        Solution = "Built an end-to-end web application with structured university pages, student gallery, consultation forms, PostgreSQL backend, security tests, and Docker WSL2 / GitHub Pages deployment.",
                        Role = "Full-Stack Developer (Freelance)",
                        ResponsibilitiesJson = JsonArray("End-to-end frontend and Node.js backend architecture", "PostgreSQL database integration and security testing", "University directory, accommodation guide, and consultation flows", "Docker deployment and GitHub Pages publishing"),
                        ToolsJson = JsonArray("Node.js", "PostgreSQL", "Docker", "JavaScript", "GitHub Pages"),
                        ResultsJson = JsonArray("Delivered a complete freelance education consulting platform with automated security checks.", "Streamlined university discovery and student consultation pathways into one web experience."),
                        LessonsLearnedJson = JsonArray("Information-heavy education portals need clear section hierarchy so parents and students can find guidance quickly."),
                        GithubUrl = "https://github.com/dandirayo/MalaysiaCollegeReg",
                        LiveDemoUrl = "https://dandirayo.github.io/MalaysiaCollegeReg/",
                        LinksJson = JsonLinks(),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 8,
                        DisplayOrder = 8,
                        ProjectId = "peduli-donasi",
                        Slug = "peduli-donasi",
                        Title = "Peduli Donasi — Goods Donation Web Platform",
                        Category = "Full-Stack Development",
                        Year = "2023 - 2026",
                        Type = "Thesis & Full-Stack Project",
                        Summary = "Full-stack Laravel web platform and thesis project for a goods donation flow that connects donors with social foundations transparently.",
                        VisualLabel = "Full-Stack Laravel Web Platform",
                        ImageUrl = "/media/placeholders/project-uiux.webp",
                        GalleryJson = JsonGallery(("image", "/media/placeholders/project-uiux.webp", "Peduli Donasi full-stack web platform", "Full-stack thesis project built with Laravel and Docker connecting donors with verified social foundations.")),
                        Context = "Developed Peduli Donasi end-to-end for my Computer Science thesis at Bina Nusantara University to help donors contribute physical goods to social foundations transparently.",
                        Problem = "People who want to donate physical goods often face unclear donation flows, fragmented foundation information, and low transparency around validation status.",
                        Solution = "Built a full-stack Laravel web application with accessible layouts, foundation discovery, donation submission workflows, and clearer status tracking for donated goods.",
                        Role = "Full-Stack Developer",
                        ResponsibilitiesJson = JsonArray("End-to-end system design, database modeling, and Laravel implementation", "Responsive web interface and donor-foundation workflows", "Foundation catalog, campaign pages, and donation status tracking", "Docker PHP-FPM packaging and GitHub Pages showcase setup"),
                        ToolsJson = JsonArray("Laravel", "PHP", "MySQL", "Docker", "Full-Stack Web"),
                        ResultsJson = JsonArray("Completed end-to-end thesis application from architecture through working Laravel web platform.", "Clarified donation status and foundation information across the full donor journey."),
                        LessonsLearnedJson = JsonArray("Donation products need trust signals and clear status feedback.", "Physical-good donation flows should reduce ambiguity before users commit to an action."),
                        GithubUrl = "https://github.com/dandirayo/peduli-donasi",
                        LiveDemoUrl = "https://dandirayo.github.io/peduli-donasi/",
                        LinksJson = JsonLinks(),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 9,
                        DisplayOrder = 9,
                        ProjectId = "android-paraphrasing-app",
                        Slug = "android-paraphrasing-app",
                        Title = "FRASA (Parafrasa Remark) — Reading & Paraphrasing App",
                        Category = "Full-Stack Development",
                        Year = "2021 - 2026",
                        Type = "Bangkit Academy / Kampus Merdeka",
                        Summary = "Bangkit Academy 2021 capstone and full-stack remake combining Android Kotlin app, TensorFlow extractive text summarization, and web demo.",
                        VisualLabel = "Bangkit Capstone & Parafrasa Remake",
                        ImageUrl = "/media/placeholders/project-uiux.webp",
                        GalleryJson = JsonGallery(("image", "/media/placeholders/project-uiux.webp", "FRASA / Parafrasa Remark full-stack reading and text summarization application", "Bangkit 2021 Mobile Development capstone and Parafrasa_Remark remake combining Android, TensorFlow summarization, and web demo.")),
                        Context = "Built FRASA (Team Potato Tech) during Bangkit 2021 Mobile Development Path and refreshed it in Parafrasa_Remark, helping Indonesian readers adjust text length and summarize articles with TensorFlow.",
                        Problem = "Users needed a simple reading and text-paraphrasing companion that adapts text length to reading retention without feeling intimidating.",
                        Solution = "Developed the Android client, API integration, and refreshed web/Docker services in Parafrasa_Remark backed by TensorFlow extractive summarization.",
                        Role = "Mobile & Full-Stack Developer (Bangkit Cohort)",
                        ResponsibilitiesJson = JsonArray("Android Kotlin / Jetpack app development and interface implementation", "Integration with ML summarization and backend database APIs", "Full repository remake (Parafrasa_Remark) with Docker & web demo", "Usability testing and cross-track collaboration with ML & Cloud peers"),
                        ToolsJson = JsonArray("Kotlin", "Android", "Python / TensorFlow", "Docker", "Full-Stack"),
                        ResultsJson = JsonArray("Graduated from Bangkit Academy 2021 Mobile Development Path with a working capstone.", "Refactored and modernized the project in Parafrasa_Remark for clean local and web deployment."),
                        LessonsLearnedJson = JsonArray("Reading and writing tools need low-friction input and clean, readable output states.", "Cross-disciplinary collaboration between Mobile, ML, and Cloud requires crisp API contracts."),
                        GithubUrl = "https://github.com/dandirayo/Parafrasa_Remark",
                        LiveDemoUrl = "https://dandirayo.github.io/Parafrasa_Remark/",
                        LinksJson = JsonLinks(("FRASA Original Capstone Repo", "https://github.com/dandirayo/FRASA")),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 10,
                        DisplayOrder = 10,
                        ProjectId = "agate-game-prototype",
                        Slug = "agate-game-prototype",
                        Title = "Inertia Showdown — Unity Game & DenzGames Launcher",
                        Category = "Video & Game",
                        Year = "2021 - 2026",
                        Type = "PT. Agate International & Potato Production",
                        Summary = "Published 2D pixel-art story & action Unity game (Inertia Showdown on itch.io) built during Agate Academy & Indienesia Game Festival, plus a .NET 8 WPF launcher.",
                        VisualLabel = "Inertia Showdown Gameplay (itch.io)",
                        ImageUrl = "/media/projects/inertia-showdown-gameplay.png",
                        GalleryJson = JsonGallery(
                            ("image", "/media/projects/inertia-showdown-gameplay.png", "Inertia Showdown pixel-art gameplay screenshot showing ACT 1 Chapter 1 dialogue with Ezra", "In-game pixel-art kitchen scene from Inertia Showdown (ACT 1: Chapter 1) featuring quest tracker and character dialogue system."),
                            ("image", "/media/projects/inertia-showdown.png", "Inertia Showdown official itch.io release page by Potato Production", "Published game page on itch.io showcasing competition achievements, trailer, download package, and team credits.")),
                        Context = "Developed and published Inertia Showdown with Potato Production during Agate Academy (Kampus Merdeka) and exhibited at Indienesia Game Festival 2022, alongside building the DenzGames .NET 8 WPF Windows launcher for 5 Unity games.",
                        Problem = "Raw gameplay ideas needed to become a complete, playable story-driven game with readable dialogue UI, quest progression, and a seamless Windows launcher.",
                        Solution = "Implemented core gameplay, dialogue/quest UI, and C# systems in Unity, published the playable build on itch.io, and engineered a custom .NET 8 WPF launcher.",
                        Role = "Game Programmer & Full-Stack Game Developer",
                        ResponsibilitiesJson = JsonArray("Unity C# gameplay programming, quest logic, and dialogue UI systems", "Game concept documentation (GDD) and interactive prototyping", "Playtesting, debugging, itch.io release, and festival exhibition", ".NET 8 WPF Windows launcher engineering (DenzGames)"),
                        ToolsJson = JsonArray("Unity", "C#", ".NET 8 WPF", "itch.io", "Game Design Document"),
                        ResultsJson = JsonArray("Published Inertia Showdown publicly on itch.io (potatoprod.itch.io/inertia-showdown) and exhibited at Indienesia Game Festival 2022.", "Completed Agate Academy Independent Study in Game Development and packaged 5 Unity projects in DenzGames."),
                        LessonsLearnedJson = JsonArray("Tight scope and early playtesting make story-driven indie games far more polished.", "Game UI decisions become clearer when tested inside an actual gameplay loop."),
                        GithubUrl = "https://github.com/dandirayo/DenzGames",
                        LiveDemoUrl = "https://potatoprod.itch.io/inertia-showdown",
                        LinksJson = JsonLinks(),
                        Featured = true,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 10,
                        DisplayOrder = 10,
                        ProjectId = "bni-l2-operations",
                        Slug = "technical-support-l2-operations",
                        Title = "Technical Support L2 Operations",
                        Category = "IT & Data",
                        Year = "2025 - Present",
                        Type = "PT. Bank Negara Indonesia",
                        Summary = "Non-sensitive case study framing L2 support work: troubleshooting, escalation handling, patch testing, monitoring, and cross-team coordination.",
                        VisualLabel = "Non-sensitive L2 operations study",
                        ImageUrl = "/media/placeholders/project-it-data.webp",
                        GalleryJson = JsonGallery(("image", "/media/placeholders/project-it-data.webp", "Neutral IT data visual for L2 support operations", "Non-sensitive case study summarizing L2 troubleshooting, escalation, and patch validation workflows.")),
                        Context = "Supporting banking systems and applications through L2 troubleshooting, escalation handling, monitoring, and system testing.",
                        Problem = "Critical systems require fast issue analysis, reliable coordination, and careful patch validation without exposing sensitive operational data.",
                        Solution = "Handled escalated issues, collaborated with development teams and vendors, tested updates, monitored system performance, and documented ticket status.",
                        Role = "Technical Support L2",
                        ResponsibilitiesJson = JsonArray("Troubleshooting banking applications", "Escalation handling from L1 support", "Patch and update testing", "Monitoring and ticket reporting", "Vendor and developer coordination"),
                        ToolsJson = JsonArray("Monitoring Tools", "Ticket Reports", "System Testing", "Incident Analysis"),
                        ResultsJson = JsonArray("Supported escalated issue handling and cross-team coordination in an L2 operations context.", "Maintained strict confidentiality while documenting repeatable operational practices."),
                        LessonsLearnedJson = JsonArray("Operational support work should be documented without exposing internal system details.", "Reliable incident handling depends on clear escalation, testing discipline, and concise status reporting."),
                        LinksJson = JsonLinks(),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 11,
                        DisplayOrder = 11,
                        ProjectId = "data-analytics-g2academy",
                        Slug = "data-analytics-predictive-modeling",
                        Title = "Data Analytics & Predictive Modeling",
                        Category = "IT & Data",
                        Year = "Certified Program",
                        Type = "G2Academy (Pra-Kerja)",
                        Summary = "Certified G2Academy Data Analyst program covering SQL data cleaning, exploratory analysis, Python scripting, predictive modeling, and Tableau visualization.",
                        VisualLabel = "SQL, Python & Tableau Analytics",
                        ImageUrl = "/media/placeholders/project-it-data.webp",
                        GalleryJson = JsonGallery(("image", "/media/placeholders/project-it-data.webp", "Data analytics and predictive modeling workflow visual", "Data cleaning, exploratory analysis, Python predictive modeling, and Tableau dashboard project workflow.")),
                        Context = "Completed intensive Data Analyst training applying SQL data cleaning, exploratory data analysis, Python scripting, machine learning basics, and Tableau visualization.",
                        Problem = "Raw datasets need structured staging, analysis, and clear visualization before they can support meaningful business decisions.",
                        Solution = "Used SQL and Python to prepare and analyze data, then translated findings into clean visual dashboards and presentation-ready insights in Tableau.",
                        Role = "Data Analyst Trainee",
                        ResponsibilitiesJson = JsonArray("SQL data cleaning and querying", "Exploratory data analysis (EDA)", "Python scripting and predictive modeling", "Tableau dashboard visualization"),
                        ToolsJson = JsonArray("SQL", "Python", "Machine Learning", "Tableau"),
                        ResultsJson = JsonArray("Earned the G2Academy Data Analyst Certificate.", "Built repeatable workflows from raw dataset preparation to executive dashboards."),
                        LessonsLearnedJson = JsonArray("Analysis is easier to trust when data cleaning decisions are transparently documented.", "Dashboards need a clear business question before charts become useful."),
                        LinksJson = JsonLinks(),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 12,
                        DisplayOrder = 12,
                        ProjectId = "reycom-print-design",
                        Slug = "reycom-print-production-design",
                        Title = "Print Production & Warehouse Design",
                        Category = "Video & Game",
                        Year = "2024",
                        Type = "PT. Reycom Document Solusi",
                        Summary = "Production-oriented design work for print materials at PT. Reycom Document Solusi, supported by Excel-based warehouse data organization.",
                        VisualLabel = "Print Layout & Warehouse Production",
                        ImageUrl = "/media/placeholders/project-creative.webp",
                        GalleryJson = JsonGallery(("image", "/media/placeholders/project-creative.webp", "Print production and warehouse design workflow visual", "Print layout refinement (envelopes, folders, certificates, covers) and Excel warehouse data workflow at PT. Reycom Document Solusi.")),
                        Context = "Designed and prepared envelope, map, certificate, case, and cover materials while organizing warehouse data in Excel during my internship at PT. Reycom Document Solusi.",
                        Problem = "Print production requires accurate layouting, consistent file preparation, and clean data organization to reduce production errors.",
                        Solution = "Refined designs for printing standards and organized supporting warehouse data for better operational clarity.",
                        Role = "Warehouse Design Intern",
                        ResponsibilitiesJson = JsonArray("Print layouting for envelopes, folders, certificates, and covers", "Design refinement for print specifications", "Excel warehouse data organization", "Production accuracy checking"),
                        ToolsJson = JsonArray("Adobe Photoshop", "Adobe Illustrator", "Excel", "Print Production"),
                        ResultsJson = JsonArray("Completed Warehouse Design internship with verified certification.", "Connected visual print preparation with structured warehouse data organization."),
                        LessonsLearnedJson = JsonArray("Print work rewards careful file setup and bleed/alignment precision more than decorative complexity.", "Operational data organization reduces friction across production workflows."),
                        LinksJson = JsonLinks(),
                        Featured = false,
                    },
                    new PortfolioProject
                    {
                        SortOrder = 13,
                        DisplayOrder = 13,
                        ProjectId = "rich-music-video",
                        Slug = "social-media-video-production",
                        Title = "Social Media Video Production",
                        Category = "Video & Game",
                        Year = "2024",
                        Type = "Rich Music Freelance",
                        Summary = "Short-form video production and editing work for music/event social media content, covering Sony A7 Mark II camera operation and post-production.",
                        VisualLabel = "Short-form video & social media",
                        ImageUrl = "/media/placeholders/project-creative.webp",
                        GalleryJson = JsonGallery(("image", "/media/placeholders/project-creative.webp", "Creative visual for Rich Music social media video production", "Short-form event video production and Instagram post-production for Rich Music.")),
                        Context = "Produced and edited short-form music/event content for social media using camera production and post-production tools.",
                        Problem = "Social content needs to capture attention quickly while staying clean, rhythmic, and suitable for Instagram consumption.",
                        Solution = "Shot footage using a Sony A7 Mark II and edited compact social media outputs with Photoshop and CapCut.",
                        Role = "Videographer and Video Editor",
                        ResponsibilitiesJson = JsonArray("Camera operation (Sony A7 Mark II)", "Event video production", "Short-form editing and pacing", "Social media export preparation"),
                        ToolsJson = JsonArray("Sony A7 Mark II", "Photoshop", "CapCut", "Instagram"),
                        ResultsJson = JsonArray("Produced short-form social media video assets across multiple Jabodetabek event locations."),
                        LessonsLearnedJson = JsonArray("Short-form edits need rhythm, clarity, and fast visual context within the first 2 seconds."),
                        LinksJson = JsonLinks(),
                        Featured = false,
                    });
            }

            if (!await context.SkillGroups.AnyAsync())
            {
                context.SkillGroups.AddRange(
                    new SkillGroup { SortOrder = 1, Title = "UI/UX Design & Prototyping", Score = 0, Level = "Project & Certified Experience", Usage = "Used for research, PACT analysis, wireframes, high-fidelity prototypes, editorial web interfaces, and portfolio case studies.", Tools = "Figma, Canva, Adobe Photoshop, Adobe Illustrator" },
                    new SkillGroup { SortOrder = 2, Title = "IT Support, Infrastructure & Web Engineering", Score = 0, Level = "Professional Experience", Usage = "Used in L2 banking support, escalation handling, monitoring, patch testing, and building operational web applications.", Tools = "React, Next.js, TypeScript, Node.js, ASP.NET Core, Docker, L2 Support" },
                    new SkillGroup { SortOrder = 3, Title = "Game Development & Programming", Score = 0, Level = "Internship / Prototype Experience", Usage = "Used for Unity prototypes, C# scripting, game concept documentation, Windows WPF launchers, and Android Kotlin apps.", Tools = "Unity, C#, .NET WPF, Kotlin, Java OOP, HTML, CSS, JavaScript" },
                    new SkillGroup { SortOrder = 4, Title = "Data Analytics & Multimedia", Score = 0, Level = "Certified / Production Experience", Usage = "Used for SQL data cleaning, Python analysis, Tableau dashboards, Excel organization, and short-form video production.", Tools = "SQL, Python, Machine Learning, Tableau, Excel, Premiere Pro, CapCut" });
            }

            if (!await context.TimelineItems.AnyAsync())
            {
                context.TimelineItems.AddRange(
                    new TimelineItem { SortOrder = 1, Period = "Jul 2025 - Present", Title = "Technical Support L2", Org = "PT. Bank Negara Indonesia", Description = "Troubleshooting banking systems, handling L1 escalations, testing patches/updates, monitoring performance, and reporting ticket status." },
                    new TimelineItem { SortOrder = 2, Period = "Aug 2024 - Nov 2024", Title = "Warehouse Design Intern", Org = "PT. Reycom Document Solusi", Description = "Prepared print layouts (envelopes, folders, certificates, covers) and organized warehouse data in Excel with production accuracy." },
                    new TimelineItem { SortOrder = 3, Period = "May 2024 - Jun 2024", Title = "Videographer and Video Editor", Org = "Rich Music", Description = "Shot and edited short-form music/event visual content using Sony A7 Mark II, Photoshop, and CapCut for social media." },
                    new TimelineItem { SortOrder = 4, Period = "Sep 2021 - Jan 2022", Title = "Game Programmer Intern", Org = "PT. Agate International", Description = "Created game concepts, Figma prototypes, Unity implementations, and C# scripts with playtesting and debugging." },
                    new TimelineItem { SortOrder = 5, Period = "Feb 2021 - Jun 2021", Title = "Mobile Development Path Intern", Org = "Bangkit Academy / Kampus Merdeka", Description = "Conducted user research, usability testing, and Android UI/UX prototyping using Figma alongside Kotlin Android development." });
            }

            await context.SaveChangesAsync();
        }

        private static string JsonArray(params string[] values)
        {
            return JsonSerializer.Serialize(values);
        }

        private static string JsonLinks(params (string Label, string Url)[] links)
        {
            return JsonSerializer.Serialize(
                links.Select(link => new ProjectLinkSeed(link.Label, link.Url)));
        }

        private static string JsonGallery(params (string Type, string Url, string Alt, string Caption)[] gallery)
        {
            return JsonSerializer.Serialize(
                gallery.Select(item => new ProjectGallerySeed(item.Type, item.Url, item.Alt, item.Caption)));
        }

        private sealed record ProjectLinkSeed(string Label, string Url);

        private sealed record ProjectGallerySeed(string Type, string Url, string Alt, string Caption);
    }
}
