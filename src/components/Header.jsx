import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="logo-text">LLM Benchmark</span>
        </div>
        <nav className="nav">
          <a href="#leaderboard" className="nav-link active">Leaderboard</a>
          <a href="#compare" className="nav-link">Compare</a>
          <a href="#about" className="nav-link">About</a>
        </nav>
        <div className="header-actions">
          <span className="live-badge">
            <span className="live-dot"></span>
            Live Data
          </span>
        </div>
      </div>
    </header>
  );
}
