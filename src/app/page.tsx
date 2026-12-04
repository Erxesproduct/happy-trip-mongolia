import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TravelSearch } from "@/components/TravelSearch";
import { Destinations } from "@/components/Destinations";
import { JourneyMark } from "@/components/JourneyMark";
import { Tours } from "@/components/Tours";
import { WorldMap } from "@/components/WorldMap";
import { ExploreByExperience } from "@/components/ExploreByExperience";
import { TravelCalendar } from "@/components/TravelCalendar";
import { FindMyTrip } from "@/components/FindMyTrip";
import { Stories } from "@/components/Stories";
import { Moments } from "@/components/Moments";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { BookingRequest } from "@/components/BookingRequest";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cloud">
      <Nav />
      <Hero />
      <TravelSearch />
      <Destinations />
      <JourneyMark code="02" label="The journeys" />
      <Tours />
      <WorldMap />
      <ExploreByExperience />
      <JourneyMark code="03" label="Calendar & planning" className="bg-ivory" />
      <TravelCalendar />
      <FindMyTrip />
      <Stories />
      <JourneyMark code="04" label="Stories & moments" className="bg-ivory" />
      <Moments />
      <About />
      <FAQ />
      <BookingRequest />
      <Contact />
      <Footer />
    </main>
  );
}
