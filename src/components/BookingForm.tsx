"use client";

import { useState } from "react";
import { CheckCircle, ChevronRight, ChevronLeft } from "lucide-react";

const DOCTORS = [
  { value: "dr-cyril", label: "Dr. Cyril Jones — Orthopedic Surgery" },
  { value: "dr-iniga", label: "Dr. Iniga J. — Psychiatry & Mental Wellness" },
  { value: "dr-kevin", label: "Dr. Kevin George — Spine Care" },
  { value: "general", label: "General Consultation" },
];

const REASONS = [
  "Joint Pain / Replacement",
  "Spine / Back Problem",
  "Fracture / Trauma",
  "Sports Injury",
  "Physiotherapy",
  "Mental Health / Psychiatry",
  "General Medicine",
  "Other",
];

const TIMES = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];

interface FormData {
  name: string;
  phone: string;
  email: string;
  doctor: string;
  reason: string;
  date: string;
  time: string;
  notes: string;
}

const EMPTY: FormData = {
  name: "",
  phone: "",
  email: "",
  doctor: "",
  reason: "",
  date: "",
  time: "",
  notes: "",
};

function buildWhatsAppMessage(data: FormData) {
  const doc = DOCTORS.find((d) => d.value === data.doctor)?.label || data.doctor;
  const lines = [
    "🏥 *New Appointment Request — Cyril Ortho Foundation*",
    "",
    `👤 Name: ${data.name}`,
    `📞 Phone: ${data.phone}`,
    data.email ? `📧 Email: ${data.email}` : "",
    `🩺 Doctor: ${doc}`,
    `🔍 Reason: ${data.reason}`,
    `📅 Date: ${data.date}`,
    `⏰ Time: ${data.time}`,
    data.notes ? `📝 Notes: ${data.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return encodeURIComponent(lines);
}

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const set = (k: keyof FormData, v: string) => {
    setData((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: "" }));
  };

  const validateStep1 = () => {
    const e: Partial<FormData> = {};
    if (!data.name.trim()) e.name = "Name is required";
    if (!data.phone.trim() || !/^[0-9+\- ]{8,15}$/.test(data.phone.trim())) e.phone = "Valid phone number required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Partial<FormData> = {};
    if (!data.doctor) e.doctor = "Please select a doctor";
    if (!data.reason) e.reason = "Please select a reason";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep3 = () => {
    const e: Partial<FormData> = {};
    if (!data.date) e.date = "Please select a date";
    if (!data.time) e.time = "Please select a time";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    if (step === 3 && !validateStep3()) return;
    if (step < 3) setStep((s) => s + 1);
    else submit();
  };

  const submit = () => {
    const msg = buildWhatsAppMessage(data);
    window.open(`https://wa.me/917200008026?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3.5 rounded-xl border text-sm bg-[#F5F0EA] text-[#1C1917] placeholder-[#9C9189] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#2A6B6B]/40 ${
      errors[field]
        ? "border-red-400"
        : "border-[#E0D9CF] focus:border-[#2A6B6B]"
    }`;

  const today = new Date().toISOString().split("T")[0];

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="text-[#2A6B6B] mb-4" size={56} strokeWidth={1.5} />
        <h3
          className="text-2xl font-bold text-[#1C1917] mb-3"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Appointment Request Sent!
        </h3>
        <p className="text-[#9C9189] text-sm max-w-sm leading-relaxed mb-8">
          Your details have been sent to our team via WhatsApp. We&apos;ll confirm your appointment
          within 2 hours during working hours.
        </p>
        <button
          onClick={() => { setData(EMPTY); setStep(1); setSubmitted(false); }}
          className="px-8 py-3 bg-[#2A6B6B] text-[#F5F0EA] font-semibold text-sm rounded-full hover:bg-[#1A4E4E] transition-colors"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Progress bar */}
      <div className="flex items-center gap-3 mb-8" aria-label={`Step ${step} of 3`}>
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-3 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 shrink-0 ${
                s < step
                  ? "bg-[#2A6B6B] text-[#F5F0EA]"
                  : s === step
                  ? "bg-[#1C1917] text-[#F5F0EA]"
                  : "bg-[#E0D9CF] text-[#9C9189]"
              }`}
            >
              {s < step ? "✓" : s}
            </div>
            <span className={`text-xs font-medium hidden sm:block ${s === step ? "text-[#1C1917]" : "text-[#9C9189]"}`}>
              {s === 1 ? "Your Details" : s === 2 ? "Choose Care" : "Date & Time"}
            </span>
            {s < 3 && (
              <div className="flex-1 h-px bg-[#E0D9CF] hidden sm:block">
                <div
                  className="h-full bg-[#2A6B6B] transition-all duration-500"
                  style={{ width: s < step ? "100%" : "0%" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Personal details */}
      {step === 1 && (
        <fieldset className="flex flex-col gap-4">
          <legend className="sr-only">Your personal details</legend>
          <div>
            <label htmlFor="book-name" className="block text-xs font-semibold text-[#44403C] mb-1.5">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id="book-name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Ravi Kumar"
              value={data.name}
              onChange={(e) => set("name", e.target.value)}
              className={inputClass("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-err" : undefined}
            />
            {errors.name && <p id="name-err" className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="book-phone" className="block text-xs font-semibold text-[#44403C] mb-1.5">
              Phone Number <span aria-hidden="true">*</span>
            </label>
            <input
              id="book-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={data.phone}
              onChange={(e) => set("phone", e.target.value)}
              className={inputClass("phone")}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-err" : undefined}
            />
            {errors.phone && <p id="phone-err" className="mt-1 text-xs text-red-500">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="book-email" className="block text-xs font-semibold text-[#44403C] mb-1.5">
              Email Address <span className="text-[#9C9189]">(optional)</span>
            </label>
            <input
              id="book-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={data.email}
              onChange={(e) => set("email", e.target.value)}
              className={inputClass("email")}
            />
          </div>
        </fieldset>
      )}

      {/* Step 2: Doctor & reason */}
      {step === 2 && (
        <fieldset className="flex flex-col gap-5">
          <legend className="sr-only">Choose your care</legend>
          <div>
            <label htmlFor="book-doctor" className="block text-xs font-semibold text-[#44403C] mb-1.5">
              Preferred Doctor <span aria-hidden="true">*</span>
            </label>
            <select
              id="book-doctor"
              value={data.doctor}
              onChange={(e) => set("doctor", e.target.value)}
              className={inputClass("doctor")}
              aria-invalid={!!errors.doctor}
            >
              <option value="">Select a doctor</option>
              {DOCTORS.map((d) => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
            {errors.doctor && <p className="mt-1 text-xs text-red-500">{errors.doctor}</p>}
          </div>

          <div>
            <p className="text-xs font-semibold text-[#44403C] mb-3">
              Reason for Visit <span aria-hidden="true">*</span>
            </p>
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Select reason for visit">
              {REASONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => set("reason", r)}
                  className={`px-3 py-2.5 text-xs font-medium rounded-xl border text-left transition-all duration-200 ${
                    data.reason === r
                      ? "bg-[#2A6B6B] text-[#F5F0EA] border-[#2A6B6B]"
                      : "bg-[#F5F0EA] text-[#44403C] border-[#E0D9CF] hover:border-[#2A6B6B]/40"
                  }`}
                  aria-pressed={data.reason === r}
                >
                  {r}
                </button>
              ))}
            </div>
            {errors.reason && <p className="mt-1 text-xs text-red-500">{errors.reason}</p>}
          </div>
        </fieldset>
      )}

      {/* Step 3: Date & time */}
      {step === 3 && (
        <fieldset className="flex flex-col gap-5">
          <legend className="sr-only">Choose date and time</legend>
          <div>
            <label htmlFor="book-date" className="block text-xs font-semibold text-[#44403C] mb-1.5">
              Preferred Date <span aria-hidden="true">*</span>
            </label>
            <input
              id="book-date"
              type="date"
              min={today}
              value={data.date}
              onChange={(e) => set("date", e.target.value)}
              className={inputClass("date")}
              aria-invalid={!!errors.date}
            />
            {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
          </div>

          <div>
            <p className="text-xs font-semibold text-[#44403C] mb-3">
              Preferred Time <span aria-hidden="true">*</span>
            </p>
            <div className="grid grid-cols-4 gap-2" role="group" aria-label="Select appointment time">
              {TIMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => set("time", t)}
                  className={`py-2.5 text-xs font-medium rounded-xl border transition-all duration-200 ${
                    data.time === t
                      ? "bg-[#2A6B6B] text-[#F5F0EA] border-[#2A6B6B]"
                      : "bg-[#F5F0EA] text-[#44403C] border-[#E0D9CF] hover:border-[#2A6B6B]/40"
                  }`}
                  aria-pressed={data.time === t}
                >
                  {t}
                </button>
              ))}
            </div>
            {errors.time && <p className="mt-1 text-xs text-red-500">{errors.time}</p>}
          </div>

          <div>
            <label htmlFor="book-notes" className="block text-xs font-semibold text-[#44403C] mb-1.5">
              Additional Notes <span className="text-[#9C9189]">(optional)</span>
            </label>
            <textarea
              id="book-notes"
              rows={3}
              placeholder="Describe your symptoms or any specific concerns..."
              value={data.notes}
              onChange={(e) => set("notes", e.target.value)}
              className={`${inputClass("notes")} resize-none`}
            />
          </div>
        </fieldset>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        {step > 1 ? (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#44403C] hover:text-[#1C1917] transition-colors"
          >
            <ChevronLeft size={16} />
            Back
          </button>
        ) : (
          <div />
        )}
        <button
          onClick={next}
          className="flex items-center gap-2 px-8 py-3.5 bg-[#2A6B6B] text-[#F5F0EA] text-sm font-semibold rounded-full hover:bg-[#1A4E4E] transition-colors duration-200"
        >
          {step === 3 ? "Send via WhatsApp" : "Continue"}
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
