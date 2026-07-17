"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Phone } from "lucide-react";
import XrayIllustration from "./XrayIllustration";

const STATS = [
  { value: "1,000+", label: "Patients Treated" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "24/7", label: "Emergency Support" },
];

function AnimatedCounter({ target }: { target: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const numeric = parseInt(target.replace(/\D/g, ""), 10);
          if (isNaN(numeric)) { setDisplay(target); return; }
          let start = 0;
          const duration = 1600;
          const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(eased * numeric).toLocaleString());
            if (progress < 1) requestAnimationFrame(step);
            else setDisplay(target);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{display}</span>;
}

export default function HeroSection() {
  const scrollToNext = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative bg-[#F5F0EA] overflow-hidden"
      aria-label="Hero section"
      style={{ minHeight: "100vh" }}
    >
      {/* Horizontal rule texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 64px, #1C1917 64px, #1C1917 65px)",
        }}
        aria-hidden="true"
      />

      {/* Teal ambient top-right */}
      <div
        className="absolute top-0 right-0 w-[55%] h-[70%] opacity-[0.05] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 80% 20%, #2A6B6B 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      {/* ─── Main grid ─── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-2 gap-8 lg:gap-0 items-center"
        style={{ minHeight: "100vh", paddingTop: "6rem", paddingBottom: "2rem" }}>

        {/* Left: text */}
        <div className="flex flex-col justify-center order-2 lg:order-1 py-8 lg:py-0">
          <p className="label-tag">Krishnagiri, Tamil Nadu</p>

          <h1
            className="font-bold text-[#1C1917] mb-6"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
            }}
          >
            Where bones
            <br />
            <em className="gradient-text not-italic">heal &amp;</em>
            <br />
            minds thrive.
          </h1>

          <p
            className="text-base lg:text-lg text-[#44403C] max-w-md mb-8 leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Advanced orthopedic surgery, joint replacement, and mental wellness care —
            delivered with precision and compassion at Cyril Ortho Foundation.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2A6B6B] text-[#F5F0EA] font-semibold rounded-full hover:bg-[#1A4E4E] transition-all duration-300 text-sm hover:shadow-lg hover:shadow-teal-900/20"
            >
              Book Appointment
            </button>
            <a
              href="tel:+917200008026"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#1C1917]/20 text-[#1C1917] font-semibold rounded-full hover:border-[#2A6B6B] hover:text-[#2A6B6B] transition-colors duration-200 text-sm"
            >
              <Phone size={15} />
              Emergency: 7200008026
            </a>
          </div>

          {/* Stats — inside left column, fully contained */}
          <div className="grid grid-cols-4 gap-4 border-t border-[#E0D9CF] pt-8">
            {STATS.map(({ value, label }) => (
              <div key={label} className="flex flex-col">
                <span
                  className="text-2xl lg:text-3xl font-bold text-[#2A6B6B]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  <AnimatedCounter target={value} />
                </span>
                <span className="text-xs text-[#9C9189] font-medium mt-1 leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: X-ray illustration */}
        <div
          className="order-1 lg:order-2 flex items-center justify-center"
          style={{ height: "clamp(320px, 60vh, 640px)" }}
        >
          <XrayIllustration />
        </div>
      </div>

      {/* Scroll indicator — absolutely positioned at bottom */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[#9C9189] hover:text-[#2A6B6B] transition-colors duration-200 z-10"
        aria-label="Scroll to next section"
      >
        <span className="text-[10px] font-semibold tracking-[0.18em] uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
