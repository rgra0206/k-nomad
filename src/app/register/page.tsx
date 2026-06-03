import Link from "next/link";
import { MapPin, Mail, Lock, User, ArrowRight, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { signUp } from "@/app/auth/actions";

const NOMAD_TYPES = [
  { label: "💻 개발자·IT", value: "dev" },
  { label: "🎨 디자이너", value: "design" },
  { label: "✍️ 마케터·작가", value: "marketing" },
  { label: "📹 크리에이터", value: "creator" },
  { label: "💼 사업가", value: "business" },
  { label: "기타", value: "other" },
];

const BENEFITS = [
  "도시 평가 & 리뷰 작성",
  "내 방문 도시 지도 기록",
  "한달살기 후기 공유",
  "커뮤니티 채팅 참여",
];

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-gray-950 via-gray-900 to-emerald-950">
      {/* 배경 장식 */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-teal-400/5 blur-3xl" />
      </div>

      {/* 헤더 */}
      <header className="relative z-10 border-b border-white/5 bg-gray-950/50 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 text-white">
            <MapPin className="h-5 w-5 text-emerald-400" />
            <span className="text-lg font-bold tracking-tight">노마드코리아</span>
          </Link>
        </div>
      </header>

      {/* 메인 */}
      <main className="relative z-10 flex flex-1 items-start justify-center px-4 py-12">
        <div className="grid w-full max-w-4xl gap-8 lg:grid-cols-[1fr_1.4fr]">

          {/* 왼쪽 — 혜택 안내 */}
          <div className="hidden flex-col justify-center gap-8 lg:flex">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                <span className="text-xs font-medium text-emerald-300">무료 가입</span>
              </div>
              <h2 className="text-3xl font-bold leading-snug text-white">
                노마드코리아와 함께<br />
                <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                  나만의 노마드 라이프
                </span>를<br />
                기록해보세요.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                가입하면 도시 리뷰 작성부터 한달살기 후기 공유,
                커뮤니티 참여까지 모든 기능을 무료로 이용할 수 있어요.
              </p>
            </div>

            {/* 혜택 목록 */}
            <div className="space-y-3">
              {BENEFITS.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                  <span className="text-sm text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>

            {/* 하단 통계 */}
            <div className="rounded-xl border border-white/5 bg-white/5 p-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-white">4,821<span className="ml-0.5 text-sm font-normal text-gray-400">명</span></p>
                  <p className="text-xs text-gray-500">함께하는 노마드</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">12,047<span className="ml-0.5 text-sm font-normal text-gray-400">개</span></p>
                  <p className="text-xs text-gray-500">공유된 리뷰</p>
                </div>
              </div>
            </div>
          </div>

          {/* 오른쪽 — 가입 폼 */}
          <div className="rounded-2xl border border-white/10 bg-gray-900/80 p-8 shadow-2xl backdrop-blur-sm">
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-white">계정 만들기</h1>
              <p className="mt-1.5 text-sm text-gray-400">
                이미 계정이 있으신가요?{" "}
                <Link href="/login" className="font-medium text-emerald-400 hover:text-emerald-300">
                  로그인
                </Link>
              </p>
            </div>

            {/* 에러 메시지 */}
            {error && (
              <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <p className="text-sm text-red-300">{decodeURIComponent(error)}</p>
              </div>
            )}

            {/* 소셜 가입 (UI 전용 — 미구현) */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2 border-white/10 bg-white/5 text-sm text-white hover:bg-white/10"
                disabled
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path fill="#FEE500" d="M12 3C7.03 3 3 6.58 3 11c0 2.67 1.45 5.03 3.7 6.57L5.98 21l3.64-1.9C10.37 19.35 11.17 19.5 12 19.5c4.97 0 9-3.58 9-8s-4.03-8-9-8z"/>
                </svg>
                카카오
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2 border-white/10 bg-white/5 text-sm text-white hover:bg-white/10"
                disabled
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                구글
              </Button>
            </div>

            <div className="my-5 flex items-center gap-4">
              <Separator className="flex-1 bg-white/10" />
              <span className="text-xs text-gray-500">또는 이메일로</span>
              <Separator className="flex-1 bg-white/10" />
            </div>

            {/* 가입 폼 — action={signUp} 으로 Server Action 연결 */}
            <form className="space-y-4" action={signUp}>
              {/* 닉네임 */}
              <div className="space-y-1.5">
                <label htmlFor="nickname" className="text-xs font-medium text-gray-300">닉네임</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    id="nickname"
                    name="nickname"
                    type="text"
                    placeholder="nomad_kim"
                    className="h-11 border-white/10 bg-white/5 pl-10 text-white placeholder:text-gray-600 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* 이메일 */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-medium text-gray-300">이메일</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="hello@nomadkorea.com"
                    className="h-11 border-white/10 bg-white/5 pl-10 text-white placeholder:text-gray-600 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* 비밀번호 */}
              <div className="space-y-1.5">
                <label htmlFor="password" className="text-xs font-medium text-gray-300">비밀번호</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    placeholder="8자 이상 입력"
                    className="h-11 border-white/10 bg-white/5 pl-10 text-white placeholder:text-gray-600 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
                  />
                </div>
                <p className="text-xs text-gray-600">영문, 숫자 포함 8자 이상</p>
              </div>

              {/* 노마드 유형 (선택, 서버로 전달되지 않음 — UI 전용) */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-300">
                  직업 유형 <span className="text-gray-600">(선택)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {NOMAD_TYPES.map((type) => (
                    <Badge
                      key={type.value}
                      variant="outline"
                      className="cursor-pointer border-white/10 bg-white/5 text-gray-400 transition-all hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300"
                    >
                      {type.label}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* 약관 동의 */}
              <div className="space-y-2 rounded-xl border border-white/5 bg-white/3 p-3">
                <div className="flex items-center gap-2">
                  <input
                    id="terms-all"
                    type="checkbox"
                    className="h-4 w-4 rounded border-white/20 bg-white/10 accent-emerald-500"
                  />
                  <label htmlFor="terms-all" className="text-sm font-medium text-gray-300">
                    전체 동의
                  </label>
                </div>
                <Separator className="bg-white/5" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      required
                      className="h-3.5 w-3.5 rounded border-white/20 bg-white/10 accent-emerald-500"
                    />
                    <label htmlFor="terms" className="text-xs text-gray-400">
                      이용약관 동의 <span className="text-emerald-500">(필수)</span>
                    </label>
                  </div>
                  <Link href="/terms" className="text-xs text-gray-600 underline hover:text-gray-400">보기</Link>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      id="privacy"
                      name="privacy"
                      type="checkbox"
                      required
                      className="h-3.5 w-3.5 rounded border-white/20 bg-white/10 accent-emerald-500"
                    />
                    <label htmlFor="privacy" className="text-xs text-gray-400">
                      개인정보처리방침 동의 <span className="text-emerald-500">(필수)</span>
                    </label>
                  </div>
                  <Link href="/privacy" className="text-xs text-gray-600 underline hover:text-gray-400">보기</Link>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="marketing"
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-white/20 bg-white/10 accent-emerald-500"
                  />
                  <label htmlFor="marketing" className="text-xs text-gray-400">
                    마케팅 정보 수신 동의 <span className="text-gray-600">(선택)</span>
                  </label>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full gap-2 bg-emerald-500 text-white hover:bg-emerald-600"
                size="lg"
              >
                노마드코리아 시작하기
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
