'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { showToast } from '@/helpers/toast'

export interface UserSession {
    id: string
    username: string
    name: string
    email: string
    cc: string
    role: 'client' | 'agent'
    isActive: boolean
    loginTime: string
}

interface AuthContextType {
    user: UserSession | null
    isLoading: boolean
    isAuthenticated: boolean
    isClient: boolean
    isAgent: boolean
    login: (sessionData: UserSession) => void
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = 'helpDeskSession'

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserSession | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()

    // Cargar usuario desde localStorage al montar
    useEffect(() => {
        const loadUser = () => {
            try {
                const sessionData = localStorage.getItem(STORAGE_KEY)
                if (sessionData) {
                    const parsedUser = JSON.parse(sessionData)
                    setUser(parsedUser)
                }
            } catch (error) {
                console.error('Error loading user session:', error)
                localStorage.removeItem(STORAGE_KEY)
            } finally {
                setIsLoading(false)
            }
        }

        loadUser()

        // Escuchar cambios en localStorage (sincronización entre tabs)
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY) {
                if (e.newValue) {
                    try {
                        const parsedUser = JSON.parse(e.newValue)
                        setUser(parsedUser)
                    } catch (error) {
                        console.error('Error parsing user from storage event:', error)
                    }
                } else {
                    setUser(null)
                }
            }
        }

        window.addEventListener('storage', handleStorageChange)

        return () => {
            window.removeEventListener('storage', handleStorageChange)
        }
    }, [])

    const isAuthenticated = user !== null
    const isClient = user?.role === 'client'
    const isAgent = user?.role === 'agent'

    /**
     * Login - Guardar sesión en localStorage
     */
    const login = (sessionData: UserSession) => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(sessionData))
            setUser(sessionData)

            // Redirigir según el rol
            if (sessionData.role === 'client') {
                router.push('/client-panel')
            } else if (sessionData.role === 'agent') {
                router.push('/agent-panel')
            }

            showToast.success(`Welcome, ${sessionData.name}!`, { autoClose: 2000 })
        } catch (error) {
            console.error('Error saving user session:', error)
            showToast.error('Error saving session')
        }
    }

    /**
     * Logout - Limpiar sesión
     */
    const logout = () => {
        try {
            localStorage.removeItem(STORAGE_KEY)
            setUser(null)
            showToast.info('Signed out successfully', { autoClose: 2000 })
            router.push('/')
        } catch (error) {
            console.error('Error during logout:', error)
            showToast.error('Error signing out')
        }
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                isAuthenticated,
                isClient,
                isAgent,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

/**
 * Hook para acceder al contexto de autenticación
 * Debe usarse dentro de un AuthProvider
 */
export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

