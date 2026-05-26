// Define global.WebSocket for Supabase Realtime support on Node.js < 22
try {
  global.WebSocket = require('ws')
} catch (e) {
  console.warn('ws package is not installed; realtime capabilities might be limited.')
}

const { createClient } = require('@supabase/supabase-js')
require('dotenv').config()

const supabaseUrl = process.env.SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'your-supabase-anon-key'

let supabase = null

const isMock = supabaseUrl === 'https://your-project.supabase.co' || supabaseKey === 'your-supabase-anon-key' || !supabaseUrl.startsWith('http')

if (isMock) {
  console.warn('⚠️ Warning: Using mock/local database mode because Supabase credentials are empty, default, or invalid in server/.env')
} else {
  try {
    supabase = createClient(supabaseUrl, supabaseKey)
  } catch (err) {
    console.error('❌ Failed to initialize Supabase client:', err.message)
  }
}

module.exports = supabase
