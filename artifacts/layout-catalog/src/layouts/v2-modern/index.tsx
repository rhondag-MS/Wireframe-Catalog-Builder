import Header from "./Header";
import HeroSection from "./HeroSection";
import FeaturesCards from "./FeaturesCards";
import GalleryScroll from "./GalleryScroll";
import AwardsSection from "./AwardsSection";
import AccessibilitySection from "./AccessibilitySection";
import ServicesMasonry from "./ServicesMasonry";
import FAQSection from "./FAQSection";
import Footer from "./Footer";

export default function V2Modern() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturesCards />
      <GalleryScroll />
      <AwardsSection />
      <AccessibilitySection />
      <ServicesMasonry />
      <FAQSection />
      <Footer />
    </div>
  );
}
