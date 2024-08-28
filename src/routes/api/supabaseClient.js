import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import { SUPABASE_KEY, SUPABASE_URL } from '$env/static/private'

dotenv.config()
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)