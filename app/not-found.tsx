import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PillButton from "@/components/PillButton";

export const metadata: Metadata = {
  title: "Page not found — Yara Ghadeer",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-shell px-5 pt-8 sm:px-8 sm:pt-12">
        <section className="rounded-card bg-white px-6 py-20 text-center sm:px-12 sm:py-28">
          <h1 className="text-display">Page not found</h1>
          <p className="mx-auto mt-4 max-w-[420px] text-body text-subtle">
            That link doesn&apos;t lead anywhere. The work is all still here.
          </p>
          <div className="mt-10">
            <PillButton href="/">Back home</PillButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
