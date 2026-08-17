import type { Metadata } from "next";
import { Kumbh_Sans } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";

// Same face as the reference site. Variable, so every weight comes from one file.
const kumbhSans = Kumbh_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-kumbh",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description:
    "6+ years shipping fintech and SaaS products across the Middle East. Product ownership from requirements to release.",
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
