import { motion } from "framer-motion";

const PreLoader = () => {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-dark select-none perspective-[800px]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="relative w-32 h-32 flex items-center justify-center mb-8"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* The Core */}
        <motion.div
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-6 h-6 bg-accent rounded-full shadow-[0_0_30px_var(--color-accent)] z-10"
        />

        {/* Orbit Ring 1 (X Axis) */}
        <motion.div
          animate={{ rotateX: [0, 360], rotateY: [60, 60] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute w-full h-full border-[2px] border-slate-muted/40 rounded-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Orbital Node */}
          <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_white]" />
        </motion.div>

        {/* Orbit Ring 2 (Y Axis) */}
        <motion.div
          animate={{ rotateY: [0, 360], rotateX: [60, 60] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute w-full h-full border-[2px] border-accent/40 rounded-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-accent rounded-full -translate-x-1/2 translate-y-1/2 shadow-[0_0_10px_var(--color-accent)]" />
        </motion.div>

        {/* Orbit Ring 3 (Z Axis offset) */}
        <motion.div
          animate={{ rotateZ: [0, 360], rotateX: [45, 45], rotateY: [45, 45] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute w-full h-full border-[2px] border-danger/40 rounded-full"
          style={{ transformStyle: "preserve-3d" }}
        />
      </div>

      <div className="flex gap-1 items-center font-mono text-slate-muted text-sm tracking-widest uppercase">
        Initializing
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
        >
          .
        </motion.span>
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
        >
          .
        </motion.span>
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
        >
          .
        </motion.span>
      </div>
    </motion.div>
  );
};

export default PreLoader;
