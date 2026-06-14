import { createClient } from '@supabase/supabase-js'

// --- Supabase configuration (placeholder) ---------------------------------
// Replace these with your project's actual values, ideally pulled from
// environment variables (e.g. import.meta.env.VITE_SUPABASE_URL).
//
// In Vite, environment variables must be prefixed with VITE_ and placed in
// a .env file at the project root:
//
//   VITE_SUPABASE_URL=https://your-project.supabase.co
//   VITE_SUPABASE_ANON_KEY=your-public-anon-key
// ---------------------------------------------------------------------------

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'public-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Example usage (not called anywhere yet):
//
// async function getLeads() {
//   const { data, error } = await supabase.from('leads').select('*')
//   if (error) console.error(error)
//   return data
// }
