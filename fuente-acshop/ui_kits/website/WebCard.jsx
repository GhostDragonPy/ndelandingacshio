// Web card: glassmorphic browser-frame preview that "renders" a landing page
// section in real time, plus a Lighthouse-style score that ticks up to 99.

function WebCard() {
  const [score, setScore] = React.useState(0);
  const [phase, setPhase] = React.useState(0); // 0..3 progressive build

  React.useEffect(() => {
    let s = 0;
    const t1 = setInterval(() => {
      s = Math.min(99, s + Math.ceil(Math.random() * 6));
      setScore(s);
      if (s >= 99) clearInterval(t1);
    }, 120);
    const t2 = setInterval(() => {
      setPhase((p) => (p + 1) % 4);
    }, 2400);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);

  return (
    <div className="acs-web">
      <div className="acs-web-bar">
        <div className="acs-web-dots">
          <span></span><span></span><span></span>
        </div>
        <div className="acs-web-url">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          tunegocio.com.py
        </div>
        <div className="acs-web-score" title="Lighthouse score">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
          </svg>
          {score}
        </div>
      </div>

      <div className="acs-web-canvas">
        {/* Mini hero */}
        <div className={`acs-web-hero ${phase >= 0 ? "in" : ""}`}>
          <div className="acs-web-eyebrow">Agencia · Paraguay</div>
          <div className="acs-web-h1">
            Vendé más online,<br/>sin sumar gente.
          </div>
          <div className="acs-web-cta">Empezar →</div>
        </div>

        {/* Mini product strip */}
        <div className={`acs-web-strip ${phase >= 1 ? "in" : ""}`}>
          <div className="acs-web-tile"></div>
          <div className="acs-web-tile"></div>
          <div className="acs-web-tile"></div>
        </div>

        {/* Mini metric row */}
        <div className={`acs-web-metrics ${phase >= 2 ? "in" : ""}`}>
          <div><b>+38%</b><span>conversión</span></div>
          <div><b>1.2s</b><span>carga</span></div>
          <div><b>99</b><span>lighthouse</span></div>
        </div>
      </div>
    </div>
  );
}

window.WebCard = WebCard;
