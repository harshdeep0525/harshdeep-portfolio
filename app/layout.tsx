import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import ClientProviders from "./components/ClientProviders";

export const metadata: Metadata = {
  title: "Harshdeep Singh | Performance Marketing & Growth Strategist",
  description: "The personal portfolio of Harshdeep Singh, a performance marketing and growth strategist specializing in elevating premium brands in the hospitality, lifestyle, and consumer sectors.",
  openGraph: {
    title: "Harshdeep Singh | Growth Strategist",
    description:
      "Growth-focused portfolio for Harshdeep Singh, specializing in premium hospitality, lifestyle, and consumer brand performance.",
    type: "website",
    siteName: "Harshdeep Singh Portfolio",
    url: "https://harshdeepsingh.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshdeep Singh | Performance Marketing & Growth Strategist",
    description: "Elevating elite brands through premium performance growth, campaign strategy, and conversion-led brand experiences.",
    creator: "@harshdeepsingh",
    images: ["/twitter-image.jpg"], // Replace with your actual Twitter image URL
  },
  metadataBase: new URL("https://harshdeepsingh.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-white">
        <ClientProviders>{children}</ClientProviders>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Harshdeep Singh",
              jobTitle: "Performance Marketing & Growth Strategist",
              url: "https://harshdeepsingh.com",
              sameAs: [
              "https://www.linkedin.com/in/inharshdeepsingh/",
              "https://instagram.com/harshdee.p"
              ],
              description:
              "The personal portfolio of Harshdeep Singh, a performance marketing and growth strategist specializing in elevating premium brands in the hospitality, lifestyle, and consumer sectors.",
            }),
          }}
        />
      </body>
    </html>
  );
}
