import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import airaf from "../assets/airaf1.webp";
import { triggerVibration } from "../utils/haptics";

const Hero = () => {
  // --- 3D Hover & Gyroscope Physics Setup ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 25 });

  // --- Recalibration State ---
  const [baseline, setBaseline] = useState({ gamma: 0, beta: 45 });
  const currentRawTilt = useRef({ gamma: 0, beta: 45 });

  // --- NEW: State for Mobile Tap Image Color ---
  const [isColored, setIsColored] = useState(false);

  // --- Mobile Gyroscope Support ---
  const handleOrientation = (e) => {
    if (!e.gamma || !e.beta) return;

    currentRawTilt.current = { gamma: e.gamma, beta: e.beta };

    let deltaGamma = e.gamma - baseline.gamma;
    let deltaBeta = e.beta - baseline.beta;

    // Mobile stays at full sensitivity (30-degree range to hit the 25deg tilt limit)
    let normalizedX = Math.max(-30, Math.min(30, deltaGamma)) / 30;
    let normalizedY = Math.max(-30, Math.min(30, deltaBeta)) / 30;

    x.set(normalizedX);
    y.set(normalizedY);
  };

  useEffect(() => {
    if (window.innerWidth < 1024) {
      if (
        typeof DeviceOrientationEvent !== "undefined" &&
        typeof DeviceOrientationEvent.requestPermission !== "function"
      ) {
        window.addEventListener("deviceorientation", handleOrientation);
      }
    }
    return () =>
      window.removeEventListener("deviceorientation", handleOrientation);
  }, [baseline]);

  // --- Photo Click Handler ---
  const handlePhotoClick = async () => {
    triggerVibration(20);

    // Toggle the colored state on tap for mobile devices
    setIsColored((prev) => !prev);

    if (
      typeof DeviceOrientationEvent !== "undefined" &&
      typeof DeviceOrientationEvent.requestPermission === "function"
    ) {
      try {
        const permission = await DeviceOrientationEvent.requestPermission();
        if (permission === "granted") {
          window.addEventListener("deviceorientation", handleOrientation);
        }
      } catch (error) {
        console.error("Gyro permission error:", error);
      }
    }

    setBaseline({
      gamma: currentRawTilt.current.gamma,
      beta: currentRawTilt.current.beta,
    });

    x.set(0);
    y.set(0);
  };

  const rotateX = useTransform(mouseYSpring, [-1, 1], ["25deg", "-25deg"]);
  const rotateY = useTransform(mouseXSpring, [-1, 1], ["-25deg", "25deg"]);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Lowered sensitivity for larger screens.
    const desktopSensitivity = 0.7;

    x.set((mouseX / width - 0.5) * desktopSensitivity);
    y.set((mouseY / height - 0.5) * desktopSensitivity);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      x.set(0);
      y.set(0);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 relative overflow-hidden bg-transparent py-20">
      <div className="z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mt-12 md:mt-0">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 text-left space-y-6 order-2 lg:order-1">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              opacity: { duration: 0.6, delay: 0.3 },
              y: { duration: 0.6, delay: 0.3 },
              backgroundPosition: {
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              },
            }}
            style={{ backgroundSize: "200% 200%" }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-none bg-gradient-to-r from-accent via-slate-muted to-accent bg-clip-text text-transparent"
          >
            Mohammad Airaf
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-slate-muted text-base sm:text-lg md:text-xl max-w-xl leading-relaxed"
          >
            MERN Stack Developer specializing in highly scalable backend
            architectures and crisp frontend interfaces. Currently diving deep
            into web application security.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <motion.a
              href="#projects"
              onClick={() => triggerVibration(50)}
              whileHover={{
                scale: 1.03,
                boxShadow: "0px 0px 25px var(--color-accent)",
              }}
              whileTap={{ scale: 0.98 }}
              className="group bg-accent text-danger px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:opacity-90 cursor-pointer flex items-center gap-3"
            >
              Explore Projects
              <ArrowRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </motion.a>

            <motion.a
              href="#contact"
              onClick={() => triggerVibration(50)}
              whileHover={{
                scale: 1.03,
                backgroundColor: "var(--color-slate-light)",
              }}
              whileTap={{ scale: 0.98 }}
              className="group border border-slate-muted/30 bg-slate-light/20 text-primary px-8 py-4 rounded-lg font-semibold backdrop-blur-sm transition-all duration-300 flex items-center gap-3 cursor-pointer"
            >
              Get In Touch
              <Mail
                size={20}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-12"
              />
            </motion.a>
          </motion.div>
        </div>

        {/* Right Column: 3D Interactive Profile Photo */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2 perspective-[1000px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handlePhotoClick}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 group cursor-pointer"
          >
            <div
              className="absolute inset-0 border-2 border-dashed border-accent/30 rounded-2xl rotate-6 scale-105 animate-[spin_40s_linear_infinite]"
              style={{ transform: "translateZ(-20px)" }}
            />
            <div
              className="absolute inset-0 border border-slate-muted/50 rounded-2xl -rotate-3 scale-102"
              style={{ transform: "translateZ(-10px)" }}
            />

            <div
              className="w-full h-full rounded-2xl overflow-hidden border-2 border-slate-light bg-slate-dark shadow-2xl relative"
              style={{ transform: "translateZ(30px)" }}
            >
              <img
                src={airaf}
                alt="Mohammad Airaf"
                className={`w-full h-full object-cover transition-all duration-500 ease-out ${
                  isColored
                    ? "grayscale-0 scale-100"
                    : "grayscale scale-105 group-hover:grayscale-0 group-hover:scale-100"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-dark/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
