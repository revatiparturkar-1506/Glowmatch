import { useState } from 'react'

const read = (key, empty) => JSON.parse(localStorage.getItem(key) || empty)
const load = () => ({ saved: read('wishlist', '[]'), quiz: read('quiz', 'null') })

export default function Dashboard() {
  const [data, setData] = useState(load)

  return (
    <section id="dashboard" className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h2 className="mb-6 font-serif text-3xl">My dashboard</h2>
      <button className="mb-6 rounded-full border bg-white px-5 py-2" onClick={() => setData(load())}>Refresh</button>
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <b>Saved products</b>
          <p>{data.saved.join(', ') || 'Nothing saved yet.'}</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <b>Quiz preferences</b>
          <p>{data.quiz ? Object.values(data.quiz.answers).join(', ') : 'Take the quiz first.'}</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <b>Recommended for you</b>
          <p>{data.quiz?.matches.join(', ') || 'No recommendations yet.'}</p>
        </div>
      </div>
    </section>
  )
}