// Live metric widget — counting number + animated bar chart.
function MetricCard() {
  const [count, setCount] = React.useState(47);
  const [bumpKey, setBumpKey] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + 1);
      setBumpKey((k) => k + 1);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  // 12 bars; value relative to count so chart "grows" gently as count climbs
  const bars = React.useMemo(() => {
    const seed = [0.35, 0.42, 0.40, 0.55, 0.48, 0.62, 0.58, 0.70, 0.66, 0.78, 0.82, 0.95];
    return seed;
  }, []);

  return (
    <div className="acs-metric">
      <div className="acs-metric-head">
        <div className="acs-metric-label">Conversiones hoy</div>
        <div className="acs-metric-pill">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17l5-5 5 5M7 11l5-5 5 5"/>
          </svg>
          +12%
        </div>
      </div>
      <div className="acs-metric-value">
        <span key={bumpKey} className="acs-metric-num">{count}</span>
      </div>
      <div className="acs-metric-chart" aria-hidden="true">
        {bars.map((h, i) => (
          <span
            key={i}
            className="acs-bar"
            style={{ height: `${h * 100}%`, animationDelay: `${i * 60}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

window.MetricCard = MetricCard;
