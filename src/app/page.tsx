import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Destinations } from "@/components/Destinations";
import { Tours } from "@/components/Tours";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cloud">
      <Nav />
      <Hero />
      <Destinations />
      <Tours />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}