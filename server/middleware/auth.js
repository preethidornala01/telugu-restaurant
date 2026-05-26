const jwt = require('jsonwebtoken')
require('dotenv').config()

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkeyforruchulurestaurantwebsite'

module.exports = function(req, res, next) {
  const authHeader = req.header('Authorization')
  if (!authHeader) {
    return res.status(401).json({ error: 'No token, authorization denied' })
  }

  // Token format: Bearer <token>
  const parts = authHeader.split(' ')
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ error: 'Token format must be Bearer <token>' })
  }

  const token = parts[1]

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    res.status(401).json({ error: 'Token is not valid' })
  }
}
