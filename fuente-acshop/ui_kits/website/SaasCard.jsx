// SaaS card: glassmorphic mini-dashboard with KPI tiles, animated sparkline,
// and a small task list that ticks items as "done" on a loop.

function SaasCard() {
  const [tick, setTick] = React.useState(0);
  const [revenue, setRevenue] = React.useState(48230);

  React.useEffect(() => {
    const tk = setInterval(() => setTick((t) => (t + 1) % 4), 2200);
    const rv = setInterval(() => {
      setRevenue((r) => r + Math.floor(80 + Math.random() * 220));
    }, 1800);
    return () => { clearInterval(tk); clearInterval(rv); };
  }, []);

  // Sparkline path — slowly evolves
  const points = React.useMemo(() => {
    const base = [12, 18, 14, 22, 28, 24, 32, 30, 38, 34, 44, 48];
    return base.map((y) => y + (Math.sin((tick + y) * 0.7) * 3));
  }, [tick]);

  const path = React.useMemo(() => {
    const w = 260, h = 64;
    const max = 56, min = 8;
    return points
      .map((y, i) => {
        const x = (i / (points.length - 1)) * w;
        const ny = h - ((y - min) / (max - min)) * (h - 8) - 4;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${ny.toFixed(1)}`;
      })
      .join(" ");
  }, [points]);

  const tasks = [
    { label: "Sincronizar leads de WhatsApp", done: tick >= 1 },
    { label: "Enviar reporte semanal a Comercial", done: tick >= 2 },
    { label: "Calificar 24 nuevos contactos", done: tick >= 3 },
  ];

  return (
    <div className="acs-saas">
      <div className="acs-saas-head">
        <div className="acs-saas-title">
          <div className="acs-saas-logo">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/>
              <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>
              <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>
            </svg>
          </div>
          <div>
            <div className="acs-saas-name">Panel ACShop</div>
            <div className="acs-saas-sub">Operaciones · hoy</div>
          </div>
        </div>
        <div className="acs-saas-pill">
          <span className="dot"></span>en vivo
        </div>
      </div>

      <div className="acs-saas-kpis">
        <div className="acs-kpi">
          <div className="acs-kpi-label">Ingresos hoy</div>
          <div className="acs-kpi-value">
            ₲ {revenue.toLocaleString("es-PY")}
          </div>
          <div className="acs-kpi-delta up">▲ 12.4%</div>
        </div>
        <div className="acs-kpi">
          <div className="acs-kpi-label">Leads</div>
          <div className="acs-kpi-value">142</div>
          <div className="acs-kpi-delta up">▲ 8</div>
        </div>
      </div>

      <div className="acs-saas-chart">
        <svg width="100%" height="72" viewBox="0 0 260 64" preserveAspectRatio="none">
          <defs>
            <linearGradient id="acs-saas-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#3ec7d9" stopOpacity="0.45"/>
              <stop offset="100%" stopColor="#3ec7d9" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d={`${path} L260 64 L0 64 Z`} fill="url(#acs-saas-fill)"/>
          <path d={path} fill="none" stroke="#3ec7d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <ul className="acs-saas-tasks">
        {tasks.map((t, i) => (
          <li key={i} className={t.done ? "done" : ""}>
            <span className="check">
              {t.done ? (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              ) : null}
            </span>
            <span className="lbl">{t.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

window.SaasCard = SaasCard;
