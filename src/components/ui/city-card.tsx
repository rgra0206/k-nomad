import Link from "next/link";
import { Wifi, Coffee, ArrowRight, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { City } from "@/types";

interface CityCardProps {
  city: City;
  variant?: "default" | "featured";
}

const BADGE_STYLE: Record<string, string> = {
  베스트인터넷: "bg-blue-50 text-blue-700 border-blue-100",
  가성비최고: "bg-amber-50 text-amber-700 border-amber-100",
  힐링명소: "bg-green-50 text-green-700 border-green-100",
  단골방문지: "bg-purple-50 text-purple-700 border-purple-100",
  안전도시: "bg-sky-50 text-sky-700 border-sky-100",
  카페천국: "bg-orange-50 text-orange-700 border-orange-100",
};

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

function StarRating({ score }: { score: number }) {
  return (
    <span className="flex items-center gap-1">
      <span className="text-amber-400">{"★".repeat(Math.floor(score))}</span>
      {score % 1 >= 0.5 && <span className="text-amber-300">☆</span>}
      <span className="ml-1 text-sm font-semibold text-gray-700">{score}</span>
    </span>
  );
}

export default function CityCard({ city, variant = "default" }: CityCardProps) {
  const isFeatured = variant === "featured";

  return (
    <Link
      href={`/cities/${city.id}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
        isFeatured ? "border-emerald-200 ring-1 ring-emerald-200" : "border-gray-100"
      }`}
    >
      {/* 썸네일 영역 */}
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-emerald-100 to-teal-200">
        {/* 실제 이미지가 없으므로 플레이스홀더 */}
        <div className="flex h-full items-center justify-center text-6xl opacity-30">
          {city.regionDetail === "제주"
            ? "🌊"
            : city.regionDetail === "강원"
              ? "🏔️"
              : city.regionDetail === "경상"
                ? "🌃"
                : city.regionDetail === "전라"
                  ? "🏛️"
                  : "🏙️"}
        </div>

        {/* 랭킹 뱃지 */}
        <div className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-gray-900/80 text-xs font-bold text-white">
          {city.rank}
        </div>

        {/* 활성 노마드 수 (FOMO) */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
          <Users className="h-3 w-3 text-emerald-400" />
          <span>지금 {city.activeNomads}명</span>
        </div>
      </div>

      {/* 카드 본문 */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* 도시명 + 별점 */}
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-gray-900 group-hover:text-emerald-600">
                {city.name}
              </h3>
              <p className="text-xs text-gray-400">
                {city.nameEn} · {city.region}
              </p>
            </div>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <StarRating score={city.score} />
            <span className="text-xs text-gray-400">({city.reviewCount}명)</span>
          </div>
        </div>

        {/* 핵심 지표 */}
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-gray-50 p-3 text-center">
          <div>
            <p className="text-xs text-gray-400">생활비/월</p>
            <p className="text-xs font-semibold text-gray-700">
              {city.monthlyCostMin}~{city.monthlyCostMax}만
            </p>
          </div>
          <div className="border-x border-gray-100">
            <div className="flex items-center justify-center gap-0.5">
              <Wifi className="h-3 w-3 text-gray-400" />
              <p className="text-xs text-gray-400">인터넷</p>
            </div>
            <p className="text-xs font-semibold text-gray-700">
              {city.internetSpeed}M
            </p>
          </div>
          <div>
            <div className="flex items-center justify-center gap-0.5">
              <Coffee className="h-3 w-3 text-gray-400" />
              <p className="text-xs text-gray-400">카페</p>
            </div>
            <p className="text-xs font-semibold text-gray-700">
              {city.cafeCount}곳
            </p>
          </div>
        </div>

        {/* 태그 */}
        <div className="flex flex-wrap gap-1">
          {city.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-0.5 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {TAG_EMOJI[tag]} {tag}
            </span>
          ))}
        </div>

        {/* 뱃지 */}
        {city.badges.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {city.badges.map((badge) => (
              <Badge
                key={badge}
                variant="outline"
                className={`text-xs ${BADGE_STYLE[badge] ?? ""}`}
              >
                🏆 {badge}
              </Badge>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-3">
          <span className="text-xs text-gray-400">자세히 보기</span>
          <ArrowRight className="h-4 w-4 text-emerald-500 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
