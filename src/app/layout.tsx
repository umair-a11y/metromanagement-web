import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Metro Management",
  description: "Licensed, insured condominium management for high-rise, townhouse, and mixed-use communities across the GTA.",
};

const globalSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "name": "Metro Management",
  "image": "https://metromanagement.ca/og-image.png",
  "@id": "https://metromanagement.ca",
  "url": "https://metromanagement.ca",
  "telephone": "+16478362737",
  "email": "info@metromanagement.ca",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "3A-5456 Tomken Rd",
    "addressLocality": "Mississauga",
    "addressRegion": "ON",
    "postalCode": "L4W 2Z5",
    "addressCountry": "CA"
  },
  "areaServed": ["Mississauga", "Toronto", "Brampton", "Etobicoke", "Oakville", "Vaughan", "GTA"]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }} />
        <Header />
        <main className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
