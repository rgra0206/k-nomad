import { LayoutGrid } from "lucide-react";
import CityCard from "@/components/ui/city-card";
import { Button } from "@/components/ui/button";
import { CITIES } from "@/data/mock-data";

const SORT_OPTIONS = [
  { label: "노마드 점수", value: "score" },
  { label: "생활비 낮은순", value: "cost" },
  { label: "인터넷 속도", value: "internet" },
  { label: "최신 평가순", value: "latest" },
];

const QUICK_TAGS = [
  { label: "전체", value: "전체" },
  { label: "🌿 힐링", value: "힐링" },
  { label: "🌊 바다", value: "바다" },
  { label: "☕ 카페", value: "카페" },
  { label: "💸 저렴", value: "저렴" },
  { label: "🔇 조용", value: "조용" },
  { label: "✨ 힙한", value: "힙한" },
];

const REGION_OPTIONS = [
  "전체", "수도권", "강원", "충청", "경상", "전라", "제주",
];

export default function CityRankingSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 섹션 헤더 */}
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
            <LayoutGrid className="h-5 w-5 text-emerald-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">전체 도시 둘러보기</h2>
            <p className="text-sm text-gray-500">
              {CITIES.length}개 도시 · 실제 거주자 리뷰 기반
            </p>
          </div>
        </div>

        {/* 필터 바 */}
        <div className="mb-6 space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
          {/* 정렬 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-500">정렬</span>
            {SORT_OPTIONS.map((opt, idx) => (
              <button
                key={opt.value}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  idx === 0
                    ? "bg-emerald-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* 지역 필터 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-500">지역</span>
            {REGION_OPTIONS.map((region, idx) => (
              <button
                key={region}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  idx === 0
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {region}
              </button>
            ))}
          </div>

          {/* 태그 */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-500">태그</span>
            {QUICK_TAGS.map((tag, idx) => (
              <button
                key={tag.value}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  idx === 0
                    ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* 카드 그리드 */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CITIES.map((city) => (
            <CityCard key={city.id} city={city} />
          ))}
        </div>

        {/* 더 보기 */}
        <div className="mt-10 flex justify-center">
          <Button
            variant="outline"
            size="lg"
            className="gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
          >
            더 많은 도시 보기 ↓
          </Button>
        </div>
      </div>
    </section>
  );
}
