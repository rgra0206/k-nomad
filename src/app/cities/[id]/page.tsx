import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CITIES } from "@/data/mock-data";
import CityDetailHeader from "@/components/sections/city-detail-header";
import CityDetailInfo from "@/components/sections/city-detail-info";
import CityDetailReviews from "@/components/sections/city-detail-reviews";

export function generateStaticParams() {
  return CITIES.map((city) => ({ id: city.id }));
}

export default async function CityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const city = CITIES.find((c) => c.id === id);

  if (!city) notFound();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 뒤로가기 */}
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-emerald-600"
        >
          <ArrowLeft className="h-4 w-4" />
          목록으로
        </Link>

        <div className="flex flex-col gap-6">
          <CityDetailHeader city={city} />
          <CityDetailInfo city={city} />
          <CityDetailReviews cityId={city.id} />
        </div>
      </div>
    </main>
  );
}
