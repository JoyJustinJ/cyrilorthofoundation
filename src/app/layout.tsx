import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cyril Ortho Foundation — Orthopedic & Mental Wellness Hospital, Krishnagiri",
  description:
    "Expert orthopedic surgery, joint replacement, spine care, sports injury treatment, and mental wellness services in Krishnagiri, Tamil Nadu. 1000+ patients, 15+ years experience.",
  keywords: [
    "orthopedic hospital Krishnagiri",
    "joint replacement Tamil Nadu",
    "spine surgery Krishnagiri",
    "mental wellness psychiatry",
    "Cyril Ortho Foundation",
    "Dr Cyril Jones orthopedic",
    "sports injury treatment",
    "physiotherapy Krishnagiri",
  ],
  openGraph: {
    title: "Cyril Ortho Foundation",
    description: "Premium orthopedic & mental wellness care in Krishnagiri, Tamil Nadu.",
    type: "website",
    locale: "en_IN",
    siteName: "Cyril Ortho Foundation",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://cyrilorthofoundation.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalOrganization",
              name: "Cyril Ortho Foundation",
              description: "Orthopedic and mental wellness hospital in Krishnagiri, Tamil Nadu",
              url: "https://cyrilorthofoundation.com",
              telephone: "+917200008026",
              email: "info@cyrilortho.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Krishnagiri",
                addressRegion: "Tamil Nadu",
                addressCountry: "IN",
              },
              medicalSpecialty: [
                "Orthopedic Surgery",
                "Joint Replacement",
                "Spine Care",
                "Sports Medicine",
                "Psychiatry",
                "Physiotherapy",
              ],
            }),
          }}
        />
      </head>
      <body className={`${playfair.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
