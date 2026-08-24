import type { Metadata } from "next";
import { Kumbh_Sans } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";

// Same face as the reference site. Only 400 and 700 are used, so only those load.
const kumbhSans = Kumbh_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kumbh",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yaraghadeer.com"),
  title: `${profile.name} — ${profile.title}`,
  description:
    "Product Owner and Senior Product Designer with 6+ years shipping fintech and SaaS products. Case studies in fintech, beauty commerce, and fitness.",
  // Stated explicitly: the Figma site previously on this domain set noindex.
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://yaraghadeer.com",
    siteName: profile.name,
    title: `${profile.name} — ${profile.title}`,
    description:
      "Product Owner and Senior Product Designer with 6+ years shipping fintech and SaaS products. Case studies in fintech, beauty commerce, and fitness.",
  },
  twitter: { card: "summary_large_image", description: "Product Owner and Senior Product Designer with 6+ years shipping fintech and SaaS products. Case studies in fintech, beauty commerce, and fitness." },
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
