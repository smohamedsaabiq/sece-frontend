
function Prcing() {
  return (
    <section className="page">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">Pricing</p>
          <h1>Simple and transparent.</h1>
          <p>Invest with confidence knowing exactly what you pay.</p>
        </div>
        <div className="pricing-grid">
          <article className="price-card"><h2>Equity</h2><div className="price">₹0 <small>/ delivery</small></div><p>Buy and hold stocks without delivery brokerage.</p><ul><li>Zero account fees</li><li>Real-time market data</li><li>Easy order tracking</li></ul></article>
          <article className="price-card featured"><h2>Intraday & F&O</h2><div className="price">₹20 <small>/ order</small></div><p>A flat rate across intraday and derivatives trades.</p><ul><li>Advanced charts</li><li>Fast order execution</li><li>Position analytics</li></ul></article>
          <article className="price-card"><h2>Mutual funds</h2><div className="price">₹0 <small>/ SIP</small></div><p>Start disciplined investing with direct mutual funds.</p><ul><li>Commission-free funds</li><li>Flexible SIPs</li><li>Portfolio overview</li></ul></article>
        </div>
      </div>
    </section>
  )
}

export default Prcing