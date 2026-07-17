import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import Navigation from "./components/layout/Navigation";
import Footer from "./components/layout/Footer";
import Analytics from "./components/analytics/Analytics";
import LenisScroll from "./components/LenisScroll";

const siteUrl = "https://harshdeepsingh.io";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Harshdeep Singh | Websites, Growth & Performance Marketing", template: "%s | Harshdeep Singh" },
  description: "Conversion-focused websites, performance marketing campaigns and social media systems built to turn attention into growth.",
  alternates: { canonical: "/" },
  openGraph: { title: "I Build Digital Experiences That Turn Attention Into Growth", description: "Experience, traffic, content and conversion—connected into one system.", url: siteUrl, siteName: "Harshdeep Singh Channa", type: "website" },
  twitter: { card: "summary_large_image", title: "Harshdeep Singh Channa — Digital Growth Partner", description: "Websites, performance marketing and creator systems built for growth." },
  robots: { index: true, follow: true },
};

const jsonLd = { "@context": "https://schema.org", "@type": ["Person", "ProfessionalService"], name: "Harshdeep Singh Channa", url: siteUrl, email: "mailto:harshdeepchanna16@gmail.com", jobTitle: "Digital Growth Partner", description: "Website development, performance marketing, creator growth and digital growth systems for ambitious businesses.", address: { "@type": "PostalAddress", addressLocality: "Bhopal", addressRegion: "Madhya Pradesh", addressCountry: "IN" }, sameAs: ["https://www.linkedin.com/in/inharshdeepsingh/", "https://instagram.com/harshdee.p"], areaServed: "Worldwide" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body><a className="skip-link" href="#main-content">Skip to content</a><Navigation /><div id="main-content">{children}</div><Footer /><LenisScroll /><Analytics /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /></body></html>;
}
