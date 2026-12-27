import { useState } from 'react'
import { products } from './products'

const questions = [
  { key: 'goal', text: 'What do you want most?', options: ['Clean skin', 'Soft skin', 'Sun protection', 'Not sure'] },
  { key: 'feel', text: 'How does your skin usually feel?', options: ['Oily', 'Dry', 'Both', 'Not sure'] },
  { key: 'budget', text: 'Budget per product?', options: ['Under ₹300', 'Under ₹500', 'Any budget'] },
  { key: 'category', text: 'What are you looking for?', options: ['Cleanser', 'Moisturizer', 'Sunscreen', 'Not sure'] },
  { key: 'ingredient', text: 'Any ingredient preference?', options: ['Fragrance-free', 'Alcohol-free', 'No preference'] },
]

const limits = { 'Under ₹300': 300, 'Under ₹500': 500, 'Any budget': Infinity }
const goals = { 'Clean skin': 'Cleanser', 'Soft skin': 'Moisturizer', 'Sun protection': 'Sunscreen' }
const button = 'rounded-full border bg-white px-5 py-3 hover:bg-[#f6dfdf]'

function recommend(a) {
  return products
    .filter((p) => p.price < limits[a.budget])
    .filter((p) => a.category === 'Not sure' || p.category === a.category)
    .filter((p) => a.ingredient !== 'Fragrance-free' || p.fragranceFree)
    .filter((p) => a.ingredient !== 'Alcohol-free' || p.alcoholFree)
    .map((p) => {
      const reasons = ['fits your budget']
      let score = 0
      if (goals[a.goal] === p.category) {
        score += 2
        reasons.push('matches your goal')
      }
      if (p.feel.includes(a.feel)) {
        score += 1
        reasons.push('matches your skin feel')
      }
      return { ...p, score, reasons }
    })
    .sort((x, y) => y.score - x.score || x.price - y.price)
    .slice(0, 3)
}

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const question = questions[step]
  const matches = question ? [] : recommend(answers)
  if (!question) localStorage.setItem('quiz', JSON.stringify({answers, matches: matches.map((p) => p.name) }))

  function choose(option) {
    setAnswers({ ...answers, [question.key]: option })
    setStep(step + 1)
  }

  return (
    <section id="quiz" className="mx-auto max-w-2xl px-6 py-16 text-center">
      <h2 className="mb-6 font-serif text-3xl">Beauty quiz</h2>
      {question ? (
        <>
          <p className="text-sm">Question {step + 1} of {questions.length}</p>
          <p className="my-4 text-xl">{question.text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {question.options.map((option) => (
              <button key={option} className={button} onClick={() => choose(option)}>{option}</button>
            ))}
          </div>
          {step > 0 && <button className="mt-6 underline" onClick={() => setStep(step - 1)}>Back</button>}
        </>
      ) : (
        <>
          <p className="mb-4 text-xl">Your matches (sample data)</p>
          {matches.map((p) => (
            <article key={p.name} className="mb-4 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold">{p.name} · ₹{p.price}</h3>
              <p className="text-sm">Why: {p.reasons.join(', ')}</p>
            </article>
          ))}
          {matches.length === 0 && <p>No match. Try a higher budget or another preference.</p>}
          <button className={`${button} mt-4`} onClick={() => setStep(0)}>Start again</button>
        </>
      )}
    </section>
  )
}