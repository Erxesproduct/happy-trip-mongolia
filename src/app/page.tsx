import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Destinations } from "@/components/Destinations";
import { JourneyMark } from "@/components/JourneyMark";
import { Tours } from "@/components/Tours";
import { Stories } from "@/components/Stories";
import { Moments } from "@/components/Moments";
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
      <JourneyMark code="02" label="The journeys" />
      <Tours />
      <Stories />
      <JourneyMark code="04" label="Stories & moments" className="bg-ivory" />
      <Moments />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
