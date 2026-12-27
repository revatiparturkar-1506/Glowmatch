import { useState } from 'react'
import { products } from './products'

const box = 'rounded-full border bg-white px-4 py-2'
const yes = (value) => (value ? 'Yes' : 'No')
const rows = [
  ['Price', (p) => `₹${p.price}`],
  ['Category', (p) => p.category],
  ['Brand', (p) => p.brand],
  ['Suits', (p) => p.feel.join(', ')],
  ['Fragrance-free', (p) => yes(p.fragranceFree)],
  ['Alcohol-free', (p) => yes(p.alcoholFree)],
]

export default function Catalogue() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('low')
  const [compare, setCompare] = useState([])
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('wishlist') || '[]'))

  function toggle(name) {
    const next = saved.includes(name) ? saved.filter((n) => n !== name) : [...saved, name]
    setSaved(next)
    localStorage.setItem('wishlist', JSON.stringify(next))
  }

  function toggleCompare(name) {
    if (compare.includes(name)) setCompare(compare.filter((n) => n !== name))
    else if (compare.length < 3) setCompare([...compare, name])
  }

  const shown = products
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => category === 'All' || p.category === category)
    .filter((p) => sort !== 'saved' || saved.includes(p.name))
    .sort((a, b) => (sort === 'high' ? b.price - a.price : a.price - b.price))
  const chosen = products.filter((p) => compare.includes(p.name))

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
            <label className="mt-2 block text-sm">
              <input type="checkbox" checked={compare.includes(p.name)} onChange={() => toggleCompare(p.name)} /> Compare
            </label>
          </article>
        ))}
      </div>
      {shown.length === 0 && <p>No products found.</p>}
      {chosen.length > 1 && (
        <div className="mt-10 overflow-x-auto">
          <h3 className="mb-4 font-serif text-2xl">Comparison</h3>
          <table className="w-full bg-white text-left">
            <tbody>
              <tr>
                <th className="p-3"></th>
                {chosen.map((p) => <th key={p.name} className="p-3">{p.name}</th>)}
              </tr>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-t">
                  <th className="p-3">{label}</th>
                  {chosen.map((p) => <td key={p.name} className="p-3">{value(p)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}