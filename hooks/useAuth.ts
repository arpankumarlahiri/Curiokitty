'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { signIn, signOut, useSession } from 'next-auth/react'

interface UseAuthReturn {
  session: any
  isLoading: boolean
  isAuthenticated: boolean
  userId?: string
  signIn: (provider?: string) => Promise<void>
  signOut: () => Promise<void>
}

export function useAuth(): UseAuthReturn {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(status === 'loading')
  }, [status])

  const handleSignIn = useCallback(async (provider = 'google') => {
    try {
      await signIn(provider, { redirect: false })
      router.push('/admin')
    } catch (error) {
      console.error('Sign in error:', error)
    }
  }, [router])

  const handleSignOut = useCallback(async () => {
    try {
      await signOut({ redirect: false })
      router.push('/')
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }, [router])

  return {
    session,
    isLoading,
    isAuthenticated: status === 'authenticated',
    userId: session?.user?.id,
    signIn: handleSignIn,
    signOut: handleSignOut,
  }
}
