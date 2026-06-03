'use client';

import { useState } from "react";
import { LayoutGrid } from "lucide-react";
import CityCard from "@/components/ui/city-card";
import { CITIES } from "@/data/mock-data";
import type { BudgetRange, Environment, BestSeason, Region } from "@/types";

const BUDGET_OPTIONS: Array<{ label: string; value: BudgetRange | null }> = [
  { label: "전체", value: null },
  { label: "100만원 이하", value: "100만원 이하" },
  { label: "100~200만원", value: "100~200만원" },
  { label: "200만원 이상", value: "200만원 이상" },
];

const REGION_OPTIONS: Array<{ label: string; value: Region | null }> = [
  { label: "전체", value: null },
  { label: "수도권", value: "수도권" },
  { label: "경상도", value: "경상도" },
  { label: "전라도", value: "전라도" },
  { label: "강원도", value: "강원도" },
  { label: "제주도", value: "제주도" },
  { label: "충청도", value: "충청도" },
];

const ENVIRONMENT_OPTIONS: Array<{ label: string; value: Environment | null }> = [
  { label: "전체", value: null },
  { label: "자연친화", value: "자연친화" },
  { label: "도심선호", value: "도심선호" },
  { label: "카페작업", value: "카페작업" },
  { label: "코워킹 필수", value: "코워킹 필수" },
];

const SEASON_OPTIONS: Array<{ label: string; value: BestSeason | null }> = [
  { label: "전체", value: null },
  { label: "봄", value: "봄" },
  { label: "여름", value: "여름" },
  { label: "가을", value: "가을" },
  { label: "겨울", value: "겨울" },
];

function FilterGroup<T>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: Array<{ label: string; value: T | null }>;
  selected: T | null;
  onSelect: (value: T | null) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-gray-500">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = opt.value === selected;
          return (
            <button
              key={opt.label}
              onClick={() => onSelect(opt.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-emerald-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function CityRankingSection() {
  const [budget, setBudget] = useState<BudgetRange | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [environment, setEnvironment] = useState<Environment | null>(null);
  const [season, setSeason] = useState<BestSeason | null>(null);

  const filtered = [...CITIES]
    .sort((a, b) => b.likes - a.likes)
    .filter((city) => {
      if (budget && city.budgetRange !== budget) return false;
      if (region && city.regionDetail !== region) return false;
      if (environment && !city.environment?.includes(environment)) return false;
      if (season && !city.bestSeasons?.includes(season)) return false;
      return true;
    });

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
          <FilterGroup
            label="예산"
            options={BUDGET_OPTIONS}
            selected={budget}
            onSelect={setBudget}
          />
          <FilterGroup
            label="지역"
            options={REGION_OPTIONS}
            selected={region}
            onSelect={setRegion}
          />
          <FilterGroup
            label="환경"
            options={ENVIRONMENT_OPTIONS}
            selected={environment}
            onSelect={setEnvironment}
          />
          <FilterGroup
            label="최고 계절"
            options={SEASON_OPTIONS}
            selected={season}
            onSelect={setSeason}
          />
        </div>

        {/* 카드 그리드 */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>
        ) : (
          <div className="flex h-48 items-center justify-center rounded-2xl border bg-white text-sm text-gray-400">
            조건에 맞는 도시가 없습니다.
          </div>
        )}
      </div>
    </section>
  );
}
