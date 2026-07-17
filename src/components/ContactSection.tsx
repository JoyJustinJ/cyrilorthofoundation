"use client";

import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import BookingForm from "./BookingForm";

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Phone / Emergency",
    value: "7200008026",
    href: "tel:+917200008026",
    sub: "Available 24/7 for emergencies",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: "https://wa.me/917200008026",
    sub: "Quick replies within 2 hours",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@cyrilortho.com",
    href: "mailto:info@cyrilortho.com",
    sub: "For non-urgent inquiries",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Krishnagiri, Tamil Nadu",
    href: "https://maps.google.com/?q=Krishnagiri+Tamil+Nadu+India",
    sub: "Get directions →",
  },
];

const HOURS = [
  { day: "Monday – Friday", time: "8:00 AM – 8:00 PM" },
  { day: "Saturday", time: "8:00 AM – 6:00 PM" },
  { day: "Sunday", time: "9:00 AM – 2:00 PM" },
  { day: "Emergencies", time: "24 / 7" },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="section-pad bg-[#F5F0EA]"
      aria-label="Contact and appointment booking"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="mb-16">
          <p className="label-tag">Get In Touch</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair)", lineHeight: 1.1 }}
            >
              Book your
              <br />
              appointment today.
            </h2>
            <p className="text-[#9C9189] max-w-xs text-sm leading-relaxed">
              Fill out the form and we&apos;ll confirm within hours via WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: contact info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            {/* Contact cards */}
            <div className="flex flex-col gap-4">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href, sub }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-[#E0D9CF] hover:border-[#2A6B6B]/30 hover:shadow-md transition-all duration-200 group"
                  aria-label={`${label}: ${value}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EBF5F5] flex items-center justify-center shrink-0 group-hover:bg-[#2A6B6B] transition-colors duration-200">
                    <Icon size={18} className="text-[#2A6B6B] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-[#9C9189] font-medium mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-[#1C1917]">{value}</p>
                    <p className="text-xs text-[#9C9189] mt-0.5">{sub}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Hours */}
            <div className="p-6 bg-[#1C1917] rounded-2xl text-[#F5F0EA]">
              <div className="flex items-center gap-2 mb-5">
                <Clock size={16} className="text-[#2A6B6B]" />
                <p className="text-xs font-semibold tracking-widest uppercase text-[#9C9189]">
                  Opening Hours
                </p>
              </div>
              <dl className="flex flex-col gap-3">
                {HOURS.map(({ day, time }) => (
                  <div key={day} className="flex items-center justify-between gap-4">
                    <dt className="text-sm text-[#C4BDB7]">{day}</dt>
                    <dd
                      className={`text-sm font-semibold ${
                        day === "Emergencies" ? "text-[#3D9090]" : "text-[#F5F0EA]"
                      }`}
                    >
                      {time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Map embed placeholder */}
            <div className="rounded-2xl overflow-hidden border border-[#E0D9CF] h-52">
              <iframe
                title="Cyril Ortho Foundation location — Krishnagiri, Tamil Nadu"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62625.12345678!2d78.2136!3d12.5264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac1c5555555555%3A0xabcdef123456!2sKrishnagiri%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: booking form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 lg:p-10 border border-[#E0D9CF] shadow-sm">
              <h3
                className="text-2xl font-bold text-[#1C1917] mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Request an Appointment
              </h3>
              <p className="text-sm text-[#9C9189] mb-8">
                Complete the steps below — we&apos;ll send your request directly via WhatsApp for quick confirmation.
              </p>
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
