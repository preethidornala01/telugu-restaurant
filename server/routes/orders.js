const express = require('express')
const router = express.Router()
const supabase = require('../db')
const auth = require('../middleware/auth')

// Local Memory Fallback
const mockOrders = []

// POST /api/orders (Place Order)
router.post('/', auth, async (req, res) => {
  const { items, totalAmount } = req.body

  if (!items || !totalAmount) {
    return res.status(400).json({ error: 'Order items and total amount are required' })
  }

  try {
    const isMock = !supabase || process.env.SUPABASE_URL === 'https://your-project.supabase.co' || req.user.id.startsWith('mock-')

    if (!isMock) {
      // 1. Insert master order row
      const { data: newOrder, error: orderErr } = await supabase
        .from('orders')
        .insert([{
          user_id: req.user.id,
          total_amount: totalAmount,
          order_status: 'Pending'
        }])
        .select()
        .single()

      if (orderErr) throw orderErr

      // Helper to check if string is UUID
      const isUUID = (str) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str)

      // 2. Prepare items with UUID keys
      const orderItems = items
        .filter(item => isUUID(item.id))
        .map(item => ({
          order_id: newOrder.id,
          menu_item_id: item.id,
          quantity: item.qty || 1,
          price: item.price
        }))

      // 3. Insert detailed items into order_items if we have any valid ones
      if (orderItems.length > 0) {
        const { error: itemsErr } = await supabase
          .from('order_items')
          .insert(orderItems)
        
        if (itemsErr) {
          console.error('Failed to save order items to Supabase:', itemsErr.message)
        }
      }

      return res.status(201).json(newOrder)
    }
  } catch (err) {
    console.error('Supabase Order Place Error (switching to local memory fallback):', err.message)
  }

  // Local Memory Fallback
  const newOrder = {
    id: `mock-ord-${Date.now()}`,
    user_id: req.user.id,
    items,
    total_amount: totalAmount,
    status: 'Pending',
    created_at: new Date().toISOString()
  }
  mockOrders.push(newOrder)

  res.status(201).json(newOrder)
})

// GET /api/orders (Get User's Order History)
router.get('/', auth, async (req, res) => {
  try {
    const isMock = !supabase || process.env.SUPABASE_URL === 'https://your-project.supabase.co' || req.user.id.startsWith('mock-')

    if (!isMock) {
      const { data: userOrders, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', req.user.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      return res.json(userOrders)
    }
  } catch (err) {
    console.error('Supabase Get Orders Error:', err.message)
  }

  // Local Memory Fallback
  const userOrders = mockOrders
    .filter(o => o.user_id === req.user.id)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))

  res.json(userOrders)
})

module.exports = router
