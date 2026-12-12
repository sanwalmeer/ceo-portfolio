import { Poppins } from "next/font/google";
import "./globals.css";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import SmoothScroll from "../components/ui/SmoothScroll";
import { site } from "../data/content";

// Site font: Poppins everywhere (headlines and body). Swap it here to change the site's typography.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
});

const pageTitle = `${site.name} — ${site.title}, ${site.company}`;

export const metadata = {
  title: pageTitle,
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    title: pageTitle,
    description: site.description,
    type: "profile",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: site.description,
  },
};

export const viewport = {
  themeColor: "#0b1626",
};

// Structured data: tells search engines who this website is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  worksFor: { "@type": "Organization", name: site.company, url: site.companyUrl },
  sameAs: site.social.map((s) => s.url).filter(Boolean),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        {/* Keyboard users can jump straight to the content */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
