import Catalogue from './Catalogue'
import Quiz from './Quiz'
import Ingredients from './Ingredients'
import Budget from './Budget'
import Dashboard from './Dashboard'
import FindmyRoutine from "./FindmyRoutine";

const steps = ['Answer a short quiz', 'Get matching products', 'Pick what fits your budget']

const button = 'inline-block rounded-full bg-[#9f5f68] px-6 py-3 text-white hover:bg-[#874d56]'
const card = 'rounded-2xl bg-white p-6 shadow-sm'

export default function App() {
  return (
    <div className="min-h-screen bg-[#fbf7f0] text-[#3b2b26]">
      <nav className="flex flex-wrap justify-between gap-4 p-6">
        <b className="text-xl">GlowMatch</b>
        <div className="flex flex-wrap gap-4">
          <a href="#products">Products</a>
          <a href="#budget">Budget</a>
          <a href="#ingredients">Ingredients</a>
          <a href="#Dashboard">Dashboard</a>
          <a href="#how">How it works</a>
          <a href="#routine">Find My Routine</a>
        </div>
      </nav>

      <header className="bg-[#f6dfdf] px-6 py-20 text-center">
        <h1 className="font-serif text-4xl">Your beauty. Your budget. Your perfect match.</h1>
        <p className="my-6">Simple skincare help for beginners.</p>
        <a href="#quiz" className={button}>Take the quiz</a>
      </header>

      <Catalogue />
      <Quiz />
      <Budget />
      <Ingredients />
      <Dashboard />
      <Find My Routine />

      <section id="how" className="bg-[#f2eae1] px-6 py-16">
        <h2 className="mb-6 text-center font-serif text-3xl">How it works</h2>
        <ol className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step} className={card}>
              <b>{i + 1}.</b> {step}
            </li>
          ))}
        </ol>
      </section>

      <footer className="p-6 text-center text-sm">
        GlowMatch gives preference-based suggestions, not medical advice.
      </footer>
    </div>
  )
}