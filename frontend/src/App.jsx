const products = [
  { name: 'Gentle Cleanser', price: 299, use: 'Washes off dirt and oil.' },
  { name: 'Daily Moisturizer', price: 399, use: 'Helps skin feel soft.' },
  { name: 'Light Sunscreen', price: 449, use: 'Helps protect from the sun.' },
]

const steps = ['Answer a short quiz', 'Get matching products', 'Pick what fits your budget']

const button = 'inline-block rounded-full bg-[#9f5f68] px-6 py-3 text-white hover:bg-[#874d56]'
const card = 'rounded-2xl bg-white p-6 shadow-sm'

export default function App() {
  return (
    <div className="min-h-screen bg-[#fbf7f0] text-[#3b2b26]">
      <nav className="flex flex-wrap justify-between gap-4 p-6">
        <b className="text-xl">GlowMatch</b>
        <div className="flex gap-4">
          <a href="#products">Products</a>
          <a href="#how">How it works</a>
        </div>
      </nav>

      <header className="bg-[#f6dfdf] px-6 py-20 text-center">
        <h1 className="font-serif text-4xl">Your beauty. Your budget. Your perfect match.</h1>
        <p className="my-6">Simple skincare help for beginners.</p>
        <a href="#how" className={button}>Take the quiz</a>
      </header>

      <section id="products" className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-6 font-serif text-3xl">Explore products</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((p) => (
            <article key={p.name} className={card}>
              <span className="text-xs text-[#9f5f68]">SAMPLE PRODUCT</span>
              <h3 className="mt-2 text-lg font-semibold">{p.name}</h3>
              <p className="my-2">{p.use}</p>
              <b>₹{p.price}</b>
            </article>
          ))}
        </div>
      </section>

      <section id="how" className="bg-[#f2eae1] px-6 py-16">
        <h2 className="mb-6 text-center font-serif text-3xl">How it works</h2>
        <ol className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step} className={card}>
              <b>{i + 1}.</b> {step}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-sm">The quiz is coming soon.</p>
      </section>

      <footer className="p-6 text-center text-sm">
        GlowMatch gives preference-based suggestions, not medical advice.
      </footer>
    </div>
  )
}