"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const SERVICES = [
  {
    id: "ortho",
    category: "Orthopedics",
    title: "Orthopedic Surgery",
    description:
      "Expert diagnosis and surgical treatment of musculoskeletal disorders — fractures, deformities, and degenerative conditions — using minimally invasive techniques.",
    highlights: ["Fracture fixation", "Limb deformity correction", "Pediatric orthopedics"],
    accent: "#2A6B6B",
  },
  {
    id: "joint",
    category: "Joint Care",
    title: "Joint Replacement",
    description:
      "Total and partial joint replacement surgeries for hip, knee, and shoulder joints — restoring mobility and ending chronic pain with long-lasting implants.",
    highlights: ["Total knee replacement", "Hip arthroplasty", "Shoulder replacement"],
    accent: "#2A6B6B",
  },
  {
    id: "spine",
    category: "Spine",
    title: "Spine Care",
    description:
      "Comprehensive spine care from conservative management to complex spinal decompression and fusion surgeries for disc herniation, stenosis, and scoliosis.",
    highlights: ["Disc herniation", "Spinal stenosis", "Scoliosis correction"],
    accent: "#2A6B6B",
  },
  {
    id: "sports",
    category: "Sports Medicine",
    title: "Sports Injuries",
    description:
      "Specialized care for athletes and active individuals — ACL/PCL reconstruction, rotator cuff repairs, and arthroscopic procedures for rapid return to sport.",
    highlights: ["ACL/PCL reconstruction", "Rotator cuff repair", "Arthroscopy"],
    accent: "#2A6B6B",
  },
  {
    id: "physio",
    category: "Rehabilitation",
    title: "Physiotherapy",
    description:
      "Evidence-based physical rehabilitation programs designed by certified physiotherapists to accelerate recovery, reduce pain, and rebuild strength.",
    highlights: ["Post-surgery rehab", "Sports physiotherapy", "Pain management"],
    accent: "#2A6B6B",
  },
  {
    id: "general",
    category: "General",
    title: "General Medicine",
    description:
      "Comprehensive primary and general medicine care — managing chronic conditions, acute illness, and preventive health for patients of all ages.",
    highlights: ["Preventive care", "Chronic disease management", "Health screenings"],
    accent: "#2A6B6B",
  },
  {
    id: "primary",
    category: "Primary Care",
    title: "Primary Care",
    description:
      "Your first point of contact for all health concerns — from routine check-ups and vaccinations to referral coordination with specialists.",
    highlights: ["Annual check-ups", "Vaccinations", "Specialist referrals"],
    accent: "#2A6B6B",
  },
  {
    id: "psych",
    category: "Mental Health",
    title: "Psychiatry & Mental Wellness",
    description:
      "Confidential, compassionate psychiatric care by a consultant psychiatrist — treating depression, anxiety, sleep disorders, and cognitive concerns.",
    highlights: ["Anxiety & depression", "Sleep disorders", "Memory & focus"],
    accent: "#C4A96A",
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="section-pad bg-[#F5F0EA]"
      aria-label="Our medical services"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-16">
          <p className="label-tag">What We Treat</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair)", lineHeight: 1.1 }}
            >
              Full-spectrum care,
              <br />
              one address.
            </h2>
            <p className="text-[#9C9189] max-w-xs text-sm leading-relaxed">
              Eight specialties under one roof — from your first fracture to long-term mental wellness.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc) => (
            <article
              key={svc.id}
              onMouseEnter={() => setActive(svc.id)}
              onMouseLeave={() => setActive(null)}
              className={`group relative flex flex-col p-7 rounded-2xl border cursor-default transition-all duration-300 card-lift ${
                active === svc.id
                  ? "bg-[#1C1917] border-[#1C1917] shadow-2xl"
                  : "bg-[#FFFFFF] border-[#E0D9CF] shadow-sm hover:border-[#2A6B6B]/30"
              }`}
              aria-label={svc.title}
            >
              {/* Category badge */}
              <span
                className={`text-xs font-semibold tracking-widest uppercase mb-4 transition-colors duration-300 ${
                  active === svc.id ? "text-[#3D9090]" : "text-[#2A6B6B]"
                }`}
              >
                {svc.category}
              </span>

              <h3
                className={`text-lg font-semibold mb-3 transition-colors duration-300 ${
                  active === svc.id ? "text-[#F5F0EA]" : "text-[#1C1917]"
                }`}
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {svc.title}
              </h3>

              <p
                className={`text-sm leading-relaxed mb-6 transition-colors duration-300 ${
                  active === svc.id ? "text-[#C4BDB7]" : "text-[#9C9189]"
                }`}
              >
                {svc.description}
              </p>

              {/* Highlights */}
              <ul className="mt-auto flex flex-col gap-2">
                {svc.highlights.map((h) => (
                  <li
                    key={h}
                    className={`flex items-center gap-2 text-xs transition-colors duration-300 ${
                      active === svc.id ? "text-[#9C9189]" : "text-[#9C9189]"
                    }`}
                  >
                    <span
                      className={`w-1 h-1 rounded-full shrink-0 transition-colors duration-300 ${
                        active === svc.id ? "bg-[#2A6B6B]" : "bg-[#2A6B6B]"
                      }`}
                      aria-hidden="true"
                    />
                    {h}
                  </li>
                ))}
              </ul>

              {/* Arrow */}
              <div
                className={`absolute top-6 right-6 transition-all duration-300 ${
                  active === svc.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                }`}
                aria-hidden="true"
              >
                <ArrowRight size={16} className="text-[#2A6B6B]" />
              </div>
            </article>
          ))}
        </div>

        {/* CTA row */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 bg-[#EBF5F5] rounded-2xl border border-[#2A6B6B]/15">
          <div>
            <p
              className="text-xl font-semibold text-[#1C1917] mb-1"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Not sure which specialist you need?
            </p>
            <p className="text-sm text-[#9C9189]">
              Our team will guide you to the right care pathway.
            </p>
          </div>
          <button
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="shrink-0 px-8 py-3.5 bg-[#2A6B6B] text-[#F5F0EA] font-semibold text-sm rounded-full hover:bg-[#1A4E4E] transition-colors duration-200"
          >
            Book a Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
