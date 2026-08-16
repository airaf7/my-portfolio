import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { triggerVibration } from "../utils/haptics";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaDocker,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaLinux,
  FaAws,
  FaJava,
  FaStar,
  FaRegStar,
} from "react-icons/fa";
import { X } from "lucide-react";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiBootstrap,
  SiCplusplus,
  SiPostman,
  SiKalilinux,
  SiNetlify,
  SiRailway,
  SiVercel,
  SiJsonwebtokens,
  SiMongoose,
  SiPostgresql,
  SiRedis,
  SiFirebase,
  SiGithubactions,
  SiNginx,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const techCategories = [
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        icon: FaReact,
        color: "#61DAFB",
        rating: 3,
        description:
          "Building crisp, highly responsive user interfaces using modern functional components and hooks. I focus on optimizing re-renders, managing complex global state, and ensuring seamless integration with RESTful APIs to deliver a smooth, single-page application experience.",
        projects: ["AuraShop", "Ag Sahara"],
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "#F7DF1E",
        rating: 3,
        description:
          "Leveraging the core engine of the web to write efficient, asynchronous logic and complex DOM manipulations. My experience spans from writing vanilla JS utilities to architecting robust, modular codebases that power both frontend interfaces and backend Node.js servers.",
        projects: ["AuraShop", "Code Echo", "Ag Sahara"],
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#06B6D4",
        rating: 3,
        description:
          "Rapidly designing highly scalable, mobile-first layouts using utility classes. I focus on maintaining consistent design systems, creating custom animations, and ensuring pixel-perfect responsiveness across all screen sizes without the bloat of traditional CSS files.",
        projects: ["Code Echo", "Portfolio"],
      },
      {
        name: "HTML5",
        icon: FaHtml5,
        color: "#E34F26",
        rating: 3,
        description:
          "Structuring web content with a strong emphasis on semantic tags and modern web accessibility (a11y) standards. I ensure that applications are properly indexed by search engines and provide a flawless, intuitive experience for users relying on assistive technologies.",
        projects: ["All Web Projects"],
      },
      {
        name: "CSS3",
        icon: FaCss3Alt,
        color: "#1572B6",
        rating: 3,
        description:
          "Crafting engaging user experiences through advanced styling, fluid grid layouts, and custom keyframe animations. I implement modern design paradigms, focusing on visual hierarchy, cross-browser compatibility, and seamless transitions to make interfaces feel alive.",
        projects: ["AuraShop", "Code Echo"],
      },
      {
        name: "Bootstrap",
        icon: SiBootstrap,
        color: "#7952B3",
        rating: 2,
        description:
          "Quickly scaffolding responsive components and complex grid systems for rapid prototyping and legacy project maintenance. I utilize its extensive component library to deliver consistent, functional user interfaces when development speed is the absolute top priority.",
        projects: ["Legacy Projects"],
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Node.js",
        icon: FaNodeJs,
        color: "#339933",
        rating: 3,
        description:
          "Architecting highly scalable, event-driven backend systems that handle asynchronous I/O efficiently. I specialize in building robust server-side applications, managing heavy data processing, and creating secure environments that power dynamic frontend interfaces.",
        projects: ["Ag Sahara", "Backend Architectures"],
      },
      {
        name: "Express.js",
        icon: SiExpress,
        color: "#ffffff",
        rating: 3,
        description:
          "Designing intuitive RESTful APIs, configuring robust middleware pipelines, and handling complex server routing. I focus on clean controller logic, structured error handling, and secure endpoint management to serve data seamlessly to client applications.",
        projects: ["Ag Sahara", "API Services"],
      },
      {
        name: "Mongoose",
        icon: SiMongoose,
        color: "#880000",
        rating: 2,
        description:
          "Implementing strict Object Data Modeling (ODM) for MongoDB to enforce data validation and structured database schemas. I write highly optimized database queries, manage complex aggregations, and ensure data integrity across various application models.",
        projects: ["Backend Architectures"],
      },
      {
        name: "JWT",
        icon: SiJsonwebtokens,
        color: "#FB015B",
        rating: 2,
        description:
          "Implementing secure, stateless user authentication and authorization workflows. I handle token generation, secure cookie storage, and role-based route protection to ensure that sensitive application data and administrative areas remain strictly protected.",
        projects: ["Auth Systems", "Ag Sahara"],
      },
    ],
  },
  {
    title: "Database",
    skills: [
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "#47A248",
        rating: 3,
        description:
          "Designing flexible, schema-less NoSQL database architectures tailored for modern web applications. I manage complex data flows, optimize query performance through strategic indexing, and structure collections to scale effortlessly with growing user demands.",
        projects: ["All MERN Projects"],
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        color: "#4169E1",
        rating: 2,
        description:
          "Working with robust relational database management systems to handle highly structured data and complex table joins. I focus on maintaining strict data integrity through rigid schemas, ACID compliance, and writing efficient SQL queries.",
        projects: ["Learning / Practice"],
      },
      {
        name: "Redis",
        icon: SiRedis,
        color: "#DC382D",
        rating: 1,
        description:
          "Integrating ultra-fast, in-memory data structure stores to drastically improve overall application performance. I utilize Redis for lightning-fast caching of repetitive database queries and efficiently managing active user session states.",
        projects: ["Performance Optimization"],
      },
      {
        name: "Firebase",
        icon: SiFirebase,
        color: "#FFCA28",
        rating: 2,
        description:
          "Leveraging comprehensive cloud suites for rapid application development, including real-time databases and instant authentication. I use it to quickly deploy functional prototypes and manage live data synchronization across connected client apps.",
        projects: ["Early Projects"],
      },
    ],
  },
  {
    title: "Programming Languages",
    skills: [
      {
        name: "C++",
        icon: SiCplusplus,
        color: "#00599C",
        rating: 3,
        description:
          "Utilizing low-level memory management and object-oriented principles to solve complex algorithmic challenges. My focus includes implementing efficient Data Structures, optimizing performance-critical operations, and solidifying core computer science concepts.",
        projects: ["Academic / DSA"],
      },
      {
        name: "Java",
        icon: FaJava,
        color: "#f8981d",
        rating: 2,
        description:
          "Applying strong object-oriented programming paradigms to build structured, highly maintainable, and platform-independent software applications. I focus on strict type safety, deep inheritance structures, and utilizing the extensive Java ecosystem.",
        projects: ["Academic Projects"],
      },
      {
        name: "Python",
        icon: FaPython,
        color: "#3776AB",
        rating: 2,
        description:
          "Writing clean, readable scripts for task automation, heavy data processing, and rapid backend prototyping. I leverage Python's massive ecosystem of specialized libraries to solve unique problems, parse datasets, and integrate with external APIs effortlessly.",
        projects: ["Scripts / Automation"],
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        color: "#3178C6",
        rating: 2,
        description:
          "Enhancing standard JavaScript codebases with strict static typing to catch potential errors during development rather than at runtime. I define comprehensive data interfaces, making large-scale projects highly maintainable and self-documenting.",
        projects: ["Modern React Apps"],
      },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      {
        name: "Git",
        icon: FaGitAlt,
        color: "#F05032",
        rating: 3,
        description:
          "Managing version control with a strong focus on clean commit histories, descriptive logging, and strategic branching. I confidently handle complex code merges, track precise feature progression, and ensure safe rollbacks for reliable deployment.",
        projects: ["All Projects"],
      },
      {
        name: "GitHub",
        icon: FaGithub,
        color: "#ffffff",
        rating: 3,
        description:
          "Hosting secure source code, managing agile project boards, and collaborating through structured pull requests and code reviews. I utilize GitHub's ecosystem to document project architectures and trigger automated CI/CD deployment workflows.",
        projects: ["All Projects"],
      },
      {
        name: "VS Code",
        icon: VscVscode,
        color: "#007ACC",
        rating: 3,
        description:
          "Utilizing a highly customized IDE environment loaded with advanced debugging tools, intelligent code completion, and integrated terminal workflows. I optimize my daily workspace with specialized extensions to maximize coding efficiency and output quality.",
        projects: ["Daily Workflow"],
      },
      {
        name: "Postman",
        icon: SiPostman,
        color: "#FF6C37",
        rating: 3,
        description:
          "Rigorously testing complex API endpoints, deeply analyzing request and response payloads, and securely managing varied environment variables. I document API behaviors to ensure seamless integration between my frontend interfaces and backend servers.",
        projects: ["Backend Development"],
      },
      {
        name: "Kali Linux",
        icon: SiKalilinux,
        color: "#557C94",
        rating: 2,
        description:
          "Diving deep into web application security, rigorous vulnerability assessments, and foundational penetration testing. I utilize its built-in security toolset to proactively understand attack vectors and ultimately write far more secure, resilient web code.",
        projects: ["Security Research"],
      },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    skills: [
      {
        name: "AWS",
        icon: FaAws,
        color: "#FF9900",
        rating: 1,
        description:
          "Provisioning and securely managing fundamental cloud infrastructure to support scalable web applications. My experience includes configuring essential compute instances, managing secure cloud storage, and understanding distributed architectures.",
        projects: ["Cloud Learning"],
      },
      {
        name: "Docker",
        icon: FaDocker,
        color: "#2496ED",
        rating: 2,
        description:
          "Containerizing complex applications to guarantee fully consistent runtime environments across local development, testing, and live production. I write custom Dockerfiles to eliminate the frustrating 'it works on my machine' problem entirely.",
        projects: ["Deployment Setup"],
      },
      {
        name: "Netlify",
        icon: SiNetlify,
        color: "#00C7B7",
        rating: 3,
        description:
          "Deploying blazing-fast frontend applications and static sites with incredibly seamless continuous integration. I configure automated build triggers directly from GitHub repositories and properly manage environment variables for optimal delivery.",
        projects: ["Ag Sahara Frontend"],
      },
      {
        name: "Railway",
        icon: SiRailway,
        color: "#0B0D0E",
        rating: 3,
        description:
          "Hosting highly complex backend Node.js architectures and managing cloud-based databases with absolute minimal configuration friction. I utilize Railway for rapid server deployments, managing secure environments, and ensuring production API uptime.",
        projects: ["Ag Sahara Backend"],
      },
      {
        name: "Nginx",
        icon: SiNginx,
        color: "#009639",
        rating: 1,
        description:
          "Configuring high-performance web servers, setting up secure reverse proxies, and properly managing SSL certificates. I use Nginx to efficiently route incoming HTTP traffic and serve static assets to optimize overall server response times.",
        projects: ["Server Configuration"],
      },
    ],
  },
];

const StarRating = ({ rating, color }) => {
  return (
    <div className="flex gap-1 mt-2">
      {[1, 2, 3].map((star) => (
        <span key={star}>
          {star <= rating ? (
            <FaStar style={{ color: color }} className="text-sm" />
          ) : (
            <FaRegStar className="text-sm text-slate-muted/30" />
          )}
        </span>
      ))}
    </div>
  );
};

const SkillBadge = ({ skill, isMobile, onClick }) => {
  const Icon = skill.icon;
  const randomDuration = 2 + Math.random();
  const randomDelay = Math.random() * 2;

  return (
    <motion.div
      onClick={() => {
        triggerVibration(50);
        onClick(skill);
      }}
      animate={
        isMobile
          ? {
              boxShadow: [
                `0px 0px 0px ${skill.color}00`,
                `0px 0px 10px ${skill.color}50`,
                `0px 0px 0px ${skill.color}00`,
              ],
              borderColor: [
                "rgba(148, 163, 184, 0.2)",
                skill.color,
                "rgba(148, 163, 184, 0.2)",
              ],
            }
          : {
              boxShadow: `0px 0px 0px ${skill.color}00`,
              borderColor: "rgba(148, 163, 184, 0.2)",
              backgroundColor: "rgba(15, 23, 42, 0.5)",
            }
      }
      transition={
        isMobile
          ? {
              duration: randomDuration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: randomDelay,
            }
          : { duration: 0.2 }
      }
      whileHover={
        !isMobile
          ? {
              scale: 1.05,
              y: -2,
              backgroundColor: `${skill.color}15`,
              borderColor: skill.color,
              boxShadow: `0px 0px 15px ${skill.color}50`,
            }
          : {}
      }
      className="flex items-center gap-2 px-3 py-2 bg-slate-dark/50 border-solid border rounded-lg cursor-pointer transition-colors"
    >
      <Icon className="text-lg" style={{ color: skill.color }} />
      <span className="text-sm font-medium text-slate-muted transition-colors">
        {skill.name}
      </span>
    </motion.div>
  );
};

const TechStack = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (selectedSkill) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [selectedSkill]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };
  // ... (keep all your states, arrays, and sub-components exactly the same) ...

  return (
    <>
      {/* 
        MODAL MOVED OUTSIDE THE SECTION
        This breaks it out of the stacking context so z-[1000] actually works globally!
      */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-dark/80"
          >
            <div
              className="absolute inset-0"
              onClick={() => setSelectedSkill(null)}
            />

            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-md bg-slate-light border border-slate-muted/20 rounded-2xl p-6 md:p-8 shadow-2xl z-10 overflow-hidden"
            >
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-20 pointer-events-none"
                style={{ backgroundColor: selectedSkill.color }}
              />

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div
                    className="p-3 rounded-xl bg-slate-dark border border-slate-muted/10 flex items-center justify-center"
                    style={{
                      boxShadow: `0px 4px 20px ${selectedSkill.color}30`,
                    }}
                  >
                    <selectedSkill.icon
                      className="text-4xl"
                      style={{ color: selectedSkill.color }}
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-primary">
                      {selectedSkill.name}
                    </h3>
                    <StarRating
                      rating={selectedSkill.rating}
                      color={selectedSkill.color}
                    />
                  </div>
                </div>

                <button
                  onClick={() => {
                    triggerVibration(30);
                    setSelectedSkill(null);
                  }}
                  className="p-2 bg-slate-dark text-slate-muted hover:text-primary rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 relative z-10">
                <div>
                  <h4 className="text-sm font-semibold text-slate-muted uppercase tracking-wider mb-2">
                    Experience
                  </h4>
                  <p className="text-primary leading-relaxed text-lg">
                    {selectedSkill.description}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ORIGINAL SECTION CONTINUES HERE */}
      <section
        className="py-16 px-6 max-w-7xl mx-auto bg-transparent relative z-10"
        id="tech-stack"
      >
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-primary mb-4"
          >
            Technical <span className="text-accent">Arsenal</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-muted text-lg max-w-2xl mx-auto"
          >
            The tools and technologies I use to build secure, scalable, and
            high-performance applications. Click any technology to see my
            experience.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {techCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="flex flex-col p-6 bg-slate-light/5 border border-slate-muted/20 rounded-2xl backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-primary mb-4 pb-2 border-b border-slate-muted/20">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBadge
                    key={skillIndex}
                    skill={skill}
                    isMobile={isMobile}
                    onClick={setSelectedSkill}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
};

export default TechStack;
