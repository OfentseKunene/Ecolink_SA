import { supabase } from '@/supabaseClient';

const sendEmail = async (to: string, html: string) => {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: 'orders@yourdomain.com',
      to,
      subject: 'Your Order Summary',
      html,
    }),
  })

  const result = await response.json()
  return result
}

const sendOrderSummary = async (userId: string, userEmail: string) => {
  const orders = await getOrderDetails(userId)
  const html = generateEmailHTML(orders)
  const result = await sendEmail(userEmail, html)
  console.log('Email sent:', result)
}


const getOrderDetails = async (userId: string) => {
  const { data, error } = await supabase
    .from('Orders')
    .select('*')
    .eq('user_id', userId)

  if (error) throw error
  return data
}

const generateEmailHTML = (orders: any[]) => {
  const orderList = orders.map(order => `
    <tr>
      <td>${order.id}</td>
      <td>${order.item_name}</td>
      <td>${order.quantity}</td>
      <td>${order.total_price}</td>
    </tr>
  `).join('')

  return `
    <html>
      <body style="font-family: Arial, sans-serif;">
        <h2 style="background-color: #f5faf5ff; padding: 10px; color: #228B22">Ec🍀Link SA</h2>
        <table border="1" cellpadding="10" cellspacing="0">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Item</th>
              <th>Quantity</th>
              <th>Total Price</th>
            </tr>
          </thead>
          <tbody>
            ${orderList}
          </tbody>
        </table>
      </body>
    </html>
  `
}
export default sendOrderSummary;