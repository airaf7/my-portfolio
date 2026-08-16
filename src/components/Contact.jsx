import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Send, Check, MapPin, Copy } from "lucide-react";
import { triggerVibration } from "../utils/haptics";

const FloatingParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: Math.random() * 15 + 15,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            top: p.top,
            left: p.left,
            backgroundColor: "var(--color-accent)",
            willChange: "transform, opacity",
          }}
          animate={{
            y: [0, -150],
            x: [0, Math.random() * 50 - 25],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 opacity-10"
        style={{ backgroundColor: "var(--color-accent)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 opacity-10"
        style={{ backgroundColor: "var(--color-accent)" }}
      />
    </div>
  );
};

const AnimatedInput = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  isTextArea,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isActive = isFocused || value.length > 0;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 },
      }}
      className="relative mb-8 group"
    >
      <motion.label
        initial={false}
        animate={{
          y: isActive ? -26 : 0,
          x: isActive ? -4 : 0,
          scale: isActive ? 0.85 : 1,
          color: isActive ? "var(--color-accent)" : "var(--color-slate-muted)",
        }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="absolute left-5 top-4 pointer-events-none origin-left bg-slate-dark/90 px-2 rounded backdrop-blur-sm z-10"
      >
        {label}
      </motion.label>

      <motion.div
        whileHover={{ y: -2, backgroundColor: "rgba(255, 255, 255, 0.04)" }}
        animate={{
          backgroundColor: isFocused
            ? "rgba(255, 255, 255, 0.08)"
            : "rgba(255, 255, 255, 0.02)",
          boxShadow: isFocused
            ? "0 8px 32px -8px rgba(0,0,0,0.3)"
            : "0 0px 0px rgba(0,0,0,0)",
          borderColor: isFocused
            ? "rgba(255,255,255,0.1)"
            : "rgba(148, 163, 184, 0.15)",
        }}
        transition={{ duration: 0.2 }}
        className="rounded-xl overflow-hidden border backdrop-blur-md relative transition-shadow"
      >
        {isTextArea ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full bg-transparent text-primary px-5 py-4 min-h-[140px] outline-none resize-none relative z-20"
          />
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full bg-transparent text-primary px-5 py-4 outline-none relative z-20"
          />
        )}

        <motion.div
          initial={false}
          animate={{ scaleX: isFocused ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          style={{ backgroundColor: "var(--color-accent)" }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left z-30"
        />
      </motion.div>
    </motion.div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    triggerVibration(50);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "0d8d1eff-6c14-4344-8db4-2f0efc18ba39",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: "Portfolio Contact Form",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitting(false);
        setIsSubmitted(true);
        triggerVibration([50, 50, 50]);
        setFormData({ name: "", email: "", message: "" });

        setTimeout(() => setIsSubmitted(false), 3000);
      } else {
        console.error("Submission failed:", result);
        setIsSubmitting(false);
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Network Error:", error);
      setIsSubmitting(false);
      triggerVibration([100, 50, 100]);
      alert("Network error. Please check your connection and try again.");
    }
  };

  const handleCopy = async (value, field) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = value;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }

      triggerVibration([30, 50, 30]);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error("Copy failed: ", err);
    }
  };

  const contactMethods = [
    {
      id: "email",
      icon: Mail,
      label: "Email",
      value: "airaf0151@gmail.com",
      copyable: true,
      hoverColor: "#ec4899", // Pink
    },
    {
      id: "phone",
      icon: Phone,
      label: "Phone",
      value: "+91 8530455582",
      copyable: true,
      hoverColor: "#0ea5e9", // Sky Blue
    },
    {
      id: "location",
      icon: MapPin,
      label: "Location",
      value: "Nagpur, India",
      copyable: true,
      hoverColor: "#a855f7", // Purple
    },
  ];

  return (
    <section
      className="py-24 px-6 max-w-6xl mx-auto relative z-10"
      id="contact"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-slate-dark/50 border border-slate-muted/20 rounded-3xl backdrop-blur-xl overflow-hidden shadow-xl relative"
      >
        <FloatingParticles />

        <div className="grid grid-cols-1 lg:grid-cols-5 relative z-10">
          <div className="lg:col-span-2 p-10 lg:p-12 flex flex-col justify-center relative border-b lg:border-b-0 lg:border-r border-slate-muted/10 bg-transparent">
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-primary mb-4">
                Let's connect.
              </h2>
              <p className="text-slate-muted mb-12 leading-relaxed">
                Whether you have a specific project in mind or just want to
                explore possibilities, I'm ready to chat.
              </p>

              <div className="space-y-8">
                {contactMethods.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedField === item.id;

                  return (
                    <motion.div
                      key={item.id}
                      onClick={() =>
                        item.copyable && handleCopy(item.value, item.id)
                      }
                      initial="idle"
                      // IF IS COPIED IS TRUE: Force hover state to stay "copied" (Green)
                      whileHover={
                        item.copyable ? (isCopied ? "copied" : "hover") : "idle"
                      }
                      animate={isCopied ? "copied" : "idle"}
                      variants={{
                        idle: { x: 0 },
                        hover: { x: 5 },
                        copied: { x: 0 },
                      }}
                      className={`flex items-center gap-5 transition-colors ${
                        item.copyable ? "cursor-pointer" : ""
                      }`}
                    >
                      {/* Icon container */}
                      <motion.div
                        variants={{
                          idle: {
                            borderColor: "rgba(148, 163, 184, 0.2)",
                            color: "var(--color-slate-muted, #94a3b8)",
                            scale: 1,
                            rotate: 0,
                          },
                          hover: {
                            borderColor: item.hoverColor,
                            color: item.hoverColor,
                            scale: 1.1,
                            rotate: [-10, 10, 0],
                            transition: {
                              duration: 0.4,
                              type: "spring",
                              stiffness: 300,
                            },
                          },
                          copied: {
                            borderColor: "#10b981", // Success Green
                            color: "#10b981",
                            scale: 1,
                            rotate: 0,
                          },
                        }}
                        className="w-12 h-12 rounded-full border flex items-center justify-center bg-white/5 backdrop-blur-md"
                      >
                        <AnimatePresence mode="wait">
                          {isCopied ? (
                            <motion.div
                              key="check"
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 180 }}
                            >
                              <Check size={18} />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="icon"
                              initial={{ scale: 0, rotate: 180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: -180 }}
                            >
                              <Icon size={18} />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      <div className="flex-1">
                        {/* Dynamic Label Color */}
                        <motion.p
                          variants={{
                            idle: { color: "rgba(148, 163, 184, 0.7)" },
                            hover: { color: item.hoverColor },
                            copied: { color: "#10b981" },
                          }}
                          className="text-sm mb-0.5 transition-colors duration-300"
                        >
                          {item.label}
                        </motion.p>

                        <div className="flex items-center justify-between">
                          {/* Dynamic Value Color */}
                          <motion.p
                            variants={{
                              idle: { color: "var(--color-primary, #ffffff)" },
                              hover: { color: item.hoverColor },
                              copied: { color: "#10b981" },
                            }}
                            className="font-medium transition-colors duration-300"
                          >
                            {item.value}
                          </motion.p>

                          {/* Copy Icon Hint */}
                          {item.copyable && (
                            <motion.div
                              variants={{
                                idle: {
                                  opacity: 0,
                                  color: "var(--color-slate-muted, #94a3b8)",
                                },
                                hover: { opacity: 1, color: item.hoverColor },
                                copied: { opacity: 0, color: "#10b981" },
                              }}
                              transition={{ duration: 0.2 }}
                            >
                              <Copy size={14} />
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 p-10 lg:p-14 bg-transparent">
            <motion.form
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
              }}
              onSubmit={handleSubmit}
              className="relative z-10"
            >
              <AnimatedInput
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
              <AnimatedInput
                label="Email Address"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              <AnimatedInput
                label="How can I help you?"
                name="message"
                value={formData.message}
                onChange={handleChange}
                isTextArea={true}
              />

              <motion.button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="group w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 overflow-hidden relative transition-colors duration-300 mt-2 backdrop-blur-md shadow-lg"
                animate={{
                  backgroundColor: isSubmitted
                    ? "#10b981"
                    : "var(--color-accent)",
                  color: isSubmitted ? "#ffffff" : "var(--color-danger)",
                }}
              >
                <AnimatePresence mode="wait">
                  {isSubmitting ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </motion.div>
                  ) : isSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2"
                    >
                      <Check size={20} strokeWidth={3} />
                      <span>Message Sent</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="flex items-center gap-2"
                    >
                      <span>Send Message</span>
                      <Send
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
