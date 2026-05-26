const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const supabase = require('../db')
const auth = require('../middleware/auth')

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkeyforruchulurestaurantwebsite'

// In-Memory Fallback Database
const mockUsers = []

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { email, password, fullName } = req.body

  if (!email || !password || !fullName) {
    return res.status(400).json({ error: 'Please enter all fields' })
  }

  try {
    const isMock = process.env.SUPABASE_URL === 'https://your-project.supabase.co'

    if (!isMock) {
      // 1. Check if user exists in Supabase
      const { data: existingUser } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .maybeSingle()

      if (existingUser) {
        return res.status(400).json({ error: 'User already exists' })
      }

      // 2. Hash password
      const salt = await bcrypt.genSalt(10)
      const passwordHash = await bcrypt.hash(password, salt)

      // 3. Save to Supabase
      const { data: newUser, error } = await supabase
        .from('users')
        .insert([{ email, password_hash: passwordHash, full_name: fullName }])
        .select()
        .single()

      if (error) throw error

      // 4. Generate JWT
      const payload = { id: newUser.id, email: newUser.email, fullName: newUser.full_name }
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })

      return res.status(201).json({ token, user: { id: newUser.id, email: newUser.email, fullName: newUser.full_name } })
    }
  } catch (err) {
    console.error('Supabase Register Error (switching to local memory fallback):', err.message)
  }

  // Local memory fallback
  const userExists = mockUsers.find(u => u.email === email)
  if (userExists) {
    return res.status(400).json({ error: 'User already exists (mock database)' })
  }

  const salt = await bcrypt.genSalt(10)
  const passwordHash = await bcrypt.hash(password, salt)
  const newUser = {
    id: `mock-user-${Date.now()}`,
    email,
    password_hash: passwordHash,
    full_name: fullName
  }
  mockUsers.push(newUser)

  const payload = { id: newUser.id, email: newUser.email, fullName: newUser.full_name }
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })

  res.status(201).json({ token, user: { id: newUser.id, email: newUser.email, fullName: newUser.full_name } })
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Please enter all fields' })
  }

  try {
    const isMock = process.env.SUPABASE_URL === 'https://your-project.supabase.co'

    if (!isMock) {
      // 1. Find user in Supabase
      const { data: user } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .maybeSingle()

      if (!user) {
        return res.status(400).json({ error: 'Invalid credentials' })
      }

      // 2. Validate password
      const isMatch = await bcrypt.compare(password, user.password_hash)
      if (!isMatch) {
        return res.status(400).json({ error: 'Invalid credentials' })
      }

      // 3. Generate JWT
      const payload = { id: user.id, email: user.email, fullName: user.full_name }
      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })

      return res.json({ token, user: { id: user.id, email: user.email, fullName: user.full_name } })
    }
  } catch (err) {
    console.error('Supabase Login Error (switching to local memory fallback):', err.message)
  }

  // Local memory fallback
  const user = mockUsers.find(u => u.email === email)
  if (!user) {
    return res.status(400).json({ error: 'Invalid credentials (mock database)' })
  }

  const isMatch = await bcrypt.compare(password, user.password_hash)
  if (!isMatch) {
    return res.status(400).json({ error: 'Invalid credentials (mock database)' })
  }

  const payload = { id: user.id, email: user.email, fullName: user.full_name }
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })

  res.json({ token, user: { id: user.id, email: user.email, fullName: user.full_name } })
})

// GET /api/auth/me
router.get('/me', auth, async (req, res) => {
  try {
    const isMock = process.env.SUPABASE_URL === 'https://your-project.supabase.co' || req.user.id.startsWith('mock-')

    if (!isMock) {
      const { data: user, error } = await supabase
        .from('users')
        .select('id, email, full_name')
        .eq('id', req.user.id)
        .maybeSingle()

      if (user) {
        return res.json({ id: user.id, email: user.email, fullName: user.full_name })
      }
    }
  } catch (err) {
    console.error('Supabase Fetch User Error:', err.message)
  }

  // Return user info from the token payload directly as fallback
  res.json({ id: req.user.id, email: req.user.email, fullName: req.user.fullName })
})

module.exports = router
