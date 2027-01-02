import { useState } from 'react'

const creators = [
  { name: 'Sample Creator A', niche: 'Skincare', platform: 'Instagram', city: 'Metro', followers: 25000, likes: 1800, fee: 8000 },
  { name: 'Sample Creator B', niche: 'Makeup', platform: 'Instagram', city: 'Tier 2', followers: 60000, likes: 2400, fee: 15000 },
  { name: 'Sample Creator C', niche: 'Skincare', platform: 'YouTube', city: 'Tier 2', followers: 40000, likes: 2600, fee: 20000 },
  { name: 'Sample Creator D', niche: 'Haircare', platform: 'Instagram', city: 'Metro', followers: 90000, likes: 2700, fee: 25000 },
  { name: 'Sample Creator E', niche: 'Skincare', platform: 'Instagram', city: 'Tier 2', followers: 12000, likes: 1100, fee: 4000 },
  { name: 'Sample Creator F', niche: 'Makeup', platform: 'YouTube', city: 'Metro', followers: 150000, likes: 6000, fee: 45000 },
]

const box = 'rounded-full border bg-white px-4 py-2'
const rate = (c) => (c.likes / c.followers) * 100

export default function Creators() {
  const [brief, setBrief] = useState({ niche: 'Skincare', platform: 'Instagram', city: 'Tier 2', budget: 20000 })
  const [list, setList] = useState([])
  const set = (key) => (e) => setBrief({ ...brief, [key]: e.target.value })

  const matches = creators
    .filter((c) => c.platform === brief.platform && c.fee <= Number(brief.budget))
    .map((c) => {
      const why = ['fits budget']
      let score = 0
      if (c.niche === brief.niche) { score += 3; why.push('same category') }
      if (c.city === brief.city) { score += 2; why.push('right audience') }
      if (rate(c) >= 5) { score += 1; why.push('strong engagement') }
      return { ...c, score, why }
    })
    .sort((a, b) => b.score - a.score || a.fee - b.fee)

  const toggle = (name) => setList(list.includes(name) ? list.filter((n) => n !== name) : [...list, name])
  const chosen = creators.filter((c) => list.includes(c.name))

  return (
    <section id="creators" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-2 font-serif text-3xl">Creator Match</h2>
      <p className="mb-6 text-sm">For brands. All creators are sample data.</p>
      <div className="mb-6 flex flex-wrap gap-3">
        <select className={box} value={brief.niche} onChange={set('niche')}>
          <option>Skincare</option><option>Makeup</option><option>Haircare</option>
        </select>
        <select className={box} value={brief.platform} onChange={set('platform')}>
          <option>Instagram</option><option>YouTube</option>
        </select>
        <select className={box} value={brief.city} onChange={set('city')}>
          <option>Metro</option><option>Tier 2</option>
        </select>
        <label>Budget per creator ₹ <input type="number" className={box} value={brief.budget} onChange={set('budget')} /></label>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {matches.map((c) => (
          <article key={c.name} className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-semibold">{c.name}</h3>
            <p className="text-sm">{c.followers.toLocaleString('en-IN')} followers · {rate(c).toFixed(1)}% likes · ₹{c.fee}</p>
            <p className="my-2 text-sm text-[#9f5f68]">Why: {c.why.join(', ')}</p>
            <button className="underline" onClick={() => toggle(c.name)}>{list.includes(c.name) ? 'Remove' : 'Shortlist'}</button>
          </article>
        ))}
      </div>
      {matches.length === 0 && <p>No creator fits this budget.</p>}
      {chosen.length > 0 && (
        <p className="mt-6">
          <b>Shortlist:</b> {chosen.map((c) => c.name).join(', ')} · Total ₹{chosen.reduce((sum, c) => sum + c.fee, 0)}
        </p>
      )}
    </section>
  )
}