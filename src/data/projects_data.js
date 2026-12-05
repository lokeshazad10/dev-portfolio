import drawDesignCover from "../assets/Project_Images/drawdesign.png";
import linksAddaCover from "../assets/Project_Images/linksadda.png";
import marvelCover from "../assets/Project_Images/marvel_site.webp";
import shopCover from "../assets/Project_Images/E_Commerce_site.webp";

export const PROJECTS = [
  {
    title: "LinksAdda",
    coverImage: linksAddaCover,
    featured: true,
    category: "Link-in-Bio Micro-SaaS",
    description:
      "Engineered a full-stack link-management platform that lets creators aggregate and customize multiple links under a single public profile URL. Built secure authentication, link-routing APIs, relational PostgreSQL data models, and a responsive creator dashboard.",
    tech: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "Vercel",
      "Render",
    ],
    liveUrl: "https://linksadda.vercel.app/",
  },
  {
    title: "DrawDesign",
    coverImage: drawDesignCover,
    featured: true,
    category: "Open-Source Maintainer",
    period: "2026 – Present",
    description:
      "Architected and maintained a client-side whiteboard and diagramming application with custom canvas rendering, element normalization, and keyboard shortcut workflows. Managed GitHub Actions CI, reviewed pull requests, and collaborated with external contributors on geometry rendering and UI features.",
    tech: [
      "Canvas Rendering",
      "Element Normalization",
      "Keyboard Shortcuts",
      "GitHub Actions",
    ],
    liveUrl: "https://drawdesign.vercel.app/",
    githubUrl: "https://github.com/drawdesign",
  },
  {
    title: "Shop.co",
    coverImage: shopCover,
    featured: true,
    category: "Modern Web Storefront",
    description:
      "Comprehensive e-commerce application featuring product filtering, cart persistence, fluid UI states, and responsive checkout flows.",
    tech: ["React.js", "Tailwind CSS", "Context API"],
    liveUrl: "https://shopco10.vercel.app/",
    githubUrl: "https://github.com/lokeshazad10/E-Commerce-Website",
  },
  {
    title: "Marvel Animated Website",
    coverImage: marvelCover,
    category: "Landing Page",
    description:
      " This project is a cinematic, Marvel-inspired animated landing page built with HTML, CSS, and JavaScript. It features interactive character transitions, animated text, layered image effects, and a smooth hero section that changes between Spider-Man, Iron Man, Black Panther, Hulk, and Loki using GSAP and Shery.js. Itʼs a stylish static frontend demo focused on motion design and visual storytelling rather than backend functionality. ",
    tech: ["HTML5", "CSS3", "Shery js", "GSAP"],
    liveUrl: "https://marvel-animated-website.vercel.app/",
    githubUrl: "https://github.com/lokeshazad10/Marvel-Animated-Website",
  },
  {
    title: "Pasta Maniac",
    category: "Restaurant Experience",
    description:
      "High-performance animated food brand showcase with silky GSAP scroll interactions, custom product showcases, and interactive menus.",
    tech: ["HTML5", "CSS3", "GSAP", "JavaScript"],
    liveUrl: "https://pastamaniac.netlify.app/",
    githubUrl: "https://github.com/lokeshazad10/restaurant-website",
  },
  {
    title: "react-notifier-toast",
    category: "React Toast Notification Package",
    description:
      "Built and published a reusable React toast notification library with customizable positioning, auto-dismiss timers, and smooth animation transitions. Packaged for npm with a lightweight bundle and straightforward API integration.",
    tech: ["React.js", "JavaScript (ES6+)", "CSS3", "npm"],
    liveUrl: "https://www.npmjs.com/package/react-notifier-toast",
    liveLinkLabel: "npm package",
  },
  {
    title: "Skills",
    category: "AI Agent & Developer Skills",
    description:
      "Authored and maintained a curated repository of modular instruction skills and structured guidelines for AI coding agents, including compliance and domain-specific drafting workflows.",
    tech: ["Markdown", "AI Agent Workflows", "GitHub"],
    githubUrl: "https://github.com/lokeshazad10/skills",
  },
];