import { useState } from 'react'
import { products } from './products'

const box = 'rounded-full border bg-white px-4 py-2'

export default function Catalogue() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('low')
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('wishlist') || '[]'))

  function toggle(name) {
    const next = saved.includes(name) ? saved.filter((n) => n !== name) : [...saved, name]
    setSaved(next)
    localStorage.setItem('wishlist', JSON.stringify(next))
  }

  const shown = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => category === 'All' || p.category === category)
    .filter((p) => sort !== 'saved' || saved.includes(p.name))
    .sort((a, b) => (sort === 'high' ? b.price - a.price : a.price - b.price))

  return (
    <section id="products" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-6 font-serif text-3xl">Explore sample products</h2>
      <div className="mb-6 flex flex-wrap gap-3">
        <input className={box} placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className={box} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Cleanser</option>
          <option>Moisturizer</option>
          <option>Sunscreen</option>
        </select>
        <select className={box} value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="saved">My wishlist ({saved.length})</option>
        </select>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {shown.map((p) => (
          <article key={p.name} className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-xs text-[#9f5f68]">{p.brand} · {p.category}</p>
            <h3 className="my-2 text-lg font-semibold">{p.name}</h3>
            <b>₹{p.price}</b>
            <button className="mt-3 block text-[#9f5f68]" onClick={() => toggle(p.name)}>
              {saved.includes(p.name) ? '♥ Saved' : '♡ Save'}
            </button>
          </article>
        ))}
      </div>
      {shown.length === 0 && <p>No products found.</p>}
    </section>
  )
}