import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projectData } from "../data/Projects.js";
import { triggerVibration } from "../utils/haptics";

gsap.registerPlugin(ScrollTrigger);

// ----------------------------------------------------------------------
// 1. 3D Parallax Tilt Card Component
// ----------------------------------------------------------------------
const TiltCard = ({ project, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <Link
      to={`/project/${project.id}`}
      className={`gsap-reveal-card block h-full outline-none perspective-[1000px] ${index === 0 ? "block" : "hidden lg:block"}`}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="bg-slate-light p-8 rounded-xl border border-slate-muted/20 flex flex-col justify-between h-full relative overflow-hidden group cursor-pointer shadow-xl transition-shadow hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
      >
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%)",
            left: glareX,
            top: glareY,
            transform: "translate(-50%, -50%)",
            width: "200%",
            height: "200%",
          }}
        />

        <div className="absolute inset-2 border border-accent/20 rounded-lg pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

        <div
          className="relative z-20 flex flex-col h-full transform-gpu"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-semibold text-primary group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>

            <div className="text-slate-muted group-hover:text-accent group-hover:rotate-12 transition-all duration-300 bg-slate-dark/50 p-1.5 rounded-full backdrop-blur-sm">
              <ArrowUpRight size={22} />
            </div>
          </div>

          <p className="text-sm text-slate-muted group-hover:text-primary transition-colors duration-300 leading-relaxed mb-8">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="bg-slate-dark text-primary text-xs px-3 py-1.5 rounded-full font-medium border border-slate-muted/30 shadow-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

// ----------------------------------------------------------------------
// 2. Main Projects Section
// ----------------------------------------------------------------------
const Projects = () => {
  const containerRef = useRef(null);
  const featuredProjects = projectData.slice(0, 3);

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll(".gsap-reveal-card");
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="projects"
      ref={containerRef}
      // THE FIX: Changed bg-slate-dark to bg-transparent below
      className="py-24 px-6 max-w-6xl mx-auto bg-transparent relative z-10"
    >
      <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center tracking-tight text-primary">
        Featured <span className="text-accent">Projects</span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {featuredProjects.map((project, index) => (
          <TiltCard key={index} project={project} index={index} />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <Link to="/projects">
          <motion.button
            onClick={() => triggerVibration(50)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 bg-transparent border-2 border-accent text-accent px-8 py-3 rounded-full font-semibold hover:bg-accent hover:text-danger transition-colors"
          >
            Explore Full Archive <ArrowRight size={20} />
          </motion.button>
        </Link>
      </div>
    </section>
  );
};

export default Projects;
