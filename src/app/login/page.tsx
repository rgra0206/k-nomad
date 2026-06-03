import Link from "next/link";
import { MapPin, Mail, Lock, ArrowRight, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { signIn } from "@/app/auth/actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>
}) {
  const { error, message } = await searchParams

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-gray-950 via-gray-900 to-emerald-950">
      {/* 배경 장식 */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-400/5 blur-3xl" />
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
      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          {/* 카드 */}
          <div className="rounded-2xl border border-white/10 bg-gray-900/80 p-8 shadow-2xl backdrop-blur-sm">
            {/* 타이틀 */}
            <div className="mb-8 text-center">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
                <MapPin className="h-6 w-6 text-emerald-400" />
              </div>
              <h1 className="text-2xl font-bold text-white">다시 돌아오셨군요!</h1>
              <p className="mt-2 text-sm text-gray-400">
                이메일과 비밀번호로 로그인하세요
              </p>
            </div>

            {/* 성공 메시지 */}
            {message && (
              <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
                <CheckCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <p className="text-sm text-emerald-300">{decodeURIComponent(message)}</p>
              </div>
            )}

            {/* 에러 메시지 */}
            {error && (
              <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                <p className="text-sm text-red-300">{decodeURIComponent(error)}</p>
              </div>
            )}

            {/* 소셜 로그인 (UI 전용 — 미구현) */}
            <div className="space-y-3">
              <Button
                type="button"
                variant="outline"
                className="w-full gap-3 border-white/10 bg-white/5 text-white hover:bg-white/10"
                disabled
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#FEE500" d="M12 3C7.03 3 3 6.58 3 11c0 2.67 1.45 5.03 3.7 6.57L5.98 21l3.64-1.9C10.37 19.35 11.17 19.5 12 19.5c4.97 0 9-3.58 9-8s-4.03-8-9-8z"/>
                </svg>
                카카오로 로그인
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-3 border-white/10 bg-white/5 text-white hover:bg-white/10"
                disabled
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                구글로 로그인
              </Button>
            </div>

            {/* 구분선 */}
            <div className="my-6 flex items-center gap-4">
              <Separator className="flex-1 bg-white/10" />
              <span className="text-xs text-gray-500">또는 이메일로</span>
              <Separator className="flex-1 bg-white/10" />
            </div>

            {/* 이메일 폼 — action={signIn} 으로 Server Action 연결 */}
            <form className="space-y-4" action={signIn}>
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-xs font-medium text-gray-300">
                  이메일
                </label>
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

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="text-xs font-medium text-gray-300">
                    비밀번호
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-xs text-emerald-400 hover:text-emerald-300"
                  >
                    비밀번호 찾기
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    required
                    placeholder="••••••••"
                    className="h-11 border-white/10 bg-white/5 pl-10 text-white placeholder:text-gray-600 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* 자동 로그인 */}
              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 rounded border-white/20 bg-white/10 accent-emerald-500"
                />
                <label htmlFor="remember" className="text-xs text-gray-400">
                  로그인 상태 유지
                </label>
              </div>

              <Button
                type="submit"
                className="w-full gap-2 bg-emerald-500 text-white hover:bg-emerald-600"
                size="lg"
              >
                로그인
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            {/* 회원가입 링크 */}
            <p className="mt-6 text-center text-sm text-gray-500">
              아직 계정이 없으신가요?{" "}
              <Link
                href="/register"
                className="font-medium text-emerald-400 hover:text-emerald-300"
              >
                회원가입
              </Link>
            </p>
          </div>

          {/* 하단 안내 */}
          <p className="mt-6 text-center text-xs text-gray-600">
            로그인 시{" "}
            <Link href="/terms" className="text-gray-500 underline hover:text-gray-400">이용약관</Link>
            {" "}및{" "}
            <Link href="/privacy" className="text-gray-500 underline hover:text-gray-400">개인정보처리방침</Link>
            에 동의하는 것으로 간주됩니다.
          </p>
        </div>
      </main>
    </div>
  );
}
