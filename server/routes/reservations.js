const express = require('express')
const router = express.Router()
const supabase = require('../db')
const auth = require('../middleware/auth')
const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkeyforruchulurestaurantwebsite'

// Local Memory Fallback
const mockReservations = []

// Helper to check token optionally
const getOptionalUserId = (req) => {
  const authHeader = req.header('Authorization')
  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      const token = authHeader.split(' ')[1]
      const decoded = jwt.verify(token, JWT_SECRET)
      return decoded.id
    } catch (e) {
      // Ignore invalid token, treat as guest
    }
  }
  return null
}

// POST /api/reservations (Submit a Booking)
router.post('/', async (req, res) => {
  const { name, email, phone, date, time, guests } = req.body
  
  if (!name || !email || !phone || !date || !time || !guests) {
    return res.status(400).json({ error: 'Please enter all reservation fields' })
  }

  const userId = getOptionalUserId(req)

  try {
    const isMock = !supabase || process.env.SUPABASE_URL === 'https://your-project.supabase.co' || (userId && userId.startsWith('mock-'))

    if (!isMock) {
      const { data: newReservation, error } = await supabase
        .from('reservations')
        .insert([{
          customer_name: name,
          email,
          phone,
          reservation_date: date,
          reservation_time: time,
          guests: parseInt(guests, 10),
          status: 'Pending'
        }])
        .select()
        .single()

      if (error) throw error

      return res.status(201).json(newReservation)
    }
  } catch (err) {
    console.error('Supabase Reservation Submit Error (switching to local memory fallback):', err.message)
  }

  // Local Memory Fallback
  const newReservation = {
    id: `mock-res-${Date.now()}`,
    user_id: userId,
    name,
    email,
    phone,
    date,
    time,
    guests,
    status: 'Pending',
    created_at: new Date().toISOString()
  }
  mockReservations.push(newReservation)

  res.status(201).json(newReservation)
})

// GET /api/reservations (Get user's reservations - auth required)
router.get('/', auth, async (req, res) => {
  try {
    const isMock = !supabase || process.env.SUPABASE_URL === 'https://your-project.supabase.co' || req.user.id.startsWith('mock-')

    if (!isMock) {
      const { data: userReservations, error } = await supabase
        .from('reservations')
        .select('*')
        .eq('email', req.user.email)
        .order('created_at', { ascending: false })

      if (error) throw error

      return res.json(userReservations)
    }
  } catch (err) {
    console.error('Supabase Get Reservations Error:', err.message)
  }

  // Local Memory Fallback
  const userReservations = mockReservations
    .filter(r => r.email === req.user.email)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))

  res.json(userReservations)
})

module.exports = router
