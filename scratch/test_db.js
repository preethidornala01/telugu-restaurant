const supabase = require('c:/Users/PREETHI/OneDrive/Documents/website/server/db')

async function run() {
  if (!supabase) {
    console.error('Supabase client not initialized')
    process.exit(1)
  }

  // 1. Fetch Reservations
  console.log('--- RESERVATIONS ---')
  const { data: resData, error: resErr } = await supabase
    .from('reservations')
    .select('*')
  if (resErr) console.error(resErr)
  else console.log(resData)

  // 2. Fetch Orders
  console.log('\n--- ORDERS ---')
  const { data: ordData, error: ordErr } = await supabase
    .from('orders')
    .select('*')
  if (ordErr) console.error(ordErr)
  else console.log(ordData)

  // 3. Fetch Order Items
  console.log('\n--- ORDER ITEMS ---')
  const { data: itemsData, error: itemsErr } = await supabase
    .from('order_items')
    .select('*')
  if (itemsErr) console.error(itemsErr)
  else console.log(itemsData)

  process.exit(0)
}

run()
