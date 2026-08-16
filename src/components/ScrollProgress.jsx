import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  // Adds a smooth physics spring to the scroll bar so it glides
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-[9999] origin-left"
      style={{
        scaleX,
        backgroundColor: "var(--color-accent)",
        boxShadow: "0 0 10px var(--color-accent)",
      }}
    />
  );
};

export default ScrollProgress;
