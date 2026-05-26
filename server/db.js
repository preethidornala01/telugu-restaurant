const { createClient } = require('@supabase/supabase-js')
require('dotenv').config()

const supabaseUrl = process.env.SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'your-supabase-anon-key'

if (supabaseUrl === 'https://your-project.supabase.co' || supabaseKey === 'your-supabase-anon-key') {
  console.warn('⚠️ Warning: Supabase credentials are using fallback/placeholder values. Database operations may fail. Please configure them in server/.env')
}

const supabase = createClient(supabaseUrl, supabaseKey)

module.exports = supabase
