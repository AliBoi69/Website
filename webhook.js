import Stripe from 'stripe'
import { buffer } from 'micro'
export const config = { api: { bodyParser: false } }
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed')
  const sig = req.headers['stripe-signature']
  const buf = await buffer(req)
  let event
  try {
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    console.error('Webhook signature verification failed.', err.message)
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }
  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    // TODO: fulfill order (e.g., save to DB, send email). This is where you'd mark the order paid.
    console.log('Payment for session', session.id, 'succeeded.')
  }
  res.json({ received: true })
}
