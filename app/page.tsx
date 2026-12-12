import { About } from "@/components/about";
import { BookingModal } from "@/components/booking-modal";
import { Exams } from "@/components/exams";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Partners } from "@/components/partners";
import { WhyChooseUs } from "@/components/why-choose-us";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Partners />
        <About />
        <Exams />
        <WhyChooseUs />
        <Gallery />
        <Faq />
      </main>
      <Footer />
      <BookingModal />
    </>
  );
}
