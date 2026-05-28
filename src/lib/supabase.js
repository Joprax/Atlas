import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://dtklrierfsxutriqccex.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_cyzzssDokVnyLvYnmIj2gQ_d7EyAR_r'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)