import portfolio from "../assets/Projects/portfolio.png";
import jaanmak from "../assets/Projects/jaanmak.png";
import soke from "../assets/Projects/soke.png";
import sokeMobile from "../assets/Projects/soke-mobile.jpg";
import maisonaiym from "../assets/Projects/maisonaiym-hero.jpg";
import intercessor from "../assets/Projects/intercessor-hero.jpg";
import abujarenthub from "../assets/New Logo.jpeg";
import ura from "../assets/New UraAsset 3NSLf.png";
import uraHero from "../assets/Projects/ura-hero.jpg";
import uraMobile from "../assets/Projects/ura-mobile.jpg";
import differentEliteGroup from "../assets/Projects/different-elite-group.jpg";
import theJoeEdit from "../assets/Projects/the-joe-edit.jpg";
import jumpque from "../assets/Projects/jumpque.jpg";
import alchemyOfSounds from "../assets/Projects/alchemy-of-sounds.jpg";
import nileLogo from "../assets/nile.jpeg";
import binghamLogo from "../assets/bingham.jpeg";
import bazeLogo from "../assets/baze.jpeg";
import codesentryImg from "../assets/Projects/codesentry.jpg";
import vaultaiImg from "../assets/Projects/vaultai.jpg";

export const ACCENTS = [
  { name: "Mint", hex: "#1fd082" },
  { name: "Sky Blue", hex: "#4aa8ff" },
  { name: "Hot Pink", hex: "#ff78bd" },
  { name: "Electric Lime", hex: "#d4f23c" },
  { name: "Vermilion", hex: "#ff5a36" },
  { name: "Amber", hex: "#ffb400" },
];

export const HERO_SHORT =
  "Software and AI engineer designing and shipping web apps, mobile products, and intelligent backend systems, from first schema to final pixel.";

export const HERO_CONTENT = `I am a full-stack software engineer who builds high-performance, production-grade web and mobile platforms, from luxury e-commerce storefronts and community hubs to distributed systems serving tens of thousands of concurrent users. My core stack spans React, Next.js, TypeScript, Node.js, and PostgreSQL, with deep work in Stripe, AI/LLM integration, authentication, and cloud deployment on Vercel and AWS.
Over the past five years I have shipped MERN and Next.js platforms that have processed 50,000+ transactions, cut end-to-end latency by 65%, and held 99.9% uptime under real production load. I am equally comfortable architecting the system, owning the database schema, hardening the API, and crafting the pixel-perfect interface, and I increasingly bring AI-driven workflows into the products I build to push them further than a traditional stack alone can reach.`;

export const HERO_CARDS = [
  { title: "URA", image: uraHero },
  { title: "Maison AIYM", image: maisonaiym },
  { title: "Intercessor", image: intercessor },
  { title: "Different Elite Group", image: differentEliteGroup },
  { title: "The Joe Edit", image: theJoeEdit },
  { title: "Jumpque", image: jumpque },
  { title: "Alchemy of Sounds", image: alchemyOfSounds },
  { title: "CodeSentry", image: codesentryImg },
  { title: "VaultAI", image: vaultaiImg },
  { title: "Soke Digital", image: soke },
  { title: "Abuja Rent Hub", image: abujarenthub, fit: "contain", bg: "#ffffff", badge: "Property Marketplace" },
];

export const ABOUT_SHORT =
  "I’m a software and AI engineer who owns the whole product, architecture, APIs, data, AI workflows, and the interface people actually touch. I care about clean engineering that stays fast, predictable, and easy to live with long after launch.";

export const ABOUT_TEXT = `I am a full-stack software engineer who treats every product as a system to be engineered end to end, from database schema and API design through to the last interaction on the frontend. I have shipped production platforms across luxury e-commerce, faith-based community tools, digital agency sites, and multi-tenant marketplaces, and I take ownership of architecture, performance, and user experience as a single responsibility rather than three separate ones.
My core stack is Next.js, React, TypeScript, Node.js, and PostgreSQL, with strong experience integrating Stripe, Resend, NextAuth, JWT, Prisma, and AI/LLM workflows. I care about the parts users never see: clean data models, predictable APIs, careful error handling, secure auth, and observability, because that is what keeps the parts they do see fast, reliable, and trustworthy.
I am happiest building things that have to actually work: real payments, real users, real edge cases. I collaborate well with founders and product teams, translate fuzzy requirements into concrete systems, and ship.`;

export const EDUCATION = [
  {
    id: "baze",
    degree: "PhD (in view)",
    institution: "Baze University, Abuja",
    period: "In view",
    logo: bazeLogo,
  },
  {
    id: "nile",
    degree: "MSc Software Engineering",
    institution: "Nile University of Nigeria, Abuja",
    period: "Feb 2025 to Nov 2026",
    note: "Dissertation: Hybrid Random Forest and Human Sequential Code Review Framework.",
    logo: nileLogo,
  },
  {
    id: "bingham",
    degree: "BSc Computer Science",
    institution: "Bingham University, Karu",
    period: "2019 to 2023",
    logo: binghamLogo,
  },
];

export const EXPERIENCES = [
  {
    year: "Apr 2026 to Jul 2026",
    startYear: 2026.25,
    endYear: 2026.6,
    role: "Full-Stack Engineer",
    company: "IDCODE Nigeria, Abuja",
    summary:
      "Built and maintained full-stack applications using Next.js, TypeScript, Node.js, and PostgreSQL, covering schema design, REST APIs, RBAC authentication, payments, mapping APIs, and production deployment.",
    description:
      "Built and maintained full-stack applications using Next.js, TypeScript, Node.js and PostgreSQL, covering data modelling, schema design, REST APIs, UI implementation and deployment. Implemented authentication and role-based access control; integrated payment providers, transactional email and mapping APIs into client-facing products.",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "RBAC"],
  },
  {
    year: "2022 to Present",
    startYear: 2022,
    endYear: 2026.9,
    role: "Freelance Full-Stack Developer",
    company: "Independent client projects",
    summary:
      "Deliver web applications for agency, e-commerce, content, and social-commerce clients, taking products from requirements and architecture through implementation, deployment, and handover.",
    description:
      "Deliver web applications for agency, e-commerce, content and social-commerce clients, taking projects from requirements and architecture through implementation, deployment and handover.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    year: "2023 to 2024",
    startYear: 2023,
    endYear: 2024.9,
    role: "IT Support Engineer",
    company: "Nigerian Naval Headquarters, Abuja",
    summary:
      "Supported an enterprise environment of 300+ users through structured troubleshooting and root-cause analysis, and automated repetitive administrative workflows with Bash and PowerShell.",
    description:
      "Supported an enterprise environment of more than 300 users, resolving incidents through structured troubleshooting and root-cause analysis. Automated repetitive administrative workflows using Bash and PowerShell scripts.",
    technologies: ["Bash", "PowerShell", "Troubleshooting", "Automation"],
  },
];

export const PROJECTS = [
  {
    id: "ura",
    title: "URA: Secure Nigerian Marketplace",
    image: uraHero,
    mobileImage: uraMobile,
    logo: ura,
    description:
      "A trusted online marketplace for buying and selling across Nigeria, built around verified vendors and escrow-protected payments. Engineered a React + TypeScript frontend with Vite, TanStack Query, Radix UI components, and Framer Motion, alongside a Node.js + Express + TypeScript API backed by MongoDB. Implemented Passport JWT authentication with access/refresh tokens and Google/Microsoft OAuth, real-time chat and notifications via Socket.IO, and file uploads through AWS S3 presigned URLs. Integrated Payluk for escrow payments and Fez for delivery, and built AI-powered image and text search using AWS Bedrock Titan embeddings with MongoDB Atlas vector search. Deployed on AWS (S3 + CloudFront for the frontend, EC2 with pm2 and CloudWatch for the backend) with CI/CD through GitHub Actions.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query",
      "Tailwind CSS",
      "Radix UI",
      "Framer Motion",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
      "Passport JWT",
      "Google/Microsoft OAuth",
      "AWS S3",
      "CloudFront",
      "AWS EC2",
      "AWS Bedrock",
      "Vector Search",
      "Payluk",
      "GitHub Actions",
    ],
    link: "https://www.ura.com.ng",
    category: "Full Stack",
    status: "Live",
  },
  {
    id: "ura-mobile",
    title: "URA Mobile App",
    image: uraMobile,
    description:
      "Companion mobile experience for the URA marketplace ecosystem, bringing verified vendor discovery, real-time buyer/seller messaging, escrow-backed orders, and delivery tracking to mobile.",
    technologies: ["Mobile App", "Marketplace", "Socket.IO", "Payluk Escrow", "AWS Bedrock"],
    link: "https://joinura.netlify.app/",
    category: "Mobile",
    status: "Live",
  },
  {
    id: "maison-aiym",
    title: "Maison AIYM: Luxury Tanning E-Commerce",
    image: maisonaiym,
    description:
      "A fully custom-built e-commerce platform for a UK luxury beauty brand. Engineered a Next.js + TypeScript storefront with product spotlight, variant selection, and a persistent cart, integrated with Stripe Checkout and webhook-driven order creation backed by PostgreSQL. Built a complete customer account system covering orders, saved addresses, and preferences, plus transactional emails (order confirmation, dispatch, refund, and review requests) via Resend. Delivered a JWT-protected admin panel on a dedicated subdomain (admin.maisonaiym.com) for orders, customers, inventory, returns with real Stripe refunds, newsletter, and analytics. Fully mobile responsive with GDPR-compliant cookie consent, deployed on Vercel.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Tailwind CSS",
      "Stripe API",
      "Resend",
      "JWT Auth",
      "REST APIs",
      "Vercel",
    ],
    link: "https://maisonaiym.com",
    category: "Full Stack",
    status: "Live",
  },
  {
    id: "abuja-rent-hub",
    title: "Abuja Rent Hub: Property Rental Marketplace",
    image: abujarenthub,
    description:
      "A property rental marketplace connecting verified landlords directly with tenants in Abuja, Nigeria. Features property listings with pricing, bed/bath details, and category filtering (apartments, condos, houses, villas), neighbourhood browsing for areas like Maitama, Wuse II, and Asokoro, and tenant search by budget, preferred area, and property type. Landlords can list properties with photos, pricing, and availability, while NIN-based identity verification for both tenants and landlords builds trust. Users can book physical inspections directly with confirmed landlords or agents. Authentication is handled with Better Auth, supporting Google and Microsoft sign-in, and the platform is built on Next.js with SEO optimisation and smooth Framer Motion animations.",
    technologies: [
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "Framer Motion",
      "Better Auth",
      "Google OAuth",
      "Microsoft OAuth",
      "SEO",
    ],
    link: "https://abujarenthub.ng",
    category: "Full Stack",
    status: "Live",
  },
  {
    id: "different-elite-group",
    title: "Different Elite Group (DEG): International Football Agency",
    shortTitle: "Different Elite Group",
    image: differentEliteGroup,
    tagline: "Believe in Your Potential. Build Your Future. Become Elite.",
    summary:
      "International football agency platform in London featuring an interactive 5-stage player pathway model and a 7-tab service directory.",
    description:
      "A high-contrast, executive web platform for Different Elite Group (DEG), an international football agency based in London. Built with Next.js App Router, it showcases a 5-stage interactive player pathway model (from academy & grassroots to international legacy), mission standards, an interactive 7-tab service directory, agency manifesto, and direct intake channels.",
    technologies: ["Next.js", "App Router", "React", "Responsive UI"],
    link: "https://www.differelitegroup.co.uk/",
    category: "Web Platform",
    status: "Live",
  },
  {
    id: "the-joe-edit",
    title: "The Joe Edit: Luxury Nail Studio & Academy",
    shortTitle: "The Joe Edit",
    image: theJoeEdit,
    tagline: "Beautiful, long-lasting nails in Gwarinpa, Abuja.",
    summary:
      "Multi-page luxury nail studio website in Abuja with priced service cards, online booking links, gallery, academy programmes, and FAQ accordion.",
    description:
      "A multi-page boutique editorial site for The Joe Edit, a luxury nail studio and academy in Gwarinpa, Abuja. Built with Next.js App Router on Vercel, it features service and pricing cards in Naira with direct booking links, a studio gallery, academy programme enquiries, expandable FAQ accordion, founder profile, and direct WhatsApp and Google Maps studio directions.",
    technologies: ["Next.js", "App Router", "Vercel", "Responsive UI"],
    link: "https://the-joe-edit.vercel.app/",
    category: "Client Website",
    status: "Live",
  },
  {
    id: "alchemy-of-souls",
    title: "Alchemy of Sounds (AOS): Sample Packs, Loops & Stems",
    shortTitle: "Alchemy of Sounds",
    image: alchemyOfSounds,
    tagline: "Explore sound packs, loops, and stems with built-in audio preview.",
    summary:
      "Dark, neon-accented audio marketplace for browsing Afrobeats, Amapiano, Hip-Hop, R&B, and Soul sample packs with an inline waveform preview player.",
    description:
      "An audio sample, loops, and stems discovery platform featuring featured pack spotlights, genre filtering (Afrobeats, Amapiano, Hip-Hop, R&B, Trap, Pop, Soul, Experimental), search, cart & accounts, and a persistent bottom waveform audio preview player.",
    technologies: ["Web App", "Audio Player", "Genre Filtering", "Vercel"],
    link: "https://alchemy-of-souls-tawny.vercel.app/",
    category: "Web App",
    status: "Live",
  },
  {
    id: "queueless",
    title: "Jumpque: Skip the Queue. Shop Smarter.",
    shortTitle: "Jumpque",
    image: jumpque,
    tagline: "Order from local merchants, pay with escrow, and collect or track delivery.",
    summary:
      "Smart ordering and pickup platform for supermarkets, pharmacies, restaurants, and boutiques with escrow-protected wallets, QR pickup codes, and live rider tracking.",
    description:
      "A commerce and errand platform built for Africa that lets shoppers order from supermarkets, pharmacies, restaurants, boutiques, and local merchants. Includes an escrow-protected wallet balance, QR pickup codes for zero-queue collection, merchant onboarding, and live delivery rider tracking.",
    technologies: ["Web App", "Escrow Wallet", "QR Pickup", "Live Tracking", "Vercel"],
    link: "https://queueless-app-nu.vercel.app/",
    category: "Web App",
    status: "Live",
  },
  {
    id: "intercessor",
    title: "Intercessor: Christian Content & Community Platform",
    shortTitle: "Intercessor",
    image: intercessor,
    summary:
      "Dynamic resource discovery hub for music, podcasts, books, and events with Google Maps integration and a custom JWT admin CMS.",
    description:
      "A fully custom-built resource discovery and community platform. Engineered a dynamic content hub for browsing and viewing music, podcasts, recommended books, and biblical character studies, alongside an interactive event board with Google Maps integration for precise location mapping. Built a secure, bespoke admin CMS for managing platform content, spotlight features, and dynamic site-wide page content, backed by a custom JWT-based authentication flow using NextAuth and bcryptjs. Automated platform communications via SMTP through Nodemailer, and delivered a highly responsive layout with Tailwind CSS v4 and fluid micro-interactions powered by Framer Motion.",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "NextAuth",
      "Framer Motion",
      "Google Maps API",
      "Nodemailer",
      "bcryptjs",
    ],
    link: "https://intercessor.uk",
    category: "Full Stack",
    status: "Live",
  },
  {
    id: "jaanmak",
    title: "JAANMAK",
    shortTitle: "JAANMAK",
    image: jaanmak,
    summary:
      "Full MERN e-commerce application with React 19, TypeScript, Zustand state sync, Framer Motion, and hardened Express REST APIs.",
    description:
      "I architected and built the entire application using the MERN stack (MongoDB, Express.js, React, and Node.js), ensuring high performance and scalability across the platform. On the frontend, I developed a visually polished and fully responsive interface using React 19 and TypeScript, leveraging Tailwind CSS v4 for modern styling and Framer Motion to create smooth, engaging user interactions. For state management, I implemented Zustand to efficiently handle complex global states, including shopping cart updates, authentication status, and wishlist synchronization. On the backend, I designed and deployed a secure RESTful API with Node.js and Express, implementing robust user authentication using JWT and Bcrypt, while enforcing best security practices such as Helmet, rate limiting, and data sanitization.",
    technologies: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "Zustand",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Bcrypt",
    ],
    link: "https://www.jaanmak.com",
    category: "Full Stack",
    status: "Live",
  },
  {
    id: "soke-digital",
    title: "Soke Digital Agency Platform",
    shortTitle: "Soke Digital",
    image: soke,
    summary:
      "High-performance React + TypeScript agency platform with Firebase admin CMS, automated lead booking, and GPU-accelerated animations.",
    description:
      "Architected a high-performance React application with TypeScript and Tailwind CSS, featuring a custom-built secure Admin Dashboard powered by Firebase for real-time content management of blogs and portfolios. Developed an automated lead generation and booking system integrated with EmailJS, utilizing parallel workflows for instant client and admin notifications. Enhanced user engagement and retention through advanced, GPU-accelerated animations and page transitions using Framer Motion, delivering a scalable, mobile-first experience with optimization for SEO and performance.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase", "EmailJS", "Framer Motion", "SEO"],
    link: "https://www.sokedigital.com",
    category: "Full Stack",
    status: "Live",
  },
  {
    id: "hyper-tech-portfolio",
    title: "Hyper-Tech Portfolio",
    shortTitle: "Hyper-Tech Portfolio",
    image: portfolio,
    summary: "Earlier sci-fi inspired developer portfolio built with React and Framer Motion.",
    description:
      "A fully immersive, sci-fi inspired developer portfolio featuring a holographic hero section, terminal-style console, and interactive circuit board dividers. Built with React and Framer Motion, it includes a custom tactical cursor, system load animations, and a seamless responsive design that mimics a high-tech operating system.",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "React Icons"],
    category: "Frontend",
    status: "Archive",
  },
];

export const CLIENT_PROJECTS = PROJECTS.filter((p) =>
  [
    "different-elite-group",
    "the-joe-edit",
    "alchemy-of-souls",
    "queueless",
    "intercessor",
    "jaanmak",
    "soke-digital",
  ].includes(p.id)
);

export const URA_VIEWS = [
  {
    id: "web",
    label: "Web Marketplace",
    tag: "React · TypeScript · Node.js",
    heading: "A trusted marketplace built for scale across Nigeria.",
    description:
      "React + TypeScript storefront with TanStack Query and Radix UI backed by an Express + MongoDB API, Passport JWT access/refresh tokens, Google & Microsoft OAuth, and AWS S3 presigned uploads.",
    chips: ["React", "TanStack Query", "MongoDB", "AWS S3 + CloudFront", "GitHub Actions"],
  },
  {
    id: "mobile",
    label: "Mobile App",
    tag: "Mobile Companion Experience",
    heading: "URA in your pocket for browsing, chat, and orders.",
    description:
      "Brings verified vendor discovery, AI-powered image and text search, real time Socket.IO messaging, escrow-protected checkout, and delivery tracking together in a mobile experience.",
    chips: ["Mobile App", "Verified Vendors", "Real-Time Chat", "Order Tracking"],
  },
  {
    id: "escrow",
    label: "Escrow & AI Search",
    tag: "Trust + Discovery Layer",
    heading: "Protected payments paired with visual & semantic search.",
    description:
      "Every transaction runs through escrow protection and delivery handoff, while AWS Bedrock Titan embeddings power fast image and text search inside MongoDB Atlas vector search.",
    chips: ["Payluk Escrow", "Fez Delivery", "AWS Bedrock", "Atlas Vector Search"],
    points: [
      {
        title: "Escrow via Payluk",
        desc: "Buyer funds stay protected until delivery is confirmed.",
      },
      {
        title: "AI Search",
        desc: "Titan embeddings + vector search match both photos and text.",
      },
      {
        title: "Fez Delivery",
        desc: "Integrated nationwide logistics and order status updates.",
      },
    ],
  },
];

export const MAISON_STEPS = [
  {
    layer: "Storefront",
    title: "Product spotlight & persistent cart",
    description:
      "Custom Next.js + TypeScript storefront with variant selection, mobile-first layout, GDPR cookie consent, and instant cart persistence.",
  },
  {
    layer: "Payments",
    title: "Stripe Checkout & webhook orders",
    description:
      "Orders are created securely via verified Stripe webhooks into PostgreSQL, eliminating client-side race conditions and duplicate charges.",
  },
  {
    layer: "Accounts & Mail",
    title: "Customer portal & Resend emails",
    description:
      "Order history, saved addresses, and automated transactional emails covering confirmation, dispatch, refunds, and review requests.",
  },
  {
    layer: "Operations",
    title: "Dedicated JWT admin subdomain",
    description:
      "Private admin.maisonaiym.com panel for orders, customers, inventory, real Stripe refunds, newsletter management, and analytics.",
  },
];

export const ABUJA_AREAS = [
  {
    name: "Maitama",
    type: "Houses · Apartments · Villas",
    note: "Verified landlord listings with pricing, bed/bath filters, and direct physical inspection booking for high-demand residential properties.",
  },
  {
    name: "Wuse II",
    type: "Condos · Serviced Apartments",
    note: "Fast search by budget, preferred area, and property type, backed by NIN-based identity verification for both landlords and tenants.",
  },
  {
    name: "Asokoro",
    type: "Villas · Executive Homes",
    note: "Direct tenant-to-landlord inspection scheduling with Better Auth supporting seamless Google and Microsoft sign-in.",
  },
];

export const EDITORIAL_SPOTLIGHTS = [
  {
    id: "ura-spotlight",
    eyebrow: "URA",
    headline: "The trust engine for African commerce.",
    description:
      "A full-stack social commerce platform across web and mobile with text and image AI search, real-time Socket.IO chat, JWT and OAuth authentication, AWS S3 and Cloudinary uploads, and escrow-protected payments.",
    desktopImage: uraHero,
    desktopFit: "cover",
    mobileImage: uraMobile,
    domain: "ura.com.ng · joinura.netlify.app",
    link: "https://www.ura.com.ng",
    secondaryLink: "https://joinura.netlify.app/",
    secondaryLabel: "Open Join URA",
  },
  {
    id: "maison-spotlight",
    eyebrow: "Maison AIYM",
    headline: "Luxury tanning e-commerce built end to end.",
    description:
      "A custom Next.js 15, TypeScript, and PostgreSQL storefront with Stripe Checkout webhooks, discount codes, Resend transactional emails, and a dedicated admin portal.",
    desktopImage: maisonaiym,
    desktopFit: "cover",
    mobileImage: maisonaiym,
    link: "https://maisonaiym.com",
  },
  {
    id: "soke-spotlight",
    eyebrow: "Soke Digital",
    headline: "An agency platform built to convert and scale.",
    description:
      "A high-performance React and TypeScript site backed by a Firebase admin CMS, automated lead capture and booking flows with EmailJS, Framer Motion, and technical SEO.",
    desktopImage: soke,
    desktopFit: "cover",
    mobileImage: sokeMobile,
    link: "https://www.sokedigital.com",
  },
];

export const AI_RESEARCH = {
  title: "Development of Hybrid Machine Learning and Human Sequential Code Review Framework for Software Code Defect Detection",
  summary:
    "My MSc dissertation built PRISM, a four-layer Hybrid Random Forest and Human Sequential Code Review Framework evaluated on 723 merged pull requests from 50 open-source repositories, paired with a survey of 100 Nigerian developers and 20 interviews.",
  meta: "Nile University of Nigeria · October 2026 · Supervisor: Prof. Marion Adebiyi · 80 pages",
  thesisPdf: "/adeboye-bello-msc-thesis.docx",
  thesisLabel: "Download MSc Thesis (.docx)",
  stats: [
    { value: "723", label: "Merged pull requests (50 repos)" },
    { value: "49.19 pp", label: "Recall gap (100% human vs 50.81% AI)" },
    { value: "663%", label: "Faster median AI turnaround (2.4h vs 18.3h)" },
    { value: "67.6%", label: "Devs preferred hybrid model (0% AI-only)" },
  ],
};

export const AI_PIPELINE_STAGES = [
  {
    label: "PR Ingestion",
    tag: "Data Pipeline",
    heading: "Pull real-world code-review signals from GitHub.",
    description:
      "Built an applied-ML pipeline using the GitHub REST API to collect pull requests across 50 repositories and engineer predictive defect features.",
    chips: ["GitHub REST API", "PR Size", "Complexity", "Contributor History", "File Churn"],
  },
  {
    label: "Random Forest Score",
    tag: "Defect Risk Model",
    heading: "Score every pull request with 5-fold stratified CV.",
    description:
      "Trained and evaluated a Random Forest classifier on 723 real pull requests to separate low-risk changes from high-risk commits.",
    chips: ["scikit-learn", "Random Forest", "5-Fold Stratified CV", "50.81% AI Recall", "663% Faster"],
  },
  {
    label: "Hybrid Routing",
    tag: "Risk-Aware Escalation",
    heading: "Route low risk to AI, escalate high risk to humans.",
    description:
      "Within the study evaluation, AI-only review saw a 54.27% post-merge defect-escape rate while the proposed hybrid framework recorded 0%.",
    chips: ["0% Defect Escape", "Human-in-the-Loop", "Risk Threshold", "Cohen’s d & Kappa"],
  },
  {
    label: "LLM Summary",
    tag: "Structured Review",
    heading: "Generate schema-constrained review feedback.",
    description:
      "Benchmarked few-shot prompting, structured output enforcement, and iterative refinement against CodeGuru, GitHub Copilot, and SonarCloud.",
    chips: ["Few-Shot Prompting", "Structured JSON", "Iterative Refinement", "Benchmarking"],
  },
];

export const AI_PROJECTS = [
  {
    id: "codesentry",
    badge: "AI Code Review",
    meta: "2026 · Personal project",
    title: "CodeSentry",
    subtitle: "AI Code Review Platform",
    image: codesentryImg,
    description:
      "Ingests GitHub pull-request URLs, scores defect risk with a Random Forest classifier, and routes lower-risk changes to automated review while escalating higher-risk changes to human reviewers. Built with structured LLM review summaries.",
    flow: ["GitHub PR URL", "Random Forest Score", "Risk Router", "LLM Summary"],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Python", "scikit-learn", "Structured LLMs"],
  },
  {
    id: "vaultai",
    badge: "RAG Intelligence",
    meta: "2026 · Personal project",
    title: "VaultAI",
    subtitle: "RAG Document Intelligence Platform",
    image: vaultaiImg,
    description:
      "Implements PDF, DOCX, and TXT ingestion, document chunking, text-embedding-3-small embeddings, and pgvector semantic retrieval on PostgreSQL, grounded with citation enforcement, prompt guardrails, hybrid BM25 and semantic search, reranking, tenant isolation, and RBAC.",
    flow: ["PDF / DOCX / TXT", "Chunk & Embed", "pgvector + BM25", "Cited Answer"],
    stack: ["PostgreSQL", "pgvector", "text-embedding-3-small", "BM25", "Reranking", "RBAC"],
  },
];

export const IMPACT_METRICS = [
  { value: "4+ yrs", label: "Shipping full-stack web & AI products" },
  { value: "723", label: "Pull requests evaluated in MSc ML study" },
  { value: "300+", label: "Enterprise users supported at Naval HQ" },
];

export const STACK_GROUPS = [
  {
    label: "Frontend & Mobile",
    description:
      "Interfaces built for speed, clarity, and smooth interaction across web apps and mobile experiences.",
    items: ["React", "Next.js (App Router)", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "shadcn/ui", "Framer Motion", "HTML5", "CSS3"],
  },
  {
    label: "Backend & APIs",
    description:
      "Predictable APIs, real-time messaging, ORMs, and secure authentication built for production teams.",
    items: ["Node.js", "Express", "Python", "FastAPI", "Flask", "REST", "WebSockets", "Socket.IO", "tRPC", "Prisma", "Drizzle ORM", "NextAuth", "JWT", "OAuth"],
  },
  {
    label: "Data & Cloud",
    description:
      "Relational and document databases, caching, containers, CI/CD, and cloud deployments.",
    items: ["PostgreSQL (Neon, Supabase)", "MongoDB", "MySQL", "Redis", "SQL", "Docker", "CI/CD", "Firebase", "Vercel", "AWS S3", "Cloudinary"],
  },
  {
    label: "AI & ML",
    description:
      "Applied machine learning, grounded RAG pipelines, structured LLM outputs, and evaluation workflows.",
    items: ["OpenAI", "Anthropic", "Qwen", "RAG", "Embeddings", "pgvector", "Hybrid Search", "LangChain", "LangGraph", "scikit-learn", "pandas", "Random Forest"],
  },
];

// Shown as "shipping" across the site (README, intro, status bar).
export const YEARS_SHIPPING = 4;

export const CONTACT = {
  address: "Abuja, Nigeria",
  phoneNo: "+234 7054255572",
  email: "Boyebello@gmail.com",
};

export const SOCIALS = [
  { name: "github", url: "https://github.com/Adeboye-lang" },
  { name: "linkedin", url: "https://www.linkedin.com/in/adeboye-bello-963b47243" },
  { name: "x", url: "https://x.com/adeboyebello?s=21" },
  { name: "instagram", url: "https://www.instagram.com/chief_david_b?igsh=MXQ3ZXYwOXlqMXpoOQ%3D%3D&utm_source=qr" },
];

export const STACK = {
  languages: ["TypeScript", "JavaScript", "Dart", "SQL"],
  frontend: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "TanStack Query", "Radix UI", "Flutter"],
  backend: ["Node.js", "Express", "REST APIs", "Socket.IO"],
  data: ["PostgreSQL", "MongoDB", "Prisma", "Mongoose", "Redis"],
  auth: ["NextAuth", "Better Auth", "Passport JWT", "Google/Microsoft OAuth"],
  payments: ["Stripe", "Payluk"],
  cloud: ["AWS (S3, CloudFront, EC2, Bedrock)", "Vercel", "Docker", "Kubernetes", "GitHub Actions"],
  ai: ["LLM integration", "AWS Bedrock embeddings", "Vector search"],
};
