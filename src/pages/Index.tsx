import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { ModelsSection } from "@/components/home/ModelsSection";
import { ListingsSection } from "@/components/home/ListingsSection";
import { RealizationsSection } from "@/components/home/RealizationsSection";
import { RenovationSection } from "@/components/home/RenovationSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { EcoSection } from "@/components/home/EcoSection";
import { CompanySection } from "@/components/home/CompanySection";
import { NewsSection } from "@/components/home/NewsSection";
import { FAQSection } from "@/components/home/FAQSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ModelsSection />
        <ListingsSection />
        <RealizationsSection />
        <RenovationSection />
        <ReviewsSection />
        <EcoSection />
        <CompanySection />
        <NewsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
