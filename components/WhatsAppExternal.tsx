"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppExternal() {
  return (
    <a
      href="https://wa.me/201044148241"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[8000] flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg hover:scale-110 transition-transform duration-300 interactive group"
      aria-label="Contact us on WhatsApp"
    >
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
      <FaWhatsapp className="w-8 h-8 text-white relative z-10" />
    </a>
  );
}
