"use client";

const PILLARS = [
  {
    number: "01",
    title: "Clinical Excellence",
    body: "Board-certified specialists with international training, equipped with the latest surgical and diagnostic technology.",
  },
  {
    number: "02",
    title: "Holistic Care",
    body: "We treat the person, not just the condition — integrating orthopedic precision with psychiatric support under one roof.",
  },
  {
    number: "03",
    title: "Community Trust",
    body: "Built over 15 years of service in Krishnagiri, Tamil Nadu — with a reputation for compassion, transparency, and results.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="section-pad bg-[#1C1917] text-[#F5F0EA] relative"
      aria-label="About Cyril Ortho Foundation"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #F5F0EA 0px, #F5F0EA 1px, transparent 1px, transparent 80px), repeating-linear-gradient(0deg, #F5F0EA 0px, #F5F0EA 1px, transparent 1px, transparent 80px)",
        }}
        aria-hidden="true"
      />

      {/* Teal accent blob */}
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #2A6B6B, transparent)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div>
            <p
              className="text-xs font-semibold tracking-[0.15em] uppercase text-[#2A6B6B] mb-5 flex items-center gap-3"
            >
              <span className="block w-8 h-px bg-[#2A6B6B]" aria-hidden="true" />
              Our Foundation
            </p>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F0EA] mb-8"
              style={{ fontFamily: "var(--font-playfair)", lineHeight: 1.1 }}
            >
              Built on trust,
              <br />
              refined by{" "}
              <em className="text-[#3D9090] not-italic">expertise.</em>
            </h2>
            <div className="w-12 h-px bg-[#2A6B6B] mb-8" aria-hidden="true" />
            <p className="text-[#C4BDB7] text-lg leading-relaxed mb-6">
              Cyril Ortho Foundation was established with a singular mission: to deliver
              world-class orthopedic care with the warmth and accessibility of a community clinic.
              Located in the heart of Krishnagiri, we have grown into the region&apos;s most trusted
              center for bone, joint, spine, and mental health treatment.
            </p>
            <p className="text-[#9C9189] text-base leading-relaxed">
              Our philosophy is simple — precision surgery, personalized recovery, and proactive
              mental wellness. Every patient who walks through our doors deserves the same level
              of care we&apos;d give our own family.
            </p>

            {/* Facility highlights */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                "OT-grade sterile surgical suites",
                "Digital X-ray & MRI",
                "Dedicated physio ward",
                "In-patient psychiatric unit",
                "ICU & post-op recovery",
                "Ambulance & 24/7 emergency",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-1 shrink-0 w-1.5 h-1.5 rounded-full bg-[#2A6B6B]"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-[#C4BDB7]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: pillars */}
          <div className="flex flex-col gap-8">
            {PILLARS.map((p) => (
              <article
                key={p.number}
                className="group border border-[#F5F0EA]/10 rounded-2xl p-8 hover:border-[#2A6B6B]/40 transition-colors duration-300 cursor-default"
              >
                <div className="flex items-start gap-6">
                  <span
                    className="text-5xl font-bold transition-colors duration-300"
                    style={{
                      fontFamily: "var(--font-playfair)",
                      color: "rgba(245,240,234,0.08)",
                    }}
                    aria-hidden="true"
                  >
                    {p.number}
                  </span>
                  <div>
                    <h3
                      className="text-lg font-semibold text-[#F5F0EA] mb-3"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-[#9C9189] text-sm leading-relaxed">{p.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
