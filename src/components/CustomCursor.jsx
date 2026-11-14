import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-50">
      {/* Small Precision Dot */}
      <div
        className="fixed w-2.5 h-2.5 bg-(--color-accent) rounded-full -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 shadow-(--shadow-cursor)"
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
    </div>
  );
}
