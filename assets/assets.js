import user_image from "./user-image.png";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import figma from "./figma.png";
import git from "./git.png";
import right_arrow_white from "./right-arrow-white.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import mail_icon from "./mail_icon.png";
import mail_icon_dark from "./mail_icon_dark.png";
import profile_img from "./profile-img.png";
import download_icon from "./download-icon.png";
import hand_icon from "./hand-icon.png";
import header_bg_color from "./header-bg-color.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dark from "./arrow-icon-dark.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";
import web_icon from "./web-icon.png";
import mobile_icon from "./mobile-icon.png";
import ui_icon from "./ui-icon.png";
import graphics_icon from "./graphics-icon.png";
import right_arrow from "./right-arrow.png";
import send_icon from "./send-icon.png";
import right_arrow_bold from "./right-arrow-bold.png";
import right_arrow_bold_dark from "./right-arrow-bold-dark.png";
import html_logo from "./html-5.png";
import css from "./css-3.png";
import js from "./js.png";
import react_logo from "./react.png";
import typescript from "./typescript.png";
import tailwind from "./tailwind.png";
import bootstrap from "./bootstrap.png";
import canva from "./canva.png";
import chatgpt from "./chatgpt.png";

export const assets = {
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  firebase,
  figma,
  git,
  right_arrow_white,
  logo,
  logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  download_icon,
  hand_icon,
  header_bg_color,
  moon_icon,
  sun_icon,
  arrow_icon,
  arrow_icon_dark,
  menu_black,
  menu_white,
  close_black,
  close_white,
  web_icon,
  mobile_icon,
  ui_icon,
  graphics_icon,
  right_arrow,
  send_icon,
  right_arrow_bold,
  right_arrow_bold_dark,
  html_logo,
  css,
  js,
  react_logo,
  typescript,
  tailwind,
  bootstrap,
  chatgpt,
  canva,
};

export const profileMeta = {
  name: "Manisha Gupta",
  role: "Frontend Developer",
  location: "Kolkata, West Bengal, India",
  email: "manishavkapex1@gmail.com",
  phones: ["8167774555", "8910035198"],
  github: "https://github.com/manishaV-dev",
  linkedin: "https://www.linkedin.com/in/manisha-gupta-2526ba217/",
  instagram: "https://www.instagram.com/coder_bunny/",
  resumePath: "/Manisha_Gupta_Frontend_Developer.pdf",
};

export const heroStats = [
  { value: "4+", label: "Years Experience" },
  { value: "-40%", label: "Load Time Reduction" },
  { value: "+60%", label: "Lighthouse Boost" },
  { value: "AI SaaS", label: "Real-Time Interfaces" },
];

export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: "Core Stack",
    description: "React.js, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS",
  },
  {
    icon: assets.project_icon,
    iconDark: assets.project_icon_dark,
    title: "Specialization",
    description: "AI-Powered SaaS, Real-Time Dashboards, WebSockets & Performance",
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: "Education",
    description: "B.Sc. (Physics) & Full-Stack Development (Aptech Learning)",
  },
];

export const skillCategories = [
  {
    category: "Frontend Core",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "React.js",
      "Next.js",
      "TypeScript",
    ],
  },
  {
    category: "UI, Charts & Motion",
    items: [
      "Tailwind CSS",
      "Bootstrap",
      "Recharts",
      "GSAP",
      "Framer Motion",
      "Responsive Design",
    ],
  },
  {
    category: "State & Integration",
    items: [
      "Redux Toolkit",
      "Context API",
      "React Hooks",
      "RESTful APIs",
      "WebSockets",
      "Virtualization",
    ],
  },
  {
    category: "Tools & AI Workflow",
    items: [
      "Git",
      "Bitbucket",
      "VS Code",
      "Figma",
      "ChatGPT",
      "Antigravity IDE",
    ],
  },
];

export const skillSets = [
  { src: assets.html_logo, name: "HTML5" },
  { src: assets.css, name: "CSS3" },
  { src: assets.js, name: "JavaScript" },
  { src: assets.typescript, name: "TypeScript" },
  { src: assets.react_logo, name: "React.js" },
  { src: assets.tailwind, name: "Tailwind CSS" },
  { src: assets.bootstrap, name: "Bootstrap" },
];

export const toolsData = [
  { src: assets.vscode, name: "VS Code" },
  { src: assets.git, name: "Git" },
  { src: assets.figma, name: "Figma" },
  { src: assets.firebase, name: "Firebase" },
  { src: assets.chatgpt, name: "ChatGPT" },
  { src: assets.canva, name: "Canva" },
];

export const experienceData = [
  {
    company: "Klizo Solutions Pvt. Ltd.",
    role: "Frontend Developer",
    period: "May 2025 – November 2026",
    location: "Kolkata, WB",
    type: "Full-time",
    summary:
      "Architected and delivered AI-powered SaaS products, real-time telemetry dashboards, conversational AI flows, and high-craft animated web experiences.",
    projects: [
      {
        name: "Spectosoft (Workforce Intelligence & AI Ops)",
        impact: "-35% Load Time",
        bullets: [
          "Architected real-time dashboard interfaces using Next.js & TypeScript, integrating WebSocket for instant notifications, live agent health summaries (active/idle telemetry), and an interactive Session Replay player with timeline scrubbing and screenshot inspection.",
          "Engineered dynamic productivity analytics dashboards using interactive charts to track daily app/web usage, keyboard/mouse activity, and RBAC policies; optimized dense time-series data rendering with virtualization, reducing dashboard load times by 35%.",
          "Built interfaces for the AI Workforce Assistant, AI search/screen text (OCR) filtering, and threat replay investigation tools to detect operational bottlenecks and behavioral risk alerts.",
        ],
        tags: ["Next.js", "TypeScript", "WebSockets", "Recharts", "Virtualization", "RBAC"],
      },
      {
        name: "Interview Screener (Autonomous AI Recruitment Platform)",
        impact: "End-to-End Pipeline",
        bullets: [
          "Built the end-to-end hiring pipeline using React.js & Bootstrap CSS, implementing resume parsing with ATS & job-fit scoring, calendar interview scheduling, secure payment gateway integration, and AI agent interview evaluations with automated pass/fail reports.",
        ],
        tags: ["React.js", "Bootstrap", "ATS Scoring", "Payment Gateway", "AI Evaluations"],
      },
      {
        name: "hCalls (AI Mock Interview Practice Platform)",
        impact: "Real-Time AI Agent UI",
        bullets: [
          "Developed the web application for hCalls, creating conversational UI flows that enable candidates to conduct real-time practice sessions with an interactive AI agent, complete with automated performance feedback scorecards.",
        ],
        tags: ["React.js", "Conversational UI", "AI Agent", "Scorecards"],
      },
      {
        name: "Klizo Solutions (Corporate Web & Performance Optimization)",
        impact: "+60% Lighthouse",
        bullets: [
          "Developed a visually rich, heavily animated agency website using GSAP and Framer Motion; optimized the animation rendering pipeline and asset delivery, eliminating frame drops and boosting Lighthouse performance by 60%.",
        ],
        tags: ["GSAP", "Framer Motion", "Performance", "Lighthouse"],
      },
    ],
  },
  {
    company: "Freelancing",
    role: "Frontend Developer",
    period: "March 2024 – April 2025",
    location: "Remote",
    type: "Freelance",
    summary:
      "Partnered directly with clients to scope, design, and ship responsive business websites, custom admin panels, and e-commerce storefronts.",
    projects: [
      {
        name: "Client Web Applications & E-Commerce",
        impact: "End-to-End Delivery",
        bullets: [
          "Developed and delivered multiple web projects, including business websites, admin panels, and an e-commerce website.",
          "Worked directly with clients to understand requirements, recommend UI improvements, and deliver responsive web solutions.",
        ],
        tags: ["React.js", "Tailwind CSS", "Admin Panels", "E-Commerce", "UI/UX"],
      },
    ],
  },
  {
    company: "DTH LMS Solution Infotech",
    role: "Frontend Developer",
    period: "January 2022 – January 2024",
    location: "Kolkata, WB",
    type: "Full-time",
    summary:
      "Built responsive EdTech / LMS platforms, admin panels, and dynamic REST-powered dashboards with a strong focus on performance and state architecture.",
    projects: [
      {
        name: "LMS Platforms, Admin Panels & Dashboards",
        impact: "-40% Page Load Time",
        bullets: [
          "Developed and maintained responsive websites, learning management system (LMS) platforms, admin panels, and dashboards for desktop and mobile users.",
          "Improved UI/UX and frontend performance, reducing page load time by 40% and improving Lighthouse performance scores.",
          "Integrated RESTful APIs to fetch and display dynamic application data and implemented Redux Toolkit for state management.",
          "Collaborated with designers and backend developers to improve user experience and deliver application features.",
        ],
        tags: ["React.js", "Redux Toolkit", "REST APIs", "LMS", "Performance"],
      },
    ],
  },
  {
    company: "Rasacode Technologies",
    role: "Frontend Developer Intern",
    period: "September 2021 – January 2022",
    location: "Kolkata, WB",
    type: "Internship",
    summary:
      "Started professional frontend engineering building responsive React interfaces, an airline booking portal, and customized WordPress experiences.",
    projects: [
      {
        name: "Airline Booking & Web Interfaces",
        impact: "Cross-Device UI",
        bullets: [
          "Built dynamic, responsive web application interfaces as a frontend developer intern.",
          "Worked on an airline booking website using React.js, focusing on a consistent experience across mobile and desktop devices.",
          "Customized websites using WordPress themes and plugins and implemented UI enhancements.",
        ],
        tags: ["React.js", "HTML5/CSS3", "JavaScript", "WordPress", "Responsive UI"],
      },
    ],
  },
];

export const educationData = [
  {
    degree: "Full-Stack Development",
    institution: "Aptech Learning, Konnagar",
    period: "2020 – 2021",
    highlight: "Core web foundations, frontend & backend application development",
  },
  {
    degree: "Banking, SSC & Railways Preparation",
    institution: "Mahendra's Org, Kolkata",
    period: "2016 – 2020",
    highlight: "Quantitative aptitude, analytical reasoning, and problem-solving",
  },
  {
    degree: "Bachelor of Science (Physics)",
    institution: "JP University, Bihar",
    period: "2012 – 2016",
    highlight: "Analytical thinking, mathematics, and scientific computation",
  },
];

export const serviceData = [
  {
    icon: assets.web_icon,
    title: "AI-Powered SaaS & Real-Time UI",
    description:
      "Architecting Next.js & TypeScript interfaces with WebSocket telemetry, Recharts analytics, OCR search, and conversational AI agent workflows.",
    highlights: ["Next.js & TypeScript", "WebSockets & Live Telemetry", "Data Virtualization"],
    link: "#mywork",
  },
  {
    icon: assets.mobile_icon,
    title: "Scalable Frontend Architecture",
    description:
      "Delivering end-to-end React applications with Redux Toolkit, Context API, RBAC policies, RESTful APIs, ATS pipelines, and payment flows.",
    highlights: ["React.js & Redux Toolkit", "RESTful API Integration", "Dashboards & LMS"],
    link: "#experience",
  },
  {
    icon: assets.ui_icon,
    title: "Motion & Web Performance",
    description:
      "Crafting smooth interactive experiences with GSAP, Framer Motion, and Tailwind CSS while cutting load times by 35–40% and lifting Lighthouse scores.",
    highlights: ["GSAP & Framer Motion", "Tailwind CSS Systems", "Core Web Vitals"],
    link: "#mycontact",
  },
];

export const workData = [
  {
    title: "Spectosoft — Workforce Intelligence & AI Ops",
    category: "AI & SaaS",
    role: "Frontend Architect @ Klizo Solutions",
    metric: "-35% Load Time",
    shortDesc:
      "Real-time Next.js & TypeScript AI Ops dashboard with WebSocket telemetry, Session Replay scrubbing, OCR filtering, and virtualized analytics.",
    fullDesc:
      "Architected real-time dashboard interfaces using Next.js and TypeScript, integrating WebSockets for instant notifications, live agent health summaries (active/idle telemetry), and an interactive Session Replay player with timeline scrubbing and screenshot inspection. Engineered Recharts productivity dashboards with RBAC policies and data virtualization to cut dense time-series load times by 35%, alongside AI Workforce Assistant and OCR threat investigation interfaces.",
    tags: ["Next.js", "TypeScript", "WebSockets", "Recharts", "Virtualization", "RBAC"],
    bgImage: "/work-4.png",
    accent: "from-violet-600/85 to-indigo-900/90",
    link: "",
    isCaseStudy: true,
  },
  {
    title: "Interview Screener — AI Recruitment",
    category: "AI & SaaS",
    role: "Frontend Developer @ Klizo Solutions",
    metric: "End-to-End ATS & AI",
    shortDesc:
      "Autonomous hiring pipeline with resume parsing, ATS job-fit scoring, calendar scheduling, payments, and AI interview scorecards.",
    fullDesc:
      "Built the complete end-to-end autonomous recruitment frontend using React.js and Bootstrap CSS. Implemented resume parsing with ATS & job-fit scoring views, calendar interview scheduling, secure payment gateway checkout integration, and AI agent interview evaluation dashboards with automated pass/fail reports.",
    tags: ["React.js", "Bootstrap", "ATS Scoring", "Payment Gateway", "AI Evaluation"],
    bgImage: "/work-2.png",
    accent: "from-fuchsia-600/85 to-purple-900/90",
    link: "",
    isCaseStudy: true,
  },
  {
    title: "hCalls — AI Mock Interview Platform",
    category: "AI & SaaS",
    role: "Frontend Developer @ Klizo Solutions",
    metric: "Conversational AI",
    shortDesc:
      "Interactive conversational UI enabling real-time mock interview sessions with an AI agent and automated feedback scorecards.",
    fullDesc:
      "Developed the web application for hCalls, designing low-friction conversational UI flows that let candidates run real-time interview practice sessions with an interactive AI agent, paired with structured performance feedback scorecards and actionable insights.",
    tags: ["React.js", "Conversational UI", "AI Agent", "Feedback Scorecards"],
    bgImage: "/work-2.png",
    accent: "from-cyan-600/85 to-slate-900/90",
    link: "",
    isCaseStudy: true,
  },
  {
    title: "Klizo Solutions — Motion Web & Perf",
    category: "Web & Freelance",
    role: "Frontend Developer @ Klizo Solutions",
    metric: "+60% Lighthouse",
    shortDesc:
      "Heavily animated corporate agency website built with GSAP and Framer Motion, engineered to eliminate frame drops.",
    fullDesc:
      "Developed a visually rich, heavily animated agency website using GSAP and Framer Motion. Audited and optimized the animation rendering pipeline, GPU compositing, and asset delivery—eliminating frame drops and boosting Lighthouse performance scores by 60%.",
    tags: ["GSAP", "Framer Motion", "Next.js", "Lighthouse Optimization"],
    bgImage: "/work-3.png",
    accent: "from-amber-600/85 to-stone-900/90",
    link: "",
    isCaseStudy: true,
  },
  {
    title: "LMS Learning Platform",
    category: "Dashboards & LMS",
    role: "Personal / Featured Build",
    metric: "Live Demo",
    shortDesc:
      "Full-featured Learning Management System built with React, Tailwind CSS, React Router, Context API, and Clerk auth.",
    fullDesc:
      "A responsive Learning Management System built with React, Tailwind CSS, React Router, Context API, and Clerk authentication—featuring course discovery, student enrollments, progress tracking, and instructor management.",
    tags: ["React.js", "Tailwind CSS", "Context API", "Clerk Auth"],
    bgImage: "/work-1.png",
    accent: "from-blue-600/85 to-slate-900/90",
    link: "https://learning-management-system-frontend.netlify.app/",
    isCaseStudy: false,
  },
  {
    title: "React Analytics Dashboard",
    category: "Dashboards & LMS",
    role: "UI & Data Viz Build",
    metric: "Live Demo",
    shortDesc:
      "Interactive analytics dashboard built with React, Tailwind CSS, and Recharts showcasing KPI cards and clean data visualization.",
    fullDesc:
      "A data-rich analytics dashboard built with React, Tailwind CSS, and Recharts, showcasing interactive multi-series charts, KPI summaries, and structured dark/light-friendly data presentation.",
    tags: ["React.js", "Tailwind CSS", "Recharts", "Data Viz"],
    bgImage: "/work-4.png",
    accent: "from-emerald-600/85 to-slate-900/90",
    link: "https://react-dashboard-design.netlify.app/",
    isCaseStudy: false,
  },
  {
    title: "Gemini AI Chat App",
    category: "AI & SaaS",
    role: "Generative AI Build",
    metric: "Live Demo",
    shortDesc:
      "Real-time conversational AI interface built with React, Tailwind CSS, Context API, and the GenAI API.",
    fullDesc:
      "A Gemini-inspired conversational AI web app built with React, Tailwind CSS, Context API, and the GenAI API, delivering prompt history, streaming-style responses, and a sleek responsive interface.",
    tags: ["React.js", "GenAI API", "Context API", "Tailwind CSS"],
    bgImage: "/work-2.png",
    accent: "from-indigo-600/85 to-slate-900/90",
    link: "https://clone-gemini-app-api.netlify.app/",
    isCaseStudy: false,
  },
  {
    title: "Rasacode IT & Digital Agency",
    category: "Web & Freelance",
    role: "Client / Agency Build",
    metric: "Live Site",
    shortDesc:
      "Modern responsive business website built with React and Bootstrap for IT, web development, and digital marketing services.",
    fullDesc:
      "Modern corporate website for Rasacode built with React and Bootstrap, presenting IT consulting, web engineering, and digital marketing services with clean responsive navigation.",
    tags: ["React.js", "Bootstrap", "Responsive Web"],
    bgImage: "/work-3.png",
    accent: "from-rose-600/85 to-slate-900/90",
    link: "https://rasacode.in/",
    isCaseStudy: false,
  },
  {
    title: "Insload Media Utility",
    category: "Web & Freelance",
    role: "Web Product",
    metric: "Live Site",
    shortDesc:
      "Fast, responsive web utility for downloading Instagram photos, videos, Reels, IGTV, and profile media.",
    fullDesc:
      "Insload is a streamlined web utility built for fast media lookup and downloading of photos, videos, Reels, and profile assets with a mobile-first responsive UI.",
    tags: ["Frontend UI", "REST API", "Responsive Design"],
    bgImage: "/work-3.png",
    accent: "from-pink-600/85 to-slate-900/90",
    link: "https://insload.com/",
    isCaseStudy: false,
  },
  {
    title: "TopClasses E-Learning Portal",
    category: "Dashboards & LMS",
    role: "Web Build",
    metric: "Live Demo",
    shortDesc:
      "Responsive educational platform built with HTML5, CSS3, and JavaScript for showcasing online classes and instructors.",
    fullDesc:
      "A clean, fast-loading responsive educational website built with semantic HTML5, modern CSS3, and vanilla JavaScript to showcase online courses and class schedules.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    bgImage: "/work-1.png",
    accent: "from-sky-600/85 to-slate-900/90",
    link: "https://topclasses.netlify.app/",
    isCaseStudy: false,
  },
];
