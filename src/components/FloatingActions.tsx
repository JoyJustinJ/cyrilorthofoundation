"use client";

import { useState, useEffect } from "react";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      aria-label="Quick contact actions"
    >
      {/* Back to top */}
      {showTop && (
        <button
          onClick={scrollTop}
          className="w-11 h-11 rounded-full bg-[#1C1917] text-[#F5F0EA] flex items-center justify-center shadow-lg hover:bg-[#2A6B6B] transition-all duration-200 hover:scale-110"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {/* Call */}
      <a
        href="tel:+917200008026"
        className="w-12 h-12 rounded-full bg-[#2A6B6B] text-white flex items-center justify-center shadow-lg hover:bg-[#1A4E4E] transition-all duration-200 hover:scale-110"
        aria-label="Call Cyril Ortho Foundation: 7200008026"
      >
        <Phone size={20} />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/917200008026?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Cyril%20Ortho%20Foundation."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:bg-[#1EBE55] transition-all duration-200 hover:scale-110"
        aria-label="WhatsApp Cyril Ortho Foundation"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  );
}
