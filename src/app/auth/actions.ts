'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

/**
 * 이메일 로그인
 * - form action으로 호출: <form action={signIn}>
 * - 성공: 홈(/)으로 리다이렉트
 * - 실패: /login?error=메시지 로 리다이렉트
 */
export async function signIn(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

/**
 * 이메일 회원가입
 * - form action으로 호출: <form action={signUp}>
 * - 성공: 바로 signInWithPassword로 자동 로그인 시도 (이메일 미확인 상태 우회)
 * - 실패: /register?error=메시지 로 리다이렉트
 */
export async function signUp(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const nickname = formData.get('nickname') as string

  const { error: signUpError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { nickname },
    },
  })

  if (signUpError) {
    redirect(`/register?error=${encodeURIComponent(signUpError.message)}`)
  }

  // 회원가입 직후 자동 로그인 시도
  // Supabase 이메일 확인이 활성화된 경우 "Email not confirmed" 에러가 발생할 수 있으므로
  // DB에서 직접 인증 처리 후 로그인하거나, 대시보드에서 이메일 확인을 비활성화해야 함
  const { error: signInError } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (signInError) {
    // 로그인 실패 시 로그인 페이지로 이동 (가입은 성공했음을 안내)
    redirect(`/login?message=${encodeURIComponent('회원가입이 완료되었습니다. 로그인해주세요.')}`)
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

/**
 * 로그아웃
 * - 성공: /login으로 리다이렉트
 */
export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
  redirect('/login')
}
