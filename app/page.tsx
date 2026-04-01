import { TopNavBar } from "@/components/layout/top-nav-bar"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/landing/hero-section"
import { SearchSection } from "@/components/landing/search-section"
import { BenefitsSection } from "@/components/landing/benefits-section"
import { BusinessSection } from "@/components/landing/business-section"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopNavBar />
      <main className="flex-1">
        <HeroSection />
        <SearchSection />
        <BenefitsSection />
        <BusinessSection />
      </main>
      <Footer />
    </div>
  )
}
