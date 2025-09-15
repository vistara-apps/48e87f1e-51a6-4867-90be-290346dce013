import { useAccount } from 'wagmi'
import { useMutation, useQuery } from '@tanstack/react-query'

export interface AuthUser {
  userId: string
  frameAccount?: string
  planTier: 'free' | 'basic' | 'premium'
  createdAt: string
}

export function useAuth() {
  const { address, isConnected } = useAccount()

  const { data: user, isLoading } = useQuery({
    queryKey: ['auth', address],
    queryFn: async (): Promise<AuthUser | null> => {
      if (!address) return null

      const response = await fetch('/api/auth', {
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Failed to authenticate')
      }

      const data = await response.json()
      return data.user
    },
    enabled: !!address && isConnected,
  })

  const loginMutation = useMutation({
    mutationFn: async (signatureData: {
      address: string
      signature: string
      message: string
    }) => {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signatureData),
      })

      if (!response.ok) {
        throw new Error('Login failed')
      }

      const data = await response.json()
      localStorage.setItem('auth_token', data.token)
      return data
    },
  })

  const logout = () => {
    localStorage.removeItem('auth_token')
  }

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login: loginMutation.mutate,
    logout,
    isLoginLoading: loginMutation.isPending,
    loginError: loginMutation.error,
  }
}

export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('auth_token')
}

export function setAuthToken(token: string): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('auth_token', token)
}

export function clearAuthToken(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem('auth_token')
}

