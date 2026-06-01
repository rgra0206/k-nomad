import Link from "next/link";
import { MapPin, Search, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-gray-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* 로고 */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-white"
        >
          <MapPin className="h-5 w-5 text-emerald-400" />
          <span className="text-lg font-bold tracking-tight">
            노마드코리아
          </span>
        </Link>

        {/* 검색창 (중간) */}
        <div className="relative hidden max-w-xs flex-1 sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="search"
            placeholder="도시 검색..."
            className="h-9 border-white/10 bg-white/10 pl-9 text-sm text-white placeholder:text-gray-400 focus-visible:ring-emerald-500"
          />
        </div>

        {/* 네비게이션 */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            홈
          </Link>
          <Link
            href="/ranking"
            className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            도시 랭킹
          </Link>
          <Link
            href="/map"
            className="rounded-md px-3 py-2 text-sm font-medium text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            지도 보기
          </Link>
        </nav>

        {/* 우측 액션 */}
        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="hidden text-gray-300 hover:bg-white/10 hover:text-white sm:flex"
          >
            로그인
          </Button>
          <Button
            size="sm"
            className="gap-1.5 bg-emerald-500 text-white hover:bg-emerald-600"
          >
            <PenLine className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">리뷰 쓰기</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
