'use client';

import { Users } from "lucide-react";
import LikeDislikeButtons from "@/components/ui/like-dislike-buttons";
import type { City } from "@/types";

interface CityCardProps {
  city: City;
  variant?: "default" | "featured";
}

export default function CityCard({ city, variant = "default" }: CityCardProps) {
  const isFeatured = variant === "featured";

  const regionEmoji =
    city.regionDetail === "제주도"
      ? "🌊"
      : city.regionDetail === "강원도"
        ? "🏔️"
        : city.regionDetail === "경상도"
          ? "🌃"
          : city.regionDetail === "전라도"
            ? "🏛️"
            : "🏙️";

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
        isFeatured ? "border-emerald-200 ring-1 ring-emerald-200" : "border-gray-100"
      }`}
    >
      {/* 썸네일 */}
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-emerald-100 to-teal-200">
        <div className="flex h-full items-center justify-center text-6xl opacity-30">
          {regionEmoji}
        </div>

        <div className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-gray-900/80 text-xs font-bold text-white">
          {city.rank}
        </div>

        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
          <Users className="h-3 w-3 text-emerald-400" />
          <span>지금 {city.activeNomads}명</span>
        </div>
      </div>

      {/* 카드 본문 */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* 도시명 */}
        <div>
          <h3 className="text-base font-bold text-gray-900 group-hover:text-emerald-600">
            {city.name}
          </h3>
          <p className="text-xs text-gray-400">
            {city.nameEn} · {city.region}
          </p>
        </div>

        {/* Key-Value 정보 */}
        <dl className="grid grid-cols-1 gap-1.5 text-xs">
          {city.budgetRange && (
            <div className="flex justify-between">
              <dt className="text-gray-400">예산</dt>
              <dd className="font-medium text-gray-700">{city.budgetRange}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-gray-400">지역</dt>
            <dd className="font-medium text-gray-700">{city.regionDetail}</dd>
          </div>
          {city.environment && city.environment.length > 0 && (
            <div className="flex justify-between">
              <dt className="text-gray-400">환경</dt>
              <dd className="font-medium text-gray-700">{city.environment.join(" · ")}</dd>
            </div>
          )}
          {city.bestSeasons && city.bestSeasons.length > 0 && (
            <div className="flex justify-between">
              <dt className="text-gray-400">최고 계절</dt>
              <dd className="font-medium text-gray-700">{city.bestSeasons.join(" · ")}</dd>
            </div>
          )}
        </dl>

        {/* 좋아요/싫어요 */}
        <div className="mt-auto border-t border-gray-50 pt-3">
          <LikeDislikeButtons
            initialLikes={city.likes}
            initialDislikes={city.dislikes}
          />
        </div>
      </div>
    </div>
  );
}
