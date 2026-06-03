import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Supabase SSR Proxy (Next.js 16 — middleware.ts 대체)
 *
 * 역할:
 * 1. 모든 요청 초입에서 세션 쿠키를 읽고 Access Token 만료 시 자동 갱신
 * 2. 갱신된 토큰을 setAll을 통해 응답 쿠키에 기록 (없으면 무한 로그아웃 버그 발생)
 * 3. 이미 로그인된 사용자의 /login, /register 접근 시 홈으로 리다이렉트
 */
export async function proxy(request: NextRequest) {
  // supabaseResponse를 먼저 선언 — setAll 내부에서 재할당됨
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          // 1) 요청 쿠키에 반영
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          // 2) 응답 쿠키에 반영 (갱신된 토큰 브라우저에 전달)
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // 세션 검증 및 토큰 갱신 (네트워크 요청 발생 — 만료 시 자동 갱신)
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  // 이미 로그인된 사용자가 /login 또는 /register 접근 시 홈으로 리다이렉트
  if (user && (pathname === '/login' || pathname === '/register')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // 갱신된 쿠키가 담긴 응답 반환 (반드시 supabaseResponse를 반환해야 함)
  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * 아래 경로를 제외한 모든 요청에 프록시 적용:
     * - _next/static  (정적 파일)
     * - _next/image   (이미지 최적화)
     * - favicon.ico
     * - 이미지 확장자 파일
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
