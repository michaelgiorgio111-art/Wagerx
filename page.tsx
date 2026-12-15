const sports = ["NFL", "NBA", "UFC", "MLB", "NHL", "SOCCER", "NCAAF", "NCAAB"];

export default function Home() {
  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark">W</span> WAGER<span className="green">X</span></a>
        <span className="status"><i /> MODEL WORKSPACE</span>
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow">SPORTS INTELLIGENCE PLATFORM</p>
          <h1>Make every pick<br/><span>earn its place.</span></h1>
          <p className="sub">AI-assisted sports analysis. Transparent probabilities. A permanent record.</p>
        </div>
        <div className="hero-card">
          <p className="eyebrow">PUBLISHING STANDARD</p>
          <strong>Strongest picks only</strong>
          <p>No daily quota. If no opportunity clears the evidence and value checks, WAGERX publishes no pick.</p>
          <span className="pill">AUTOMATION: NOT CONNECTED</span>
        </div>
      </section>

      <section className="stats">
        <div><span>VERIFIED RECORD</span><strong>—</strong><small>Awaiting graded predictions</small></div>
        <div><span>WIN RATE</span><strong>—</strong><small>Not enough verified results</small></div>
        <div><span>ROI</span><strong>—</strong><small>No verified betting record</small></div>
        <div><span>LIVE DATA</span><strong className="small-value">Not connected</strong><small>Demo workspace only</small></div>
      </section>

      <section className="section-head">
        <div><p className="eyebrow">COVERAGE PLAN</p><h2>Eight sports. Sport-specific models.</h2></div>
        <span className="muted">Planned coverage</span>
      </section>
      <div className="sports">{sports.map(s => <span key={s}>{s}</span>)}</div>

      <section className="section-head picks-head">
        <div><p className="eyebrow">DAILY INTELLIGENCE</p><h2>Today's strongest picks</h2></div>
        <span className="pill muted-pill">NO LIVE PICKS</span>
      </section>
      <div className="empty">
        <div className="empty-icon">◎</div>
        <h3>No verified picks yet</h3>
        <p>WAGERX will only publish after live data, a validated sport-specific model, current odds and quality checks are connected.</p>
      </div>

      <section className="analysis">
        <p className="eyebrow">EVERY PICK GETS TWO LAYERS</p>
        <div className="analysis-grid">
          <div><h3>Quick summary</h3><p>Market, odds, model probability, estimated value and the main reason.</p></div>
          <div><h3>Professional breakdown</h3><p>Statistics, matchup factors, injuries, odds movement, model reasoning and risks.</p></div>
        </div>
      </section>
      <footer>WAGERX is an analytics prototype, not a sportsbook. No wagers are accepted. No live predictions are currently generated.</footer>
    </main>
  );
}
