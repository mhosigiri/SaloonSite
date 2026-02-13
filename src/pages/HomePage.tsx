import Banner from "../components/Banner/Banner";
import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import Testimonials from "../components/Testimonials/Testimonials";
import Features from "../components/Features/Features";
import Gallery from "../components/Gallery/Gallery";
import Footer from "../components/Footer/Footer";

export default function HomePage() {
  return (
    <>
      <Banner />
      <Hero />
      <Services />
      <Testimonials />
      <Features />
      <Gallery />
      <Footer />
    </>
  );
}
