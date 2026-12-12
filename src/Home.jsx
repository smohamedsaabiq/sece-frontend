
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="hero-section">
    <img className="hero-illustration" src="https://zerodha.com/static/images/landing.svg" alt="Investment portfolio illustration" />
    <h1>Invest in everything</h1>
    <p>One simple platform for stocks, IPOs, mutual funds, ETFs, bonds, and every opportunity ahead.</p>
    <Link className="primary-button" to="/register">Create free account</Link>
    <div className="container feature-grid">
      <div className="feature-card"><strong>Simple to begin</strong><span>Open an account and start investing in a few minutes.</span></div>
      <div className="feature-card"><strong>Transparent pricing</strong><span>Clear, straightforward fees with no hidden surprises.</span></div>
      <div className="feature-card"><strong>Built for everyone</strong><span>Powerful tools that stay approachable at every level.</span></div>
    </div>
    </section>
  )
}

export default Home