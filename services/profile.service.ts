import { supabase } from './supabase'
import { Profile } from '../types/profile'

export async function createProfile(profile: Profile) {
  const { error } = await supabase.from('profiles').insert(profile)
  if (error) throw error
}

export async function getProfile(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data as Profile
}
