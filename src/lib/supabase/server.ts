import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

/**
 * Server Component, Server Action, Route Handler에서 사용하는 Supabase 클라이언트
 * - 요청마다 새 인스턴스를 생성해야 함 (공유 금지)
 * - cookies()는 async이므로 반드시 await 사용
 */
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Server Component에서 호출될 때 발생하는 에러 무시
            // 세션 갱신은 middleware에서 처리됨
          }
        },
      },
    }
  )
}
