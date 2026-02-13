import React, { createContext, useContext, useEffect, useState } from 'react'
import { Session, User } from '@supabase/supabase-js'
import { supabase } from '../services/supabase'
import * as AuthService from '../services/auth.services'
import { Profile } from '../types/profile'

interface AuthContextData {
  user: User | null
  profile: Profile | null
  loading: boolean
  signIn(email: string, password: string): Promise<void>
  signUp(email: string, password: string, name: string): Promise<void>
  signOut(): Promise<void>
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  async function loadProfile(userId: string) {
    const profile = await AuthService.getProfile(userId)
    setProfile(profile)
  }

  useEffect(() => {
  let mounted = true

  async function init() {
    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!mounted) return

    if (session?.user) {
      setUser(session.user)
      loadProfile(session.user.id)
    }

    // 🔴 ESSENCIAL NO WEB
    setLoading(false)
  }

  init()

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    if (session?.user) {
      setUser(session.user)
      loadProfile(session.user.id)
    } else {
      setUser(null)
      setProfile(null)
    }
  })

  return () => {
    mounted = false
    subscription.unsubscribe()
  }
}, [])

  async function signIn(email: string, password: string) {
    await AuthService.signIn(email, password)
  }

  async function signUp(email: string, password: string, name: string) {
    await AuthService.signUp(email, password, name)
  }

  async function signOut() {
    await AuthService.signOut()
  }

  console.log('AUTH CONTEXT → user:', user)
  console.log('AUTH CONTEXT → profile:', profile)
  console.log('AUTH CONTEXT → loading:', loading)

  return (
   <AuthContext.Provider
    value={{ user, profile, loading, signIn, signUp, signOut }}
   >
    {children}
   </AuthContext.Provider>
 )

}

export function useAuth() {
  return useContext(AuthContext)
}
