import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/sections/hero-section";
import StatsBar from "@/components/sections/stats-bar";
import TopCitiesSection from "@/components/sections/top-cities-section";
import CityRankingSection from "@/components/sections/city-ranking-section";
import ReviewFeedSection from "@/components/sections/review-feed-section";
import HowItWorksSection from "@/components/sections/how-it-works-section";

// 모든 섹션이 Server Component — 클라이언트 번들 최소화
export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* GNB — Sticky Header */}
      <Header />

      <main className="flex-1">
        {/* Section 2: Hero */}
        <HeroSection />

        {/* Section 3: Stats Bar */}
        <StatsBar />

        {/* Section 4: 이달의 추천 TOP 3 */}
        <TopCitiesSection />

        {/* Section 5: 전체 도시 랭킹 */}
        <CityRankingSection />

        {/* Section 6: 실시간 리뷰 피드 */}
        <ReviewFeedSection />

        {/* Section 7: How it works */}
        <HowItWorksSection />
      </main>

      {/* Section 8: Footer */}
      <Footer />
    </div>
  );
}
