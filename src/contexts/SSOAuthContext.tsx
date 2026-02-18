'use client'

/**
 * SSO Auth Context - Connects to central Auth2.0 system
 * This replaces local auth with cross-platform SSO
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Auth2.0 service URLs
const AUTH_SERVICE_URL = process.env.NEXT_PUBLIC_AUTH_URL || 'https://auth.ketivee.com'
const ACCOUNT_SERVICE_URL = process.env.NEXT_PUBLIC_ACCOUNT_URL || 'https://account.ketivee.com'
const APP_SOURCE = 'docs'

interface User {
    id: string
    email: string
    username: string
    full_name?: string
    avatar?: string
    role?: string
    emailVerified?: boolean
    twoFactorEnabled?: boolean
}

interface SSOAuthContextType {
    user: User | null
    token: string | null
    isLoading: boolean
    isAuthenticated: boolean
    login: () => void
    logout: () => void
    goToAccount: () => void
}

const SSOAuthContext = createContext<SSOAuthContextType | undefined>(undefined)

export const useSSOAuth = () => {
    const context = useContext(SSOAuthContext)
    if (context === undefined) {
        throw new Error('useSSOAuth must be used within an SSOAuthProvider')
    }
    return context
}

interface SSOAuthProviderProps {
    children: ReactNode
}

export const SSOAuthProvider: React.FC<SSOAuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    // Check for SSO token on mount and URL params
    useEffect(() => {
        const initAuth = async () => {
            try {
                // Check URL for token (SSO callback)
                const urlParams = new URLSearchParams(window.location.search)
                const urlToken = urlParams.get('token')

                if (urlToken) {
                    // Token received from SSO redirect
                    localStorage.setItem('authToken', urlToken)
                    // Clean URL
                    window.history.replaceState({}, '', window.location.pathname)
                }

                // Load token from localStorage
                const storedToken = localStorage.getItem('authToken')

                if (storedToken) {
                    setToken(storedToken)
                    // Validate token with Auth2.0
                    const userData = await validateToken(storedToken)
                    if (userData) {
                        setUser(userData)
                    } else {
                        // Token invalid, clear it
                        localStorage.removeItem('authToken')
                        setToken(null)
                    }
                }
            } catch (error) {
                console.error('Auth init error:', error)
            } finally {
                setIsLoading(false)
            }
        }

        initAuth()

        // Listen for storage changes (sync login/logout across tabs)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'authToken') {
                const newToken = e.newValue
                if (newToken) {
                    setToken(newToken)
                    validateToken(newToken).then(userData => {
                        if (userData) setUser(userData)
                    })
                } else {
                    setUser(null)
                    setToken(null)
                }
            }
        }

        // Re-validate on focus (sync profile updates from other tabs/sites)
        const handleFocus = () => {
            const currentToken = localStorage.getItem('authToken')
            if (currentToken) {
                validateToken(currentToken).then(userData => {
                    if (userData) {
                        // Check if user data actually changed to avoid re-renders
                        setUser(prev => JSON.stringify(prev) !== JSON.stringify(userData) ? userData : prev)
                    }
                })
            }
        }

        window.addEventListener('storage', handleStorageChange)
        window.addEventListener('focus', handleFocus)
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') handleFocus()
        })

        return () => {
            window.removeEventListener('storage', handleStorageChange)
            window.removeEventListener('focus', handleFocus)
            document.removeEventListener('visibilitychange', handleFocus)
        }
    }, [])

    // Validate token with Auth2.0 /api/auth/me
    const validateToken = async (authToken: string): Promise<User | null> => {
        try {
            const response = await fetch(`${AUTH_SERVICE_URL}/api/auth/me`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                }
            })

            if (!response.ok) {
                return null
            }

            const data = await response.json()
            return data.user || data
        } catch (error) {
            console.error('Token validation error:', error)
            return null
        }
    }

    // Redirect to Auth2.0 login
    const login = () => {
        const returnUrl = encodeURIComponent(window.location.href)
        window.location.href = `${AUTH_SERVICE_URL}/login?source=${APP_SOURCE}&returnUrl=${returnUrl}`
    }

    // Logout and redirect to Auth2.0 logout
    const logout = () => {
        localStorage.removeItem('authToken')
        setUser(null)
        setToken(null)
        window.location.href = `${AUTH_SERVICE_URL}/api/auth/logout?returnUrl=${encodeURIComponent(window.location.origin)}`
    }

    // Go to account management
    const goToAccount = () => {
        window.location.href = ACCOUNT_SERVICE_URL
    }

    const value: SSOAuthContextType = {
        user,
        token,
        isLoading,
        isAuthenticated: !!user && !!token,
        login,
        logout,
        goToAccount
    }

    return (
        <SSOAuthContext.Provider value={value}>
            {children}
        </SSOAuthContext.Provider>
    )
}

/**
 * AuthGuard component for protecting routes
 */
interface AuthGuardProps {
    children: React.ReactNode
    fallback?: React.ReactNode
    requireAuth?: boolean
}

export function AuthGuard({ children, fallback, requireAuth = true }: AuthGuardProps) {
    const { isLoading, isAuthenticated, login } = useSSOAuth()

    useEffect(() => {
        if (!isLoading && requireAuth && !isAuthenticated) {
            login()
        }
    }, [isLoading, isAuthenticated, requireAuth, login])

    if (isLoading) {
        return (
            fallback || (
                <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
                        <p className="text-gray-300">Verifying authentication...</p>
                    </div>
                </div>
            )
        )
    }

    if (requireAuth && !isAuthenticated) {
        return null
    }

    return <>{children}</>
}

/**
 * Hook for optional auth display (e.g., show login button if not authenticated)
 */
export function useOptionalAuth() {
    const context = useContext(SSOAuthContext)

    // Return safe defaults if not in provider
    if (context === undefined) {
        return {
            user: null,
            token: null,
            isLoading: false,
            isAuthenticated: false,
            login: () => {
                window.location.href = `${AUTH_SERVICE_URL}/login?source=${APP_SOURCE}&returnUrl=${encodeURIComponent(window.location.href)}`
            },
            logout: () => { },
            goToAccount: () => { window.location.href = ACCOUNT_SERVICE_URL }
        }
    }

    return context
}
