import HeroSection from "./components/HeroSection";
import TrustedBy from "./components/TrustedBy";
import AboutMe from "./components/AboutMe";
import MyExpertise from "./components/MyExpertise";
import Portfolio from "./components/Portfolio";
import MyApproach from "./components/MyApproach";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustedBy />
      <AboutMe />
      <MyExpertise />
      <Portfolio />
      <MyApproach />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}