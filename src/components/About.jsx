import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto relative z-10" id="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="space-y-8 text-lg text-slate-muted leading-relaxed"
      >
        <div className="flex items-center gap-4 mb-10">
          {/* THE FIX: Split the headline into two colors */}
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            About <span className="text-accent">Me.</span>
          </h2>
          <div className="h-[1px] flex-1 bg-slate-muted/20" />
        </div>

        <p>
          I am a passionate developer focused on crafting clean, user-centric
          digital experiences. I thrive on solving complex problems and turning
          ideas into highly functional, scalable applications. My approach
          blends meticulous attention to detail with an eye for elegant design.
        </p>

        <p>
          Constantly exploring new technologies and architectural patterns, I
          build dynamic digital solutions that drive real value. Whether it's
          architecting a robust backend or creating fluid frontend animations, I
          prioritize writing maintainable, efficient code.
        </p>

        <p>
          When I'm not coding, I'm analyzing system architectures, exploring
          emerging tech trends, or optimizing application performance to ensure
          seamless user interactions.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
