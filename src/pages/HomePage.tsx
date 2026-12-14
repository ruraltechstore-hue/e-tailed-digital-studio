import { useEffect } from "react";
import { Nav } from "@/components/etailed/Nav";
import { Hero } from "@/components/etailed/Hero";
import { Services } from "@/components/etailed/Services";
import { About } from "@/components/etailed/About";
import { Footer } from "@/components/etailed/Footer";

export default function HomePage() {
  useEffect(() => {
    document.title = "E-TAILED DIGITAL INDIA — Independent Digital Studio";
  }, []);

  return (
    <>
      <Nav />
      <main className="bg-gradient-to-b from-[#05050a] via-[#111329] to-[#111329]">
        <Hero />
        <div className="relative z-20 rounded-[2rem] md:rounded-[3rem] bg-background overflow-hidden">
          <Services />
          <About />
        </div>
      </main>
      <Footer />
    </>
  );
}
