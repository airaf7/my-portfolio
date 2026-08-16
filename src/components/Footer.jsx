import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const quickLinks = [
    { name: "About Me", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  // Added exact brand hex codes for the hover states
  const contactInfo = [
    {
      icon: Mail,
      label: "airaf0151@gmail.com",
      href: "mailto:airaf0151@gmail.com",
      hoverColor: "#ea4335",
    }, // Google Red
    {
      icon: Phone,
      label: "+91 8530455582",
      href: "tel:+918530455582",
      hoverColor: "#3b82f6",
    }, // Blue
    {
      icon: FaWhatsapp,
      label: "WhatsApp Me",
      href: "https://wa.me/918530455582",
      hoverColor: "#25D366",
    }, // WhatsApp Green
  ];

  const socialLinks = [
    {
      Icon: FaGithub,
      href: "https://github.com/yourusername",
      hoverColor: "#ffffff",
    }, // White
    {
      Icon: FaLinkedin,
      href: "https://linkedin.com/in/yourusername",
      hoverColor: "#0A66C2",
    }, // LinkedIn Blue
    {
      Icon: FaTwitter,
      href: "https://twitter.com/yourusername",
      hoverColor: "#1DA1F2",
    }, // Twitter Blue
  ];

  return (
    <footer className="border-t border-slate-muted/10 bg-slate-dark/40 backdrop-blur-md mt-24 relative z-10 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & About */}
          <div className="lg:col-span-2 space-y-6">
            <span className="text-2xl font-bold text-primary tracking-wider">
              AIRAF<span style={{ color: "var(--color-accent)" }}>.</span>
            </span>
            <p className="text-sm text-slate-muted/80 leading-relaxed max-w-sm">
              I am a passionate developer focused on crafting clean,
              user-centric digital experiences and robust web applications.
              Let's build something amazing together.
            </p>
            <div className="flex items-center gap-5 pt-2">
              {socialLinks.map((social, i) => {
                const { Icon, href, hoverColor } = social;
                return (
                  <motion.a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    // Framer motion seamlessly handles the dynamic color transition
                    initial={{
                      color: "var(--color-slate-muted)",
                      borderColor: "rgba(148, 163, 184, 0.1)",
                    }}
                    whileHover={{
                      y: -3,
                      color: hoverColor,
                      borderColor: hoverColor,
                      boxShadow: `0 4px 12px ${hoverColor}33`, // Adds a faint glowing shadow of the brand color!
                    }}
                    transition={{ duration: 0.2 }}
                    className="p-2 rounded-full bg-slate-light/5 border"
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (Kept the accent color for consistency) */}
          <div className="space-y-6">
            <h3 className="text-primary font-semibold tracking-wide uppercase text-sm">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-muted/80 hover:text-accent transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-muted/30 group-hover:bg-accent transition-colors" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-6">
            <h3 className="text-primary font-semibold tracking-wide uppercase text-sm">
              Reach Out
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <li key={i}>
                    <motion.a
                      href={info.href}
                      target={info.icon === FaWhatsapp ? "_blank" : "_self"}
                      rel="noreferrer"
                      initial={{ color: "rgba(148, 163, 184, 0.8)" }} // slate-muted/80
                      whileHover={{ color: info.hoverColor }}
                      transition={{ duration: 0.2 }}
                      className="text-sm flex items-center gap-3"
                    >
                      <Icon size={16} />
                      <span>{info.label}</span>
                    </motion.a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-slate-muted/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-muted/50">
            &copy; {new Date().getFullYear()} Airaf. All rights reserved.
          </p>
          <p className="text-xs text-slate-muted/50">
            Designed & Built in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
