
import { useMemo, useState } from "react";
import "./FindmyRoutine.css";

const products = [
  {
    name: "Gentle Hydrating Cleanser",
    brand: "Simple",
    category: "Cleanser",
    price: 299,
    skinTypes: ["Dry", "Sensitive", "Normal", "Combination"],
    concerns: ["Dryness", "Barrier support"],
    time: "AM & PM",
    description: "A gentle cleanser for everyday use."
  },
  {
    name: "Salicylic Acid Face Wash",
    brand: "Minimalist",
    category: "Cleanser",
    price: 299,
    skinTypes: ["Oily", "Combination"],
    concerns: ["Acne", "Excess oil"],
    time: "PM",
    description: "A cleanser option for oily and breakout-prone skin."
  },
  {
    name: "Ceramide Moisturizer",
    brand: "Minimalist",
    category: "Moisturizer",
    price: 349,
    skinTypes: ["Dry", "Sensitive", "Normal", "Combination"],
    concerns: ["Dryness", "Barrier support"],
    time: "AM & PM",
    description: "Helps support the skin's moisture barrier."
  },
  {
    name: "Lightweight Moisturizer",
    brand: "Pond's",
    category: "Moisturizer",
    price: 199,
    skinTypes: ["Oily", "Combination", "Normal"],
    concerns: ["Excess oil", "Dullness"],
    time: "AM & PM",
    description: "A lightweight everyday moisturizing option."
  },
  {
    name: "SPF 50 Sunscreen",
    brand: "Minimalist",
    category: "Sunscreen",
    price: 399,
    skinTypes: ["Oily", "Dry", "Combination", "Normal", "Sensitive"],
    concerns: ["Dark spots", "Uneven tone", "Dullness"],
    time: "AM",
    description: "Daily sun protection. Reapply as directed."
  },
  {
    name: "Niacinamide Serum",
    brand: "Minimalist",
    category: "Serum",
    price: 599,
    skinTypes: ["Oily", "Combination", "Normal"],
    concerns: ["Dark spots", "Uneven tone", "Excess oil"],
    time: "PM",
    description: "An optional serum for uneven tone and excess oil."
  }
];

const skinTypes = [
  "Oily",
  "Dry",
  "Combination",
  "Normal",
  "Sensitive",
  "Not sure"
];

const concerns = [
  "Acne",
  "Dark spots",
  "Dryness",
  "Uneven tone",
  "Excess oil",
  "Dullness",
  "Barrier support"
];

const budgets = [
  { label: "Under ₹500", value: 500 },
  { label: "₹500 – ₹1,000", value: 1000 },
  { label: "₹1,000 – ₹1,500", value: 1500 },
  { label: "₹1,500 – ₹2,500", value: 2500 },
  { label: "₹2,500+", value: 10000 }
];

export default function FindMyRoutine() {
  const [skinType, setSkinType] = useState("");
  const [selectedConcerns, setSelectedConcerns] = useState([]);
  const [budget, setBudget] = useState(1000);
  const [showResults, setShowResults] = useState(false);

  function toggleConcern(concern) {
    setSelectedConcerns((current) =>
      current.includes(concern)
        ? current.filter((item) => item !== concern)
        : [...current, concern]
    );
  }

  const recommendations = useMemo(() => {
    const type = skinType === "Not sure" ? "" : skinType;

    return products.filter((product) => {
      const matchesSkin =
        !type || product.skinTypes.includes(type);

      const matchesBudget = product.price <= budget;

      return matchesSkin && matchesBudget;
    });
  }, [skinType, budget]);

  const routine = {
    morning: recommendations.filter((p) =>
      ["Cleanser", "Moisturizer", "Sunscreen"].includes(p.category)
    ),
    night: recommendations.filter((p) =>
      ["Cleanser", "Moisturizer", "Serum"].includes(p.category)
    )
  };

  const total = (items) =>
    items.reduce((sum, product) => sum + product.price, 0);

  function startAgain() {
    setSkinType("");
    setSelectedConcerns([]);
    setBudget(1000);
    setShowResults(false);
  }

  return (
    <main id="routine" className="routine-page">
      <section className="routine-heading">
        <span className="routine-eyebrow">YOUR PERSONAL SKINCARE GUIDE</span>
        <h1>Let's find your routine ✨</h1>
        <p>
          Skincare doesn't have to be confusing.
          Tell us about your skin and your budget.
        </p>
      </section>

      {!showResults ? (
        <section className="routine-form">
          <div className="routine-step">
            <span className="step-number">01</span>
            <h2>What's your skin type?</h2>
            <p>Choose the option that feels closest to your skin.</p>

            <div className="routine-options">
              {skinTypes.map((type) => (
                <button
                  key={type}
                  className={skinType === type ? "option active" : "option"}
                  onClick={() => setSkinType(type)}
                  type="button"
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="routine-step">
            <span className="step-number">02</span>
            <h2>What are your skin concerns?</h2>
            <p>Select all that apply.</p>

            <div className="routine-options">
              {concerns.map((concern) => (
                <button
                  key={concern}
                  type="button"
                  className={
                    selectedConcerns.includes(concern)
                      ? "option active"
                      : "option"
                  }
                  onClick={() => toggleConcern(concern)}
                >
                  {selectedConcerns.includes(concern) ? "✓ " : "+ "}
                  {concern}
                </button>
              ))}
            </div>
          </div>

          <div className="routine-step">
            <span className="step-number">03</span>
            <h2>What's your total budget?</h2>
            <p>For the products in your routine.</p>

            <div className="routine-options budget-options">
              {budgets.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={
                    budget === item.value ? "option active" : "option"
                  }
                  onClick={() => setBudget(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            className="find-button"
            type="button"
            disabled={!skinType}
            onClick={() => setShowResults(true)}
          >
            Find my routine →
          </button>
        </section>
      ) : (
        <section className="routine-results">
          <div className="results-heading">
            <span className="routine-eyebrow">YOUR ROUTINE</span>
            <h2>A simple place to start 🌷</h2>
            <p>
              Skin type: {skinType} · Budget:{" "}
              {budget === 10000 ? "₹2,500+" : `₹${budget}`}
            </p>
            {selectedConcerns.length > 0 && (
              <p>Concerns: {selectedConcerns.join(", ")}</p>
            )}
          </div>

          {[
            { title: "☀️ Morning routine", items: routine.morning },
            { title: "🌙 Night routine", items: routine.night }
          ].map((group) => (
            <div className="routine-group" key={group.title}>
              <h3>{group.title}</h3>

              {group.items.length === 0 ? (
                <p>No matching products in this budget yet.</p>
              ) : (
                group.items.map((product) => (
                  <article className="product-card" key={product.name}>
                    <div>
                      <span className="product-category">
                        {product.category}
                      </span>
                      <h4>{product.name}</h4>
                      <p>{product.brand}</p>
                      <small>{product.description}</small>
                    </div>
                    <strong>₹{product.price}</strong>
                  </article>
                ))
              )}

              <p className="routine-total">
                Routine product total: ₹{total(group.items)}
              </p>
            </div>
          ))}

          <p className="routine-note">
            These are sample catalogue entries, not verified live prices or
            personalized medical advice. Check the current product label,
            ingredients and suitability before buying. Introduce new products
            gradually and patch test first.
          </p>

          <button className="find-button" onClick={startAgain} type="button">
            Start again
          </button>
        </section>
      )}
    </main>
  );
}
