import { supabase } from './supabase'

function generateEmail(username) {
  const clean = username.toLowerCase().replace(/[^a-z0-9]/g, '')
  return `${clean}_atlas@proton.me`
}

export async function registerUser(username, password) {
  const email = generateEmail(username)

  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error

  await supabase.from('profiles').insert({
    id: data.user.id,
    username
  })

  return data.user
}

export async function loginUser(username, password) {
  const email = generateEmail(username)

  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error

  return data.user
}

export async function logoutUser() {
  await supabase.auth.signOut()
}

export async function getCurrentUser() {
  const { data } = await supabase.auth.getUser()
  return data?.user ?? null
}

export async function getUserProfile(userId) {
  const { data } = await supabase
    .from('profiles')
    .select('username')
    .eq('id', userId)
    .single()
  return data
}