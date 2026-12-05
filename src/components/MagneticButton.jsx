import { useRef, useState } from "react";

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
}) {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.35;
    const deltaY = (e.clientY - centerY) * 0.35;
    setOffset({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setOffset({ x: 0, y: 0 });
  };

  const Component = href ? "a" : "button";

  return (
    <Component
      ref={btnRef}
      href={href}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${
          isHovered ? 1.035 : 1
        })`,
        transition: isHovered
          ? "transform 0.12s ease-out"
          : "transform 0.45s cubic-bezier(0.2, 0, 0, 1)",
      }}
      className={`inline-flex items-center justify-center font-medium transition-colors select-none will-change-transform ${className}`}
    >
      {children}
    </Component>
  );
}
