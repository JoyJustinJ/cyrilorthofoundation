"use client";

import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const SERVICES_LINKS = [
  "Orthopedic Surgery",
  "Joint Replacement",
  "Spine Care",
  "Sports Injuries",
  "Physiotherapy",
  "Psychiatry & Mental Wellness",
  "General Medicine",
  "Primary Care",
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Mental Wellness", href: "#mental-wellness" },
  { label: "Contact", href: "#contact" },
];

const scroll = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  return (
    <footer className="bg-[#0F0E0D] text-[#F5F0EA]" role="contentinfo">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="mb-5">
            <p
              className="text-2xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Cyril Ortho
            </p>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#2A6B6B]">
              Foundation
            </p>
          </div>
          <p className="text-sm text-[#9C9189] leading-relaxed max-w-xs">
            Krishnagiri&apos;s premier orthopedic and mental wellness hospital. Where precision
            surgery meets compassionate care.
          </p>

          {/* Social / contact icons */}
          <div className="flex items-center gap-3 mt-6">
            <a
              href="tel:+917200008026"
              className="w-10 h-10 rounded-full bg-[#F5F0EA]/08 flex items-center justify-center hover:bg-[#2A6B6B] transition-colors duration-200"
              aria-label="Call us"
            >
              <Phone size={16} />
            </a>
            <a
              href="https://wa.me/917200008026"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-[#F5F0EA]/08 flex items-center justify-center hover:bg-[#25D366] transition-colors duration-200"
              aria-label="WhatsApp"
            >
              <MessageCircle size={16} />
            </a>
            <a
              href="mailto:info@cyrilortho.com"
              className="w-10 h-10 rounded-full bg-[#F5F0EA]/08 flex items-center justify-center hover:bg-[#2A6B6B] transition-colors duration-200"
              aria-label="Email us"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer navigation">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#9C9189] mb-5">
            Navigation
          </p>
          <ul className="flex flex-col gap-2.5">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <button
                  onClick={() => scroll(href)}
                  className="text-sm text-[#C4BDB7] hover:text-[#F5F0EA] transition-colors duration-200 text-left"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <nav aria-label="Services links">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#9C9189] mb-5">
            Services
          </p>
          <ul className="flex flex-col gap-2.5">
            {SERVICES_LINKS.map((s) => (
              <li key={s}>
                <button
                  onClick={() => scroll("#services")}
                  className="text-sm text-[#C4BDB7] hover:text-[#F5F0EA] transition-colors duration-200 text-left"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#9C9189] mb-5">
            Contact
          </p>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3">
              <Phone size={15} className="text-[#2A6B6B] mt-0.5 shrink-0" />
              <div>
                <a
                  href="tel:+917200008026"
                  className="text-sm text-[#C4BDB7] hover:text-white transition-colors"
                >
                  7200008026
                </a>
                <p className="text-xs text-[#9C9189] mt-0.5">24/7 Emergency</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={15} className="text-[#2A6B6B] mt-0.5 shrink-0" />
              <div>
                <a
                  href="mailto:info@cyrilortho.com"
                  className="text-sm text-[#C4BDB7] hover:text-white transition-colors"
                >
                  info@cyrilortho.com
                </a>
                <p className="text-xs text-[#9C9189] mt-0.5">General enquiries</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={15} className="text-[#2A6B6B] mt-0.5 shrink-0" />
              <p className="text-sm text-[#C4BDB7]">
                Krishnagiri, Tamil Nadu,
                <br />
                India
              </p>
            </li>
          </ul>

          <button
            onClick={() => scroll("#contact")}
            className="mt-6 w-full py-3 bg-[#2A6B6B] text-[#F5F0EA] font-semibold text-sm rounded-full hover:bg-[#3D9090] transition-colors duration-200"
          >
            Book Appointment
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#F5F0EA]/08">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#9C9189]">
            &copy; {new Date().getFullYear()} Cyril Ortho Foundation. All rights reserved.
          </p>
          <p className="text-xs text-[#9C9189]">
            Krishnagiri, Tamil Nadu, India
          </p>
          <p className="text-xs text-[#9C9189]/60">
            Designed by <span className="text-[#9C9189]">Jack Gilbert J</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
