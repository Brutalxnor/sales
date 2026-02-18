import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppExternal() {
  return (
    <a
      href="https://wa.me/201044148241"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[8000] flex items-center justify-center w-14 h-14 bg-black border border-white/20 text-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:bg-white hover:text-black hover:scale-110 transition-all duration-300 interactive group"
      aria-label="Contact us on WhatsApp"
    >
      <div className="absolute inset-0 rounded-full bg-white/10 animate-ping opacity-0 group-hover:opacity-20 transition-opacity" />
      <FaWhatsapp className="w-7 h-7 relative z-10" />
    </a>
  );
}
