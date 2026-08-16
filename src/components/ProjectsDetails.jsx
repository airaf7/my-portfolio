import { useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom"; // Added useLocation
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Code } from "lucide-react";
import { triggerVibration } from "../utils/haptics";
import { FaReact, FaNodeJs, FaPython } from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiTelegram,
} from "react-icons/si";

import { projectData } from "../data/projects";

const ProjectsDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation(); // Hook into the current URL

  const project = projectData.find((p) => p.id === id);

  // 1. Handle Body Scroll lock
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // 2. NEW: Listen for Navbar clicks/URL changes
  useEffect(() => {
    // If a user clicks a navbar link that adds a hash (e.g., #contact)
    // or navigates away while this is open, force the modal to close by navigating home.
    if (location.hash) {
      navigate(`/${location.hash}`); // Redirects to root with the hash so the main page scrolls
    }
  }, [location.hash, navigate]);

  if (!project) {
    navigate("/projects");
    return null;
  }

  const getTechIcon = (tagName) => {
    const tag = tagName.toLowerCase();
    if (tag.includes("react"))
      return <FaReact className="text-lg text-[#61DAFB]" />;
    if (tag.includes("node"))
      return <FaNodeJs className="text-lg text-[#339933]" />;
    if (tag.includes("express")) return <SiExpress className="text-lg" />;
    if (tag.includes("mongo"))
      return <SiMongodb className="text-lg text-[#47A248]" />;
    if (tag.includes("tailwind"))
      return <SiTailwindcss className="text-lg text-[#06B6D4]" />;
    if (tag.includes("telegram"))
      return <SiTelegram className="text-lg text-[#26A5E4]" />;
    if (tag.includes("python"))
      return <FaPython className="text-lg text-[#3776AB]" />;
    return <Code size={18} />;
  };

  const backdropVariants = {
    hidden: { opacity: 0, backdropFilter: "blur(0px)" },
    visible: {
      opacity: 1,
      backdropFilter: "blur(12px)",
      transition: { duration: 0.4 },
    },
    exit: {
      opacity: 0,
      backdropFilter: "blur(0px)",
      transition: { duration: 0.3 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, rotateX: 45, scale: 0.9, y: 60 },
    visible: {
      opacity: 1,
      rotateX: 0,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 120,
        delay: 0.1,
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
    exit: {
      opacity: 0,
      rotateX: -20,
      scale: 0.9,
      y: 40,
      transition: { duration: 0.25, ease: "easeIn" },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const tagVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 250, damping: 25 },
    },
  };

  return (
    <AnimatePresence>
      <motion.div
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-dark/80 perspective-[2000px]"
      >
        <div
          className="absolute inset-0 cursor-pointer"
          onClick={() => navigate(-1)}
        />

        <motion.div
          variants={cardVariants}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full max-w-4xl bg-slate-light border border-slate-muted/20 rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] z-10 flex flex-col max-h-[90vh]"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-accent/20 rounded-full blur-[100px] pointer-events-none"
          />

          <div className="flex justify-between items-center p-6 md:px-10 md:pt-10 border-b border-slate-muted/10 relative z-10">
            <motion.h2
              variants={contentVariants}
              className="text-3xl md:text-5xl font-bold text-primary tracking-tight"
            >
              {project.title}
            </motion.h2>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                triggerVibration(50);
                navigate(-1);
              }}
              className="p-2 bg-slate-dark text-slate-muted hover:text-accent rounded-full transition-colors"
            >
              <X size={24} />
            </motion.button>
          </div>

          <div className="p-6 md:p-10 overflow-y-auto relative z-10 custom-scrollbar">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <motion.div variants={contentVariants}>
                  <h3 className="text-xl font-semibold text-primary mb-4">
                    Project Overview
                  </h3>
                  <p className="text-slate-muted text-lg leading-relaxed mb-8">
                    {project.description}
                  </p>
                </motion.div>

                <motion.div
                  variants={contentVariants}
                  className="flex flex-wrap gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-accent text-danger px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink size={18} /> Live Deployment
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 border border-slate-muted/30 bg-slate-dark text-primary px-6 py-3 rounded-lg font-semibold hover:border-accent transition-colors"
                  >
                    <Code size={18} /> View Repository
                  </motion.button>
                </motion.div>
              </div>

              <div>
                <motion.h3
                  variants={contentVariants}
                  className="text-xl font-semibold text-primary mb-4"
                >
                  Technology Stack
                </motion.h3>

                <motion.div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, index) => (
                    <motion.span
                      key={index}
                      variants={tagVariants}
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: "var(--color-accent)",
                        color: "var(--color-danger)",
                      }}
                      className="flex items-center gap-2 bg-slate-dark text-primary px-4 py-2 rounded-lg text-sm font-medium border border-slate-muted/20 transition-colors cursor-default shadow-sm"
                    >
                      {getTechIcon(tag)}
                      <span>{tag}</span>
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectsDetails;
