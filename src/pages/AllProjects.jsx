import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react"; // Added ArrowLeft here
import { projectData } from "../data/Projects.js";

const AllProjects = () => {
  // Ensure the page scrolls to the top when loaded
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-transparent pt-32 pb-24 px-6 relative z-10"
    >
      <div className="max-w-4xl mx-auto">
        {/* NEW: Animated Go Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-slate-muted hover:text-accent transition-colors font-medium"
          >
            <ArrowLeft
              size={20}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Home
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 tracking-tight">
            Project <span className="text-accent">Archive</span>
          </h1>
          <p className="text-slate-muted text-lg mb-12">
            A complete list of web applications, interfaces, and security tools
            I have built.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6">
          {projectData.map((project, index) => (
            <Link to={`/project/${project.id}`} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }} // Adjusted delay so it animates after the header
                whileHover="hover"
                className="relative group flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-slate-light border border-slate-muted/20 rounded-xl overflow-hidden cursor-pointer"
              >
                {/* 1. The "Active File" Left Border Bar */}
                <motion.div
                  variants={{
                    rest: { scaleY: 0, opacity: 0 },
                    hover: { scaleY: 1, opacity: 1 },
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute left-0 top-0 bottom-0 w-1.5 bg-accent origin-top z-20"
                />

                {/* 2. Soft Gradient Background Wash */}
                <motion.div
                  variants={{
                    rest: { opacity: 0, x: -50 },
                    hover: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent pointer-events-none z-0"
                />

                {/* 3. Content Container (Slides Right on Hover) */}
                <motion.div
                  variants={{
                    rest: { x: 0 },
                    hover: { x: 12 },
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex-1 pr-8 mb-4 md:mb-0 relative z-10"
                >
                  <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="text-xs text-slate-muted">
                        {tag}
                        {tagIndex < project.tags.length - 1 ? " • " : ""}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* 4. Action Arrow (Snaps Up and Right) */}
                <motion.div
                  variants={{
                    rest: { opacity: 0.5, x: -10, y: 10 },
                    hover: { opacity: 1, x: 0, y: 0 },
                  }}
                  transition={{ duration: 0.3, ease: "backOut" }}
                  className="flex items-center text-accent relative z-10 bg-slate-dark/50 p-2 rounded-full backdrop-blur-sm"
                >
                  <ArrowUpRight size={20} />
                </motion.div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default AllProjects;
