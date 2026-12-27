import { useState } from 'react'
import { products } from './products'

export default function Budget() {
  const [budget, setBudget] = useState('')
  const matches = products
    .filter((p) => p.price <= Number(budget))
    .sort((a, b) => a.price - b.price)

  return (
    <section id="budget" className="mx-auto max-w-5xl px-6 py-16 text-center">
      <h2 className="mb-6 font-serif text-3xl">Budget finder</h2>
      <input type="number" min="0" className="rounded-full border bg-white px-4 py-2" placeholder="Your budget in ₹" value={budget} onChange={(e) => setBudget(e.target.value)} />
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {matches.map((p) => (
          <article key={p.name} className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm">{p.category}</p>
            <b>₹{p.price}</b>
          </article>
        ))}
      </div>
      {budget && matches.length === 0 && <p>No products in this budget.</p>}
    </section>
  )
}