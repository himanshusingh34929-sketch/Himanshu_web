import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { isSafeExternalUrl } from "../utils/security";

/**
 * Cursor-tracking magnetic button for premium CTA interactions.
 */
export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  target,
  rel,
  type = "button",
  ariaLabel,
  strength = 0.3,
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: pos.x, y: pos.y },
    transition: { type: "spring", stiffness: 260, damping: 18, mass: 0.5 },
    whileTap: { scale: 0.96 },
    className: `relative inline-flex items-center justify-center cursor-pointer select-none ${className}`,
  };

  if (href) {
    const safeHref = isSafeExternalUrl(href) ? href : "#";
    const safeRel =
      target === "_blank" ? rel || "noopener noreferrer" : rel;

    return (
      <motion.a
        {...motionProps}
        href={safeHref}
        target={target}
        rel={safeRel}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
