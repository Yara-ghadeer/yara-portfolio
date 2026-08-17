import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhatILove from "@/components/WhatILove";
import HowIWork from "@/components/HowIWork";
import BeyondDesign from "@/components/BeyondDesign";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatILove />
        <HowIWork />
        <BeyondDesign />
      </main>
      <Footer />
    </>
  );
}
