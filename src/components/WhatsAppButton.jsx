import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { triggerVibration } from "../utils/haptics";

const WhatsAppButton = () => {
  // Your phone number formatted for the WhatsApp API
  const phoneNumber = "918530455582";
  const defaultMessage =
    "Hi Airaf, I was checking out your portfolio and would love to connect!";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => triggerVibration(50)}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 1, // Delays the pop-in slightly so it doesn't distract from the initial page load
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[90] flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_8px_30px_rgba(37,211,102,0.6)] transition-shadow duration-300 group"
      aria-label="Contact me on WhatsApp"
    >
      {/* The main WhatsApp Icon */}
      <FaWhatsapp className="text-3xl md:text-4xl relative z-10" />

      {/* Subtle ping animation running in the background */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping duration-1000" />

      {/* Optional tooltip on hover */}
      <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-slate-dark text-slate-muted text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-slate-muted/20 backdrop-blur-md hidden md:block">
        Chat with me
      </span>
    </motion.a>
  );
};

export default WhatsAppButton;
