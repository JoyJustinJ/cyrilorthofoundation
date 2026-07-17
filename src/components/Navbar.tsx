"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, Phone } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Mental Wellness", href: "#mental-wellness" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      ref={navRef}
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#F5F0EA]/95 backdrop-blur-md shadow-sm border-b border-[#E0D9CF]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-18 py-4">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#home")}
            className="flex flex-col leading-none focus:outline-none"
            aria-label="Cyril Ortho Foundation — go to home"
          >
            <span
              className="font-serif text-xl font-700 tracking-tight text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Cyril Ortho
            </span>
            <span
              className="text-xs font-500 tracking-[0.15em] uppercase text-[#2A6B6B]"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Foundation
            </span>
          </button>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-[#44403C] hover:text-[#2A6B6B] transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#2A6B6B] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+917200008026"
              className="hidden lg:flex items-center gap-2 text-sm font-semibold text-[#2A6B6B] hover:text-[#1A4E4E] transition-colors"
              aria-label="Call us: 7200008026"
            >
              <Phone size={15} strokeWidth={2.5} />
              7200008026
            </a>
            <button
              onClick={() => handleNavClick("#contact")}
              className="hidden lg:inline-flex items-center px-5 py-2.5 bg-[#2A6B6B] text-[#F5F0EA] text-sm font-semibold rounded-full hover:bg-[#1A4E4E] transition-colors duration-200"
            >
              Book Appointment
            </button>
            <button
              className="lg:hidden p-2 text-[#1C1917]"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-[#F5F0EA] border-t border-[#E0D9CF]`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left py-3 text-base font-medium text-[#44403C] hover:text-[#2A6B6B] border-b border-[#E0D9CF] transition-colors"
              tabIndex={open ? 0 : -1}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="mt-3 w-full py-3 bg-[#2A6B6B] text-[#F5F0EA] font-semibold rounded-full text-sm hover:bg-[#1A4E4E] transition-colors"
            tabIndex={open ? 0 : -1}
          >
            Book Appointment
          </button>
        </nav>
      </div>
    </header>
  );
}
