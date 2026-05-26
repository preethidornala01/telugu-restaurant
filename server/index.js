const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Heartbeat Endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Ruchulu Premium Telugu Cuisine API is running.' })
})

// Routes Mount
app.use('/api/auth', require('./routes/auth'))
app.use('/api/reservations', require('./routes/reservations'))
app.use('/api/menu', require('./routes/menu'))
app.use('/api/orders', require('./routes/orders'))

// Catch-all Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong on the server!' })
})

// Listen
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
