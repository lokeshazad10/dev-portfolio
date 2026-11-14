# Lokesh Azad — Personal Portfolio

This repository contains my personal developer portfolio website. Built with React, Vite, and Tailwind CSS, it showcases my projects, skills, education, and contact details.

## Features

- Fully responsive portfolio landing page
- Glassmorphism-inspired dark/light theme toggle
- Animated hero section and marquee skill list
- Project cards with hover tilt effects
- About, education, work, and contact sections
- Contact form UI with success state interaction
- Custom cursor and magnetic interaction effects

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- Lucide React icons

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Build for production:

   ```bash
   npm run build
   ```

4. Preview the production build:

   ```bash
   npm run preview
   ```

## Project Structure

```bash
src/
├── App.jsx                         # Routes and shared theme state
├── main.jsx                        # Application entry point
├── index.css                       # Global styles and Tailwind entry
├── assets/
│   └── Project_Images/
├── components/
│   ├── layout/                     # Shared site chrome
│   ├── projects/                   # Project-specific UI
│   ├── sections/                   # Independently maintained page sections
│   ├── CustomCursor.jsx
│   ├── Dotgrid.jsx
│   ├── MagneticButton.jsx
│   └── ProjectCard.jsx
├── data/                           # Portfolio content
│   ├── highlight_data.js
│   ├── projects_data.js
│   └── skills_data.js
├── pages/                          # Route-level page composition
│   └── Home.jsx
└── styles/
    └── theme.css                   # Theme tokens
```

## Notes

This is my personal portfolio repository, not a portfolio template. Portfolio content is maintained in `src/data/`. Route-level composition lives in `src/pages/`, while shared layout and page sections are split into focused components under `src/components/`.

## License

This project is for personal portfolio use and is open for customization.
