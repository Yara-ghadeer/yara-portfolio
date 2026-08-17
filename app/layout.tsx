import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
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
    <html lang="en" dir="ltr" className={poppins.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
