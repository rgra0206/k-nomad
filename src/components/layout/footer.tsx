import Link from "next/link";
import { MapPin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  서비스: [
    { label: "도시 랭킹", href: "/ranking" },
    { label: "지도 보기", href: "/map" },
    { label: "리뷰 쓰기", href: "/review" },
  ],
  도시: [
    { label: "제주", href: "/cities/jeju" },
    { label: "부산", href: "/cities/busan" },
    { label: "강릉", href: "/cities/gangneung" },
    { label: "전주", href: "/cities/jeonju" },
    { label: "경주", href: "/cities/gyeongju" },
    { label: "춘천", href: "/cities/chuncheon" },
    { label: "대전", href: "/cities/daejeon" },
  ],
  정보: [
    { label: "서비스 소개", href: "/about" },
    { label: "이용약관", href: "/terms" },
    { label: "개인정보처리방침", href: "/privacy" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* 브랜드 */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-white">
              <MapPin className="h-4 w-4 text-emerald-400" />
              <span className="font-bold">노마드코리아</span>
            </Link>
            <p className="mt-2 text-xs leading-relaxed text-gray-500">
              한국 디지털 노마드를 위한
              <br />
              도시 정보 플랫폼
            </p>
            <p className="mt-4 text-xs text-gray-600">
              데이터 출처: 사용자 리뷰 + 직접 조사
            </p>
          </div>

          {/* 링크 그룹 */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-300">
                {group}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-emerald-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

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
