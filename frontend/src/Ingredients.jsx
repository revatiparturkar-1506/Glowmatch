import { useState } from 'react'
import { products } from './products'

const info = {
  'Glycerin': 'Helps skin hold water.',
  'Niacinamide': 'Supports the skin barrier and an even look.',
  'Sodium Hyaluronate': 'Helps hydrate the skin.',
  'Ceramide NP': 'Supports the skin barrier.',
  'Coco-Glucoside': 'A mild cleansing agent.',
  'Aloe Vera': 'Commonly used to soothe and hydrate.',
  'Zinc Oxide': 'A mineral sunscreen filter.',
  'Alcohol Denat.': 'Helps a product dry quickly; may feel drying.',
  'Fragrance': 'Adds scent; may irritate some people.',
}

export default function Ingredients() {
  const [search, setSearch] = useState('')
  const shown = Object.keys(info).filter((n) => n.toLowerCase().includes(search.toLowerCase()))

  return (
    <section id="ingredients" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-6 font-serif text-3xl">Ingredient explorer</h2>
      <input className="mb-6 rounded-full border bg-white px-4 py-2" placeholder="Search ingredient" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="grid gap-4 md:grid-cols-3">
        {shown.map((name) => (
          <article key={name} className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-semibold">{name}</h3>
            <p className="my-2">{info[name]}</p>
            <p className="text-sm text-[#9f5f68]">
              Found in: {products.filter((p) => p.ingredients?.includes(name)).map((p) => p.name).join(', ')}
            </p>
          </article>
        ))}
      </div>
      {shown.length === 0 && <p>No ingredient found.</p>}
    </section>
  )
}