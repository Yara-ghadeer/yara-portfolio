import type { Metadata } from "next";
import { Kumbh_Sans } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";

// Same face as the reference site. 500 carries the Msool hero's tagline, which
// has to sit below the name's 700 — without the face, CSS resolves 500 down to 400.
const kumbhSans = Kumbh_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-kumbh",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yaraghadeer.com"),
  title: `${profile.name} — ${profile.title}`,
  description:
    "Senior Product Designer and Product Owner with 7+ years shipping fintech, marketplace and SaaS products. Case studies in property SaaS, on-demand logistics, fintech, and beauty commerce.",
  // Stated explicitly: the Figma site previously on this domain set noindex.
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://yaraghadeer.com",
    siteName: profile.name,
    title: `${profile.name} — ${profile.title}`,
    description:
      "Senior Product Designer and Product Owner with 7+ years shipping fintech, marketplace and SaaS products. Case studies in property SaaS, on-demand logistics, fintech, and beauty commerce.",
  },
  twitter: {
    card: "summary_large_image",
    description:
      "Senior Product Designer and Product Owner with 7+ years shipping fintech, marketplace and SaaS products. Case studies in property SaaS, on-demand logistics, fintech, and beauty commerce.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={kumbhSans.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
