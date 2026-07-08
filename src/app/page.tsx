import { SiteHeader } from "@/components/SiteHeader";
import HeroCarousel from "@/components/HeroCarousel";
import ShopByAge from "@/components/ShopByAge";
import ShopByCategory from "@/components/ShopByCategory";
import FoodPhilosophy from "@/components/FoodPhilosophy";
import MarqueeTicker from "@/components/MarqueeTicker";
import ProductCarousel from "@/components/ProductCarousel";
import StartingSolids from "@/components/StartingSolids";
import RecipesSection from "@/components/RecipesSection";
import ParentingTips from "@/components/ParentingTips";
import ReviewsSection from "@/components/ReviewsSection";
import JoinFamily from "@/components/JoinFamily";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[rgb(255,238,174)]">
      <SiteHeader />
      <main>
        <HeroCarousel />
        <ShopByAge />
        <ShopByCategory />
        <FoodPhilosophy />
        <MarqueeTicker />
        <ProductCarousel />
        <StartingSolids />
        <RecipesSection />
        <ParentingTips />
        <ReviewsSection />
        <JoinFamily />
      </main>
      <SiteFooter />
    </div>
  );
}
