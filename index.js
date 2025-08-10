import {useState} from 'react'
export default function Index() {
  // Seed product — change as needed
  const products = [
    { id: 'prod_001', name: 'Sample Product', description: 'A simple sample product', price: 1999 } // price in cents
  ]
  const [loading, setLoading] = useState(false)
  async function buy(product) {
    setLoading(true)
    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({product})
    })
    const data = await res.json()
    if (data.url) {
      window.location = data.url
    } else {
      alert('Error creating checkout session')
      setLoading(false)
    }
  }
  return (
    <div>
      <h1>Simple Store</h1>
      <p>Tap Buy to go to Stripe Checkout (test mode)</p>
      {products.map(p => (
        <div className="product" key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <p><strong>${(p.price/100).toFixed(2)}</strong></p>
          <button onClick={() => buy(p)} disabled={loading}>{loading ? 'Redirecting…' : 'Buy'}</button>
        </div>
      ))}
    </div>
  )
}
