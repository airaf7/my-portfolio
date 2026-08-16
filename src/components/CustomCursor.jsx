import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide the default browser cursor
    document.body.style.cursor = "none";

    let timeoutId;

    const updatePosition = (e) => {
      // Safely get coordinates whether it is a mouse click or a mobile screen tap
      const x = e.clientX ?? e.touches?.[0]?.clientX;
      const y = e.clientY ?? e.touches?.[0]?.clientY;

      if (x !== undefined && y !== undefined) {
        setMousePosition({ x, y });
      }

      // Wake the cursor up as soon as they interact
      setIsVisible(true);

      // Check if it is a mobile screen (under 768px wide)
      if (window.innerWidth < 768) {
        // Clear the old timer and start a fresh 1.5 second countdown
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => setIsVisible(false), 1500);
      }
    };

    const handleMouseOver = (e) => {
      const isClickable =
        e.target.tagName?.toLowerCase() === "a" ||
        e.target.tagName?.toLowerCase() === "button" ||
        e.target.closest("a") ||
        e.target.closest("button");

      setIsHovering(!!isClickable);
    };

    // We must listen for touch events now, not just mouse events!
    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("touchmove", updatePosition);
    window.addEventListener("touchstart", updatePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("touchmove", updatePosition);
      window.removeEventListener("touchstart", updatePosition);
      window.removeEventListener("mouseover", handleMouseOver);
      clearTimeout(timeoutId); // Clean up the timer to prevent memory leaks
    };
  }, []);

  return (
    <>
      {/* The trailing outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-accent pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? "var(--color-accent)" : "transparent",
          // The logic check: If it's invisible, opacity is 0. Otherwise, do the normal hover math.
          opacity: !isVisible ? 0 : isHovering ? 0.2 : 1,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      />

      {/* The precise inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-accent pointer-events-none z-[10000]"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          opacity: !isVisible ? 0 : isHovering ? 0 : 1,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.05 }}
      />
    </>
  );
};

export default CustomCursor;
