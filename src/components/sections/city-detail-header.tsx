'use client';

import { Users } from "lucide-react";
import LikeDislikeButtons from "@/components/ui/like-dislike-buttons";
import { getRegionEmoji } from "@/lib/utils";
import type { City } from "@/types";

interface CityDetailHeaderProps {
  city: City;
}

export default function CityDetailHeader({ city }: CityDetailHeaderProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      {/* 썸네일 */}
      <div className="relative h-56 w-full bg-gradient-to-br from-emerald-100 to-teal-200">
        <div className="flex h-full items-center justify-center text-8xl opacity-25">
          {getRegionEmoji(city.regionDetail)}
        </div>

        <div className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-900/80 text-sm font-bold text-white">
          {city.rank}
        </div>

        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-sm text-white backdrop-blur-sm">
          <Users className="h-4 w-4 text-emerald-400" />
          <span>지금 {city.activeNomads}명 있어요</span>
        </div>
      </div>

      {/* 도시 정보 */}
      <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{city.name}</h1>
          <p className="mt-0.5 text-sm text-gray-400">
            {city.nameEn} · {city.region}
          </p>
        </div>
        <LikeDislikeButtons
          initialLikes={city.likes}
          initialDislikes={city.dislikes}
        />
      </div>
    </div>
  );
}
