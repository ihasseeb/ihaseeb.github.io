// Project data — ordered exactly as requested
const PROJECTS = [
  {
    id: "balancit",
    title: "Balancit — AI Enhanced Load Balancer",
    subtitle: "Final Year Project · AIOps",
    tags: ["Kubernetes", "FastAPI", "Machine Learning", "Redis", "Prometheus"],
    icon: "⚡",
    color: "#7c5cff",
    summary: "An end-to-end adaptive traffic management framework on Kubernetes that protects microservices from DDoS and abnormal traffic using real-time ML inference.",
    points: [
      "Built a FastAPI reverse proxy + ML inference engine + real-time metrics pipeline on Kubernetes to defend microservices from DDoS and abnormal traffic.",
      "Implemented per-client anomaly detection (Half-Space Trees) and load forecasting (Holt-Winters Exponential Smoothing) — 96.6% attacker throttle rate with sub-500ms p99 latency under active attack.",
      "Engineered a 4-tier dynamic rate-limiting system with token-bucket enforcement driven by live ML labels stored in Redis, enabling surgical throttling without impacting real users.",
      "Validated across 27 controlled experiments; outperformed static rate-limiting by 32% on genuine p99 latency under attack (497ms vs 727ms), with zero false positives in flash-crowd scenarios."
    ],
    link: "https://github.com/ihasseeb/balancit-AI-Load-balancer"
  },
  {
    id: "ecturbo",
    title: "ecTurbo — E-Commerce Control Panel",
    subtitle: "Full Stack Admin Dashboard",
    tags: ["Next.js", "React 19", "Redux Toolkit", "Upstash Redis", "TypeScript"],
    icon: "🛍️",
    color: "#00d3c1",
    summary: "A modern e-commerce control panel built with Next.js 15 & React 19 — real-time analytics, multi-language support, and a polished admin experience.",
    points: [
      "Built with Next.js 15, React 19, Redux Toolkit and Zustand for scalable state management across a large admin surface.",
      "Real-time analytics dashboards powered by ECharts, with data export via xlsx and PDF-ready reporting.",
      "Implemented rate limiting & caching using Upstash Redis, and live notifications via Pusher/Laravel Echo.",
      "Internationalized UI with next-intl, Radix UI primitives, Tailwind CSS, and a fully reusable component system."
    ],
    link: "https://github.com/ihasseeb/ecTurbo"
  },
  {
    id: "devmart",
    title: "DevMart — Full Stack E-Commerce Platform",
    subtitle: "Personal Project",
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Docker"],
    icon: "🛒",
    color: "#ff6b6b",
    summary: "A production-style e-commerce application end-to-end, from a responsive React/TypeScript frontend to a Node.js/Express REST API backend.",
    points: [
      "Built a responsive React/TypeScript/Tailwind frontend paired with a Node.js/Express REST API backend.",
      "Implemented JWT-based authentication, role-based access, product catalog with search/filtering, and cart management using MongoDB/Mongoose data models.",
      "Structured the codebase with clean architecture (controllers, routes, middleware), centralized error handling, and environment-based configuration.",
      "Containerized the application with Docker and Docker Compose to standardize local development and prepare for cloud deployment."
    ],
    link: "https://github.com/ihasseeb/Devmart"
  },
  {
    id: "jobtracker",
    title: "Job Tracker Pro — AI-Powered Job Application Tracker",
    subtitle: "Personal Project · Microservices",
    tags: ["React", "Node.js", "FastAPI", "Gemini API", "MongoDB", "JWT"],
    icon: "🧠",
    color: "#ffb454",
    summary: "A microservice-style application combining a Node.js/Express backend with a dedicated Python FastAPI service for AI-powered job search features.",
    points: [
      "Designed a Node.js/Express backend for authentication and application CRUD, paired with a Python FastAPI service dedicated to AI features.",
      "Integrated Google Gemini API for resume-to-job-description match scoring, AI-generated cover letters, and predicted interview questions with guidance.",
      "Built PDF resume parsing (text extraction) to allow direct resume uploads, feeding structured prompts into the AI pipeline.",
      "Implemented JWT-secured REST APIs, MongoDB data models, and a Zustand-driven React frontend consuming both backend services."
    ],
    link: "https://github.com/ihasseeb/Job-Tracker-Pro"
  },
  {
    id: "linkup",
    title: "LinkUp — Real-Time Chat & Video Calling",
    subtitle: "Full Stack Communication App",
    tags: ["PHP", "CodeIgniter 4", "WebSocket", "WebRTC"],
    icon: "🔗",
    color: "#4e8ee9",
    summary: "A full-stack real-time communication application enabling text chat and peer-to-peer video/audio calls.",
    points: [
      "Built with CodeIgniter 4, enabling users to chat via text and make peer-to-peer video/audio calls.",
      "Used WebSocket (Ratchet) for instant messaging and WebRTC for direct media streaming — no media server required.",
      "Implemented secure authentication with hashed passwords and live online-status tracking.",
      "Clean MVC architecture with a responsive, real-time UI."
    ],
    link: "https://github.com/ihasseeb/LinkUp"
  },
  {
    id: "signlang",
    title: "Sign Language Detector",
    subtitle: "AI / Computer Vision",
    tags: ["Python", "OpenCV", "MediaPipe", "Machine Learning"],
    icon: "🤟",
    color: "#9b5de5",
    summary: "A real-time sign language detection system using computer vision and hand-landmark tracking.",
    points: [
      "Built a real-time sign language detector using Python, OpenCV, and MediaPipe for hand-landmark tracking.",
      "Trained a classifier to recognize hand gestures and map them to corresponding letters/words.",
      "Organized as a clean, modular project with data collection, training, and inference scripts.",
      "Demonstrates practical application of ML for accessibility-focused tooling."
    ],
    link: "https://github.com/ihasseeb/Sign-language-Detector"
  },
  {
    id: "eventms",
    title: "Event Management & Registration System",
    subtitle: "Professional Edition",
    tags: ["PHP", "CodeIgniter 4", "MySQL", "Bootstrap 5"],
    icon: "🎉",
    color: "#f15bb5",
    summary: "A complete, production-ready event management platform with online registration and an admin dashboard.",
    points: [
      "Built a full event listing, detail view, and online registration flow with real-time seat availability.",
      "Developed a secure admin dashboard for event management, participant tracking, and multi-format exports (CSV, Excel, PDF).",
      "Implemented CSRF protection, bcrypt password hashing, and server + client-side validation.",
      "Clean MVC architecture with a responsive, modern Bootstrap 5 UI."
    ],
    link: "https://github.com/ihasseeb/Event-managemet-system"
  },
  {
    id: "newswebsite",
    title: "News Website",
    subtitle: "Modern News Platform",
    tags: ["React", "TypeScript", "Vite", "MUI", "Tailwind CSS"],
    icon: "📰",
    color: "#00b894",
    summary: "A modern, responsive news browsing platform built with React, TypeScript and a rich component library.",
    points: [
      "Built with React, TypeScript, and Vite for a fast, modern development experience.",
      "Rich UI using Material UI, Radix UI primitives, and Tailwind CSS for a clean, responsive design.",
      "Implemented smooth animations with Motion (Framer Motion) and interactive UI elements like carousels and masonry grids.",
      "Deployed on Netlify with a properly configured build pipeline."
    ],
    link: "https://github.com/ihasseeb/News-Website"
  },
  {
    id: "pizzaapp",
    title: "Fast React Pizza — Delivery App",
    subtitle: "React + Redux Toolkit",
    tags: ["React", "Redux Toolkit", "React Router", "Tailwind CSS", "Vite"],
    icon: "🍕",
    color: "#ff9f43",
    summary: "A full-featured pizza delivery application with menu browsing, cart management, and real-time order tracking.",
    points: [
      "Built a full ordering flow with React, Vite, and Tailwind CSS — menu browsing, cart, and checkout.",
      "Managed global app state (cart, user, order status) with Redux Toolkit for predictable, scalable state management.",
      "Implemented client-side routing with React Router for a smooth multi-page single-page-app experience.",
      "Integrated geolocation-based address fetching and real-time order status tracking for a complete delivery experience."
    ],
    link: "https://github.com/ihasseeb/Pizza-deleivery-App"
  }
];
