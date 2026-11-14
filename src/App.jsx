import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const toggleTheme = () => setIsDarkMode((previous) => !previous);
  const sharedProps = { isDarkMode, onToggleTheme: toggleTheme };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home {...sharedProps} page="home" />} />
        <Route path="/about" element={<Home {...sharedProps} page="about" />} />
        <Route
          path="/projects"
          element={<Home {...sharedProps} page="projects" />}
        />
        <Route
          path="/education"
          element={<Home {...sharedProps} page="education" />}
        />
        <Route
          path="/contact"
          element={<Home {...sharedProps} page="contact" />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
