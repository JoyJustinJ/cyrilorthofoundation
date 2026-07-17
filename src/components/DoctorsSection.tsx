"use client";

const DOCTORS = [
  {
    name: "Dr. Cyril Jones",
    title: "Senior Orthopedic Surgeon",
    specialty: "Orthopedic Surgery",
    bio: "Founder of Cyril Ortho Foundation with over 15 years of specialized experience in joint replacement, trauma surgery, and complex limb reconstruction. Trained at premier institutions across India.",
    credentials: [
      "MS (Orthopaedics)",
      "FRCS (Edinburgh)",
      "15+ Years Experience",
      "1000+ Surgeries Performed",
    ],
    areas: ["Joint Replacement", "Trauma & Fractures", "Limb Reconstruction", "Pediatric Orthopedics"],
    initials: "CJ",

    accent: "#2A6B6B",
  },
  {
    name: "Dr. Iniga J.",
    title: "Consultant Psychiatrist",
    specialty: "Psychiatry & Mental Wellness",
    bio: "A compassionate psychiatrist specializing in mood disorders, anxiety, psychosis, sleep medicine, and cognitive rehabilitation — offering evidence-based treatment in a confidential, supportive environment.",
    credentials: [
      "MD (Psychiatry)",
      "DPM",
      "Certified Sleep Specialist",
      "Cognitive Behavioral Therapy",
    ],
    areas: ["Depression & Anxiety", "Sleep Disorders", "Memory & Focus", "Adolescent Psychiatry"],
    initials: "IJ",
    accent: "#C4A96A",
  },
  {
    name: "Dr. Kevin George",
    title: "Spine Specialist",
    specialty: "Spine Surgery & Neurosurgery",
    bio: "Expert in minimally invasive spine surgery — treating disc herniation, spinal stenosis, scoliosis, and vertebral fractures with the latest endoscopic and navigation-assisted techniques.",
    credentials: [
      "MCh (Neurosurgery)",
      "Spine Fellowship",
      "Minimally Invasive Spine Surgery",
      "10+ Years Experience",
    ],
    areas: ["Disc Herniation", "Spinal Stenosis", "Scoliosis", "Vertebral Fractures"],
    initials: "KG",
    accent: "#2A6B6B",
  },
];

export default function DoctorsSection() {
  return (
    <section
      id="doctors"
      className="section-pad bg-[#EDE8E0]"
      aria-label="Our doctors"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-16">
          <p className="label-tag">The Team</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair)", lineHeight: 1.1 }}
            >
              Specialist surgeons,
              <br />
              human physicians.
            </h2>
            <p className="text-[#9C9189] max-w-xs text-sm leading-relaxed">
              Board-certified, fellowship-trained, and driven by the outcome that matters most: yours.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {DOCTORS.map((doc) => (
            <article
              key={doc.name}
              className="bg-[#F5F0EA] rounded-2xl overflow-hidden shadow-sm border border-[#E0D9CF] flex flex-col group card-lift"
              aria-label={`${doc.name}, ${doc.title}`}
            >
              {/* Avatar header */}
              <div
                className="h-52 flex items-end px-8 pb-6 relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${doc.accent}15 0%, ${doc.accent}30 100%)` }}
              >
                {/* Large initials watermark */}
                <span
                  className="absolute top-4 right-6 text-8xl font-bold opacity-10"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    color: doc.accent,
                  }}
                  aria-hidden="true"
                >
                  {doc.initials}
                </span>

                {/* Avatar circle */}
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold shrink-0 z-10 ring-4 ring-[#F5F0EA]"
                  style={{
                    background: doc.accent,
                    color: "#F5F0EA",
                    fontFamily: "var(--font-playfair)",
                  }}
                  aria-hidden="true"
                >
                  {doc.initials}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <span
                  className="text-xs font-semibold tracking-widest uppercase mb-2"
                  style={{ color: doc.accent }}
                >
                  {doc.specialty}
                </span>
                <h3
                  className="text-2xl font-bold text-[#1C1917] mb-1"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {doc.name}
                </h3>
                <p className="text-sm text-[#9C9189] font-medium mb-4">{doc.title}</p>

                <p className="text-sm text-[#44403C] leading-relaxed mb-6">{doc.bio}</p>

                {/* Credentials */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {doc.credentials.map((c) => (
                    <span
                      key={c}
                      className="text-xs px-3 py-1 bg-[#EDE8E0] text-[#44403C] rounded-full font-medium border border-[#E0D9CF]"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                {/* Areas */}
                <div className="mt-auto">
                  <p className="text-xs font-semibold tracking-wide uppercase text-[#9C9189] mb-3">
                    Specializes In
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {doc.areas.map((area) => (
                      <li key={area} className="flex items-center gap-2 text-sm text-[#44403C]">
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: doc.accent }}
                          aria-hidden="true"
                        />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    const el = document.querySelector("#contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-6 w-full py-3 text-sm font-semibold rounded-full border-2 transition-all duration-200 hover:shadow-md"
                  style={{
                    borderColor: doc.accent,
                    color: doc.accent,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = doc.accent;
                    (e.currentTarget as HTMLButtonElement).style.color = "#F5F0EA";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    (e.currentTarget as HTMLButtonElement).style.color = doc.accent;
                  }}
                >
                  Book with {doc.name.split(" ")[1]}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
