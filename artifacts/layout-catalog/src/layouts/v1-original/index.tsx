import Header from "./Header";
import HeroSection from "./HeroSection";
import HeadlineSection from "./HeadlineSection";
import FeaturesGrid from "./FeaturesGrid";
import ContentSlider from "./ContentSlider";
import AwardsSection from "./AwardsSection";
import AccessibilitySection from "./AccessibilitySection";
import ServicesGrid from "./ServicesGrid";
import FAQSection from "./FAQSection";
import Footer from "./Footer";

export default function V1Original() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <HeadlineSection />
      <FeaturesGrid />
      <ContentSlider />
      <AwardsSection />
      <AccessibilitySection />
      <ServicesGrid />
      <FAQSection />
      <Footer />
    </div>
  );
}
