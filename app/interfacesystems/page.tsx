
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ISHeroSection from "../components/ISHeroSection";
import ISPotfolio from "../components/ISPotfolio";
import ISSkillsandTools from "../components/ISSkillsandTools";
import ISTrustedBy from "../components/ISTrustedBy";
import MyApproach from "../components/MyApproach";
import Testimonials from "../components/Testimonials";



export default function Home() {
  return (
    <>
      <ISHeroSection />
      <ISPotfolio />
      <MyApproach />
      <ISSkillsandTools />
      <ISTrustedBy />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}