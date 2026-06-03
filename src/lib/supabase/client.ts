import { createBrowserClient } from '@supabase/ssr'

/**
 * Client Component('use client')에서 사용하는 Supabase 클라이언트
 * - 브라우저 환경 전용
 * - 쿠키 핸들러 불필요 (브라우저가 자동 처리)
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  )
}
