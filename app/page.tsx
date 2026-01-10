import AboutSection from "@/components/homepage/AboutSection";
import Footer from "@/components/homepage/Footer";
import HeroSection from "@/components/homepage/HeroSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      {/* <FaqSection />
      // <ContactSection /> */} 
      <Footer/>
    </>
  );
}
