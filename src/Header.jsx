import {Link} from "react-router-dom"
function Header() {
  let dlmode=()=>{
    document.body.classList.toggle('dl')
  }
  return (
    <header className="site-header">
      <div className="container header-inner">
      <Link className="brand" to="/" aria-label="Orbit Invest home">
        <img src="https://zerodha.com/static/images/logo.svg" alt="Orbit Invest" />
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <Link to="/about">About</Link>
        <Link to="/products">Products</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/support">Support</Link>
        <Link to="/register">Sign up</Link>
      </nav>
      <button className="theme-button" onClick={dlmode} aria-label="Toggle dark mode" title="Toggle theme">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.42 1.42M16.94 16.94l1.42 1.42M18.36 5.64l-1.42 1.42M7.06 16.94l-1.42 1.42"/><circle cx="12" cy="12" r="4"/></svg>
      </button>
      </div>
    </header>
  )
}

export default Header