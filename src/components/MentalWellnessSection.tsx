"use client";

import { useState } from "react";

const CONDITIONS = [
  {
    id: "stress",
    label: "Stress",
    icon: "⚡",
    color: "#E07B54",
    shortDesc: "Chronic workplace, academic, or personal stress affecting daily function.",
    symptoms: [
      "Persistent fatigue & low energy",
      "Difficulty concentrating",
      "Frequent headaches or body aches",
      "Irritability & mood swings",
      "Sleep difficulties",
    ],
    approach:
      "Structured stress management combining CBT-based strategies, relaxation techniques, and where necessary, pharmacological support.",
  },
  {
    id: "anxiety",
    label: "Anxiety",
    icon: "◎",
    color: "#D4A72C",
    shortDesc: "Generalized anxiety, panic disorder, social anxiety, and phobias.",
    symptoms: [
      "Excessive worry & nervousness",
      "Palpitations & shortness of breath",
      "Avoidance behaviors",
      "Restlessness & tension",
      "Panic attacks",
    ],
    approach:
      "Evidence-based combination of Cognitive Behavioral Therapy, mindfulness training, and carefully titrated anxiolytic medication when clinically indicated.",
  },
  {
    id: "depression",
    label: "Depression",
    icon: "▽",
    color: "#7A6B8A",
    shortDesc: "Major depressive disorder, dysthymia, and seasonal affective patterns.",
    symptoms: [
      "Persistent sadness or emptiness",
      "Loss of interest in activities",
      "Changes in appetite & weight",
      "Fatigue and slowed thinking",
      "Hopelessness or worthlessness",
    ],
    approach:
      "Personalized antidepressant therapy alongside psychotherapy — with regular follow-up to monitor response and adjust the treatment plan.",
  },
  {
    id: "sleep",
    label: "Sleep",
    icon: "◐",
    color: "#3D7A8A",
    shortDesc: "Insomnia, hypersomnia, sleep apnea, and disrupted circadian rhythms.",
    symptoms: [
      "Difficulty falling or staying asleep",
      "Unrefreshing sleep",
      "Daytime drowsiness",
      "Restless legs at night",
      "Loud snoring or breath pauses",
    ],
    approach:
      "Sleep hygiene counseling, CBT-I (Cognitive Behavioral Therapy for Insomnia), sleep studies when indicated, and targeted pharmacotherapy.",
  },
  {
    id: "memory",
    label: "Memory",
    icon: "⬡",
    color: "#5B7A4E",
    shortDesc: "Forgetfulness, cognitive decline, and early-stage neurocognitive assessment.",
    symptoms: [
      "Frequent forgetfulness",
      "Difficulty learning new information",
      "Getting confused in familiar places",
      "Losing track of dates or events",
      "Word-finding difficulties",
    ],
    approach:
      "Comprehensive cognitive assessment, neuropsychological evaluation, lifestyle and cognitive rehabilitation programs, and specialist referral when warranted.",
  },
  {
    id: "focus",
    label: "Focus",
    icon: "◉",
    color: "#2A6B6B",
    shortDesc: "Attention difficulties, ADHD, and concentration problems in adults and children.",
    symptoms: [
      "Difficulty sustaining attention",
      "Easily distracted by stimuli",
      "Impulsivity & poor impulse control",
      "Disorganization & forgetfulness",
      "Restlessness or hyperactivity",
    ],
    approach:
      "Structured ADHD assessment, behavioral therapy, parent and teacher guidance for pediatric cases, and evidence-based pharmacological management.",
  },
];

export default function MentalWellnessSection() {
  const [selected, setSelected] = useState<string>("stress");
  const active = CONDITIONS.find((c) => c.id === selected)!;

  return (
    <section
      id="mental-wellness"
      className="section-pad bg-[#1C1917] text-[#F5F0EA] relative overflow-hidden"
      aria-label="Mental wellness services"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #F5F0EA 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="mb-16">
          <p
            className="text-xs font-semibold tracking-[0.15em] uppercase text-[#C4A96A] mb-5 flex items-center gap-3"
          >
            <span className="block w-8 h-px bg-[#C4A96A]" aria-hidden="true" />
            Mental Wellness
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F0EA]"
              style={{ fontFamily: "var(--font-playfair)", lineHeight: 1.1 }}
            >
              Your mind
              <br />
              deserves care{" "}
              <em className="text-[#C4A96A] not-italic">too.</em>
            </h2>
            <p className="text-[#9C9189] max-w-sm text-sm leading-relaxed">
              Dr. Iniga J. offers confidential, stigma-free psychiatric consultation.
              Select a concern below to learn more.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Condition selector — hexagon-inspired grid */}
          <div
            className="lg:col-span-2 grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-3"
            role="tablist"
            aria-label="Select mental wellness condition"
          >
            {CONDITIONS.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={selected === c.id}
                aria-controls={`panel-${c.id}`}
                onClick={() => setSelected(c.id)}
                className={`group flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 aspect-square ${
                  selected === c.id
                    ? "border-transparent shadow-lg"
                    : "border-[#F5F0EA]/10 hover:border-[#F5F0EA]/25 bg-[#F5F0EA]/03"
                }`}
                style={
                  selected === c.id
                    ? { background: c.color + "25", borderColor: c.color + "60" }
                    : {}
                }
              >
                <span
                  className="text-2xl mb-2 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                  style={{ color: selected === c.id ? c.color : "#9C9189" }}
                >
                  {c.icon}
                </span>
                <span
                  className="text-xs font-semibold transition-colors duration-200"
                  style={{ color: selected === c.id ? c.color : "#9C9189" }}
                >
                  {c.label}
                </span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div
            key={selected}
            id={`panel-${selected}`}
            role="tabpanel"
            className="lg:col-span-3 flex flex-col"
            aria-live="polite"
          >
            <div
              className="rounded-2xl p-8 lg:p-10 flex flex-col gap-8 h-full"
              style={{ background: active.color + "10", border: `1px solid ${active.color}25` }}
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-3xl"
                    aria-hidden="true"
                    style={{ color: active.color }}
                  >
                    {active.icon}
                  </span>
                  <h3
                    className="text-3xl font-bold text-[#F5F0EA]"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {active.label}
                  </h3>
                </div>
                <p className="text-[#C4BDB7] leading-relaxed">{active.shortDesc}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <p
                    className="text-xs font-semibold tracking-widest uppercase mb-4"
                    style={{ color: active.color }}
                  >
                    Common Symptoms
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {active.symptoms.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-sm text-[#C4BDB7]">
                        <span
                          className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full"
                          style={{ background: active.color }}
                          aria-hidden="true"
                        />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p
                    className="text-xs font-semibold tracking-widest uppercase mb-4"
                    style={{ color: active.color }}
                  >
                    Our Approach
                  </p>
                  <p className="text-sm text-[#C4BDB7] leading-relaxed">{active.approach}</p>
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-[#F5F0EA]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-[#9C9189]">
                  All consultations are strictly confidential.
                </p>
                <button
                  onClick={() => {
                    const el = document.querySelector("#contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="shrink-0 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-200 hover:opacity-90"
                  style={{ background: active.color, color: "#F5F0EA" }}
                >
                  Consult Dr. Iniga J.
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
