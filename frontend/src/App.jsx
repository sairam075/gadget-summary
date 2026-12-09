import { useEffect, useState } from "react";
import { getCategories, getRecommendations } from "./api";

const FEATURE_OPTIONS = {
  smartphone: ["5G", "good camera", "AMOLED display", "good battery", "gaming", "fast charging", "high refresh rate"],
  laptop: ["SSD", "8 GB RAM", "16 GB RAM", "dedicated graphics", "lightweight", "long battery", "good display"],
  headphones: ["noise cancellation", "wireless", "long battery", "deep bass", "microphone", "lightweight"]
};

const USAGE_OPTIONS = {
  smartphone: ["general", "gaming", "photography"],
  laptop: ["general", "coding", "study", "gaming", "design", "work"],
  headphones: ["general", "music", "travel", "work"]
};

const money = value => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export default function App() {
  const [categories, setCategories] = useState(["smartphone", "laptop", "headphones"]);
  const [category, setCategory] = useState("smartphone");
  const [budget, setBudget] = useState("25000");
  const [usage, setUsage] = useState("general");
  const [features, setFeatures] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => setError("Backend not connected. Start the Flask server on port 5000."));
  }, []);

  function changeCategory(value) {
    setCategory(value);
    setFeatures([]);
    setUsage(USAGE_OPTIONS[value][0]);
    setResults([]);
    setSearched(false);
  }

  function toggleFeature(feature) {
    setFeatures(current => current.includes(feature) ? current.filter(item => item !== feature) : [...current, feature]);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    setSearched(true);
    try {
      const recommendations = await getRecommendations({ category, budget: Number(budget), usage, features });
      setResults(recommendations);
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <header className="topbar"><a className="logo" href="/">Gadget<span>Wise</span></a><span className="top-note">Find the right tech for your needs</span></header>
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow">SMARTER SHOPPING STARTS HERE</p><h1>Find a gadget that<br /><span>fits your life.</span></h1><p className="intro">Tell us your budget, what you need, and the features you care about. We’ll find matching gadgets for you.</p></div>
        <div className="hero-art" aria-hidden="true"><div className="orb">✦</div><div className="device phone"></div><div className="device laptop"></div><div className="device buds">◖◗</div></div>
      </section>

      <section className="workspace">
        <form className="panel form-panel" onSubmit={handleSubmit}>
          <div className="section-heading"><div><p className="eyebrow">YOUR PREFERENCES</p><h2>Let’s find your match</h2></div><span className="step">01 / 04</span></div>
          <label className="field-label" htmlFor="category">What gadget are you looking for?</label>
          <div className="category-grid">
            {categories.map(item => <button type="button" key={item} className={`category ${category === item ? "selected" : ""}`} onClick={() => changeCategory(item)}><span className="category-icon">{item === "smartphone" ? "▯" : item === "laptop" ? "▱" : "◖◗"}</span><span>{item[0].toUpperCase() + item.slice(1)}</span></button>)}
          </div>

          <div className="two-fields">
            <div><label className="field-label" htmlFor="budget">Your maximum budget (₹)</label><input id="budget" type="number" min="1" required value={budget} onChange={e => setBudget(e.target.value)} placeholder="e.g. 25000" /></div>
            <div><label className="field-label" htmlFor="usage">Main purpose</label><select id="usage" value={usage} onChange={e => setUsage(e.target.value)}>{USAGE_OPTIONS[category].map(item => <option key={item} value={item}>{item[0].toUpperCase() + item.slice(1)}</option>)}</select></div>
          </div>

          <label className="field-label">Features you prefer <span className="optional"> (choose any)</span></label>
          <div className="feature-list">{FEATURE_OPTIONS[category].map(item => <button type="button" key={item} onClick={() => toggleFeature(item)} className={`chip ${features.includes(item) ? "active" : ""}`}>{features.includes(item) ? "✓ " : "+ "}{item}</button>)}</div>
          <button className="submit" type="submit" disabled={loading}>{loading ? "Finding gadgets..." : "Find my gadgets"} <span>→</span></button>
          {error && <p className="error">{error}</p>}
        </form>

        <aside className="side-note"><div className="sparkle">✧</div><h3>Recommendations made simple.</h3><p>Our rule-based matching checks your budget, intended usage, and selected features to shortlist relevant options.</p><div className="mini-stat"><strong>01</strong><span>Choose your gadget</span></div><div className="mini-stat"><strong>02</strong><span>Set your preferences</span></div><div className="mini-stat"><strong>03</strong><span>Compare your matches</span></div></aside>
      </section>

      {searched && <section className="results-section"><div className="results-title"><div><p className="eyebrow">YOUR SHORTLIST</p><h2>Recommended for you</h2></div><span className="result-count">{results.length} matches</span></div>
        {loading ? <p className="empty">Checking gadgets against your preferences...</p> : results.length ? <div className="product-grid">{results.map(item => <article className="product-card" key={item.id}><div className="product-visual"><span className="product-emoji">{item.category === "smartphone" ? "📱" : item.category === "laptop" ? "💻" : "🎧"}</span><span className="match">{item.match_score} match points</span></div><div className="product-info"><p className="brand">{item.brand}</p><h3>{item.name}</h3><p className="price">{money(item.price)}</p><div className="tags">{item.matched_features.map(feature => <span key={feature}>{feature}</span>)}</div><p className="best-for">Best for: {item.best_for.join(", ")}</p><details><summary>View specifications</summary><ul>{Object.entries(item.specs).map(([key, value]) => <li key={key}><span>{key}</span><strong>{value}</strong></li>)}</ul></details></div></article>)}</div> : <div className="empty"><strong>No exact matches found.</strong><p>Try increasing your budget or selecting fewer preferred features.</p></div>}
      </section>}
      <footer>GadgetWise · Rule-based gadget recommendation demo</footer>
    </main>
  );
}
