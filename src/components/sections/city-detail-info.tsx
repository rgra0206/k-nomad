import type { City } from "@/types";

interface CityDetailInfoProps {
  city: City;
}

interface InfoItemProps {
  label: string;
  value: string;
}

function InfoItem({ label, value }: InfoItemProps) {
  return (
    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
      <dt className="mb-1 text-xs font-medium text-gray-400">{label}</dt>
      <dd className="text-sm font-semibold text-gray-800">{value}</dd>
    </div>
  );
}

export default function CityDetailInfo({ city }: CityDetailInfoProps) {
  return (
    <section>
      <h2 className="mb-4 text-base font-bold text-gray-900">도시 정보</h2>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {city.budgetRange && (
          <InfoItem label="예산" value={city.budgetRange} />
        )}
        <InfoItem label="지역" value={city.regionDetail} />
        {city.environment && city.environment.length > 0 && (
          <InfoItem label="환경" value={city.environment.join(" · ")} />
        )}
        {city.bestSeasons && city.bestSeasons.length > 0 && (
          <InfoItem label="최고 계절" value={city.bestSeasons.join(" · ")} />
        )}
      </dl>
    </section>
  );
}
