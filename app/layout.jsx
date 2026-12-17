import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const title = "Vignesh Nagarajan - Business Technology & Smart Factory Leader";
const description =
  "Smart manufacturing and Industry 4.0 leader: scaling Industry 4.0 across global businesses, leading AI in manufacturing and operations, and turning technology into EBIT value. Senior Manager, Smart Factory Solutions at Magna International.";

// Search terms only - these describe the roles Vignesh is relevant to, not titles he holds.
const keywords = [
  "Smart Factory",
  "Smart Manufacturing",
  "Industry 4.0",
  "Digital Transformation",
  "Manufacturing Technology Leadership",
  "Director Smart Factory",
  "Director Smart Manufacturing",
  "Head of Industry 4.0",
  "Head of Digital Transformation",
  "AI in Manufacturing",
  "Business Technology Strategy",
];

export const metadata = {
  title,
  description,
  keywords,
  metadataBase: new URL("https://vigneshnagarajan.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://vigneshnagarajan.com",
    images: ["/profile.png"],
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/profile.png"],
  },
};

export const viewport = {
  themeColor: "#05080f",
};

// Runs before paint so a saved light/dark choice never flashes the wrong theme.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vignesh Nagarajan",
  jobTitle: "Senior Manager, Smart Factory Solutions",
  worksFor: { "@type": "Organization", name: "Magna International" },
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  url: "https://vigneshnagarajan.com",
  image: "https://vigneshnagarajan.com/profile.png",
  sameAs: ["https://www.linkedin.com/in/nvignesh20"],
  knowsAbout: ["Industry 4.0", "Digital transformation", "Industrial IoT", "Industrial AI", "OT/IT integration", "Smart factory"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${interTight.variable} ${mono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
