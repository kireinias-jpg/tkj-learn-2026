import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mfvpzzmyaaccxkqgztmf.supabase.co'
const supabaseKey = 'sb_publishable_UgKjgFbDJS_opmQGIQcZaQ_CxJOI2P8'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)