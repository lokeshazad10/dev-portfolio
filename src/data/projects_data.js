import marvelCover from "../assets/Project_Images/marvel_site.webp";
import shopCover from "../assets/Project_Images/E_Commerce_site.webp";

export const PROJECTS = [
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
    title: "Shop.co eCommerce",
    coverImage: shopCover,
    category: "Modern Web Storefront",
    description:
      "Comprehensive e-commerce application featuring product filtering, cart persistence, fluid UI states, and responsive checkout flows.",
    tech: ["React.js", "Tailwind CSS", "Context API"],
    liveUrl: "https://shopco10.vercel.app/",
    githubUrl: "https://github.com/lokeshazad10/E-Commerce-Website",
  },
];