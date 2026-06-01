import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const QUICK_FILTERS = [
  { label: "💸 저물가", value: "저렴" },
  { label: "⚡ 인터넷 빠름", value: "베스트인터넷" },
  { label: "🌊 바다 근처", value: "바다" },
  { label: "🌿 자연환경", value: "자연" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-emerald-950">
      {/* 배경 장식 */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-400/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* 서브 라벨 */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-emerald-300">
              한국 디지털 노마드 정보 플랫폼
            </span>
          </div>

          {/* 헤드카피 */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            대한민국에서
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              일하며 살기 좋은 도시
            </span>
            를 찾아보세요.
          </h1>

          {/* 서브카피 */}
          <p className="mt-6 text-base leading-relaxed text-gray-400 sm:text-lg">
            디지털 노마드 · 재택근무 · 한달살기를 위한
            <br className="hidden sm:block" />
            한국 도시 가이드. 직접 살아본 사람들의 솔직한 평가.
          </p>

          {/* 검색창 */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                placeholder="도시 이름을 검색하세요... (예: 제주, 부산)"
                className="h-14 rounded-2xl border-white/10 bg-white/10 pl-12 pr-4 text-base text-white placeholder:text-gray-500 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20"
              />
            </div>

            {/* 빠른 필터 */}
            <div className="flex flex-wrap justify-center gap-2">
              <span className="text-sm text-gray-500">빠른 탐색 →</span>
              {QUICK_FILTERS.map((filter) => (
                <Badge
                  key={filter.value}
                  variant="outline"
                  className="cursor-pointer border-white/10 bg-white/5 text-gray-300 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300"
                >
                  {filter.label}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
