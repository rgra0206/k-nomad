import Link from "next/link";
import { Trophy, Wifi, Coffee, ArrowRight, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CITIES } from "@/data/mock-data";

const TAG_EMOJI: Record<string, string> = {
  힐링: "🌿",
  바다: "🌊",
  카페: "☕",
  저렴: "💸",
  조용: "🔇",
  힙한: "✨",
  자연: "🏔️",
  한달살기: "🏠",
  역사: "🏛️",
  도심: "🏙️",
};

const MEDAL = ["🥇", "🥈", "🥉"];

export default function TopCitiesSection() {
  const top3 = CITIES.slice(0, 3);
  const [first, second, third] = top3;
  const now = new Date();
  const monthLabel = `${now.getFullYear()}년 ${now.getMonth() + 1}월`;

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 헤더 */}
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100">
              <Trophy className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                이달의 베스트 노마드 도시
              </h2>
              <p className="text-sm text-gray-500">{monthLabel} 기준</p>
            </div>
          </div>
          <Link
            href="/ranking"
            className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            전체 랭킹 보기
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 1위 — 와이드 카드 */}
        <Link
          href={`/cities/${first.id}`}
          className="group mb-4 flex overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-sm transition-all hover:shadow-md"
        >
          {/* 이미지 영역 */}
          <div className="relative hidden w-72 shrink-0 bg-gradient-to-br from-emerald-100 to-teal-200 sm:block">
            <div className="flex h-full items-center justify-center text-8xl opacity-25">
              🌊
            </div>
            <div className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-sm font-bold text-white shadow">
              🥇 1위
            </div>
          </div>

          {/* 본문 */}
          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <div className="mb-1 flex items-center gap-2 sm:hidden">
                    <span className="text-lg">🥇</span>
                    <span className="text-xs font-semibold text-amber-600">1위</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-emerald-600">
                    {first.name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {first.nameEn} · {first.region}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1">
                  <span className="text-amber-400">{"★".repeat(Math.floor(first.score))}</span>
                  <span className="font-bold text-gray-800">{first.score}</span>
                  <span className="text-xs text-gray-500">({first.reviewCount}명)</span>
                </div>
              </div>

              {/* 핵심 지표 3개 */}
              <div className="mt-4 flex flex-wrap gap-4">
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  💰 <span>{first.monthlyCostMin}~{first.monthlyCostMax}만원/월</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  <Wifi className="h-4 w-4 text-gray-400" />
                  <span>{first.internetSpeed} Mbps</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  <Coffee className="h-4 w-4 text-gray-400" />
                  <span>{first.cafeCount}곳</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-emerald-600">
                  <Users className="h-4 w-4" />
                  <span>지금 {first.activeNomads}명 있어요</span>
                </div>
              </div>

              {/* 태그 */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {first.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600"
                  >
                    {TAG_EMOJI[tag]} {tag}
                  </span>
                ))}
                {first.badges.map((badge) => (
                  <Badge
                    key={badge}
                    variant="outline"
                    className="border-amber-100 bg-amber-50 text-xs text-amber-700"
                  >
                    🏆 {badge}
                  </Badge>
                ))}
              </div>
            </div>

            {/* 대표 리뷰 */}
            {first.topReview && (
              <div className="mt-4 rounded-xl bg-gray-50 p-4">
                <p className="text-sm italic text-gray-600">
                  &ldquo;{first.topReview}&rdquo;
                </p>
                <p className="mt-1 text-xs text-gray-400">— {first.topReviewAuthor}</p>
              </div>
            )}
          </div>
        </Link>

        {/* 2·3위 — 절반씩 */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[second, third].map((city, idx) => (
            <Link
              key={city.id}
              href={`/cities/${city.id}`}
              className="group flex overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md"
            >
              {/* 이미지 */}
              <div className="relative hidden w-32 shrink-0 bg-gradient-to-br from-emerald-50 to-teal-100 sm:block">
                <div className="flex h-full items-center justify-center text-5xl opacity-30">
                  {idx === 0 ? "🏔️" : "☕"}
                </div>
                <div className="absolute left-2 top-2 text-base">
                  {MEDAL[idx + 1]}
                </div>
              </div>

              {/* 본문 */}
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="mb-0.5 flex items-center gap-1.5 sm:hidden">
                      <span>{MEDAL[idx + 1]}</span>
                      <span className="text-xs text-gray-400">{idx + 2}위</span>
                    </div>
                    <h3 className="font-bold text-gray-900 group-hover:text-emerald-600">
                      {city.name}
                    </h3>
                    <p className="text-xs text-gray-400">{city.region}</p>
                  </div>
                  <span className="text-sm font-semibold text-amber-400">
                    ★ {city.score}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                  <span>💰 {city.monthlyCostMin}~{city.monthlyCostMax}만원</span>
                  <span>📶 {city.internetSpeed}M</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {city.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
                    >
                      {TAG_EMOJI[tag]} {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
