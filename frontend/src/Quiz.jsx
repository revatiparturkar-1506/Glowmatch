import { useState } from 'react'

const questions = [
  { key: 'goal', text: 'What do you want most?', options: ['Clean skin', 'Soft skin', 'Sun protection', 'Not sure'] },
  { key: 'feel', text: 'How does your skin usually feel?', options: ['Oily', 'Dry', 'Both', 'Not sure'] },
  { key: 'budget', text: 'Budget per product?', options: ['Under ₹300', 'Under ₹500', 'Any budget'] },
  { key: 'category', text: 'What are you looking for?', options: ['Cleanser', 'Moisturizer', 'Sunscreen', 'Not sure'] },
  { key: 'ingredient', text: 'Any ingredient preference?', options: ['Fragrance-free', 'Alcohol-free', 'No preference'] },
]

const button = 'rounded-full border bg-white px-5 py-3 hover:bg-[#f6dfdf]'

export default function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const question = questions[step]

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
          <p className="mb-4 text-xl">Your answers</p>
          {questions.map((q) => (
            <p key={q.key}>{q.text} <b>{answers[q.key]}</b></p>
          ))}
          <button className={`${button} mt-6`} onClick={() => setStep(0)}>Start again</button>
        </>
      )}
    </section>
  )
}