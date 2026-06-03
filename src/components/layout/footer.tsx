import Link from "next/link";
import { MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* 브랜드 */}
        <Link href="/" className="flex items-center gap-2 text-white">
          <MapPin className="h-4 w-4 text-emerald-400" />
          <span className="font-bold">노마드코리아</span>
        </Link>
        <p className="mt-2 text-xs leading-relaxed text-gray-500">
          한국 디지털 노마드를 위한 도시 정보 플랫폼
        </p>
        <p className="mt-1 text-xs text-gray-600">
          데이터 출처: 사용자 리뷰 + 직접 조사
        </p>

        <Separator className="my-8 bg-white/5" />

        <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p className="text-xs text-gray-600">
            © 2026 노마드코리아. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            마지막 데이터 갱신: 2026년 6월 1일
          </p>
        </div>
      </div>
    </footer>
  );
}
