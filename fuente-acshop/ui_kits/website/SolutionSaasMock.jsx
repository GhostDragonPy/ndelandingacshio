// Mini SaaS dashboard mockup used inside the Solutions section.
// Sidebar nav + 3 KPIs + line chart + transactions list. Live counter on MRR.

function SolutionSaasMock() {
  const { Bot, Layers, BarChart, Sparkles } = window.Icon;
  const [mrr, setMrr] = React.useState(48230);

  React.useEffect(() => {
    const t = setInterval(() => {
      setMrr((m) => m + Math.floor(40 + Math.random() * 180));
    }, 2200);
    return () => clearInterval(t);
  }, []);

  // Static-ish line — gentle upward slope, with a couple of dips
  const points = [10, 14, 12, 18, 22, 19, 26, 30, 28, 36, 42, 48];
  const w = 240, h = 56;
  const max = 50, min = 6;
  const path = points
    .map((y, i) => {
      const x = (i / (points.length - 1)) * w;
      const ny = h - ((y - min) / (max - min)) * (h - 6) - 3;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${ny.toFixed(1)}`;
    })
    .join(" ");

  const tx = [
    { who: "Juan Benítez",   plan: "Plan Pro",      amt: "$249" },
    { who: "María Cabrera",  plan: "Plan Starter",  amt: "$79"  },
    { who: "Carlos Ortíz",   plan: "Plan Business", amt: "$499" },
  ];

  return (
    <div className="acs-sol-saas">
      <div className="acs-sol-saas-head">
        <div className="acs-sol-saas-brand">
          <div className="acs-sol-saas-logo">
            <Layers size={12} />
          </div>
          <span>Panel SaaS</span>
        </div>
        <span className="acs-sol-saas-pill">
          <span className="dot"></span>
          en vivo
        </span>
      </div>

      <div className="acs-sol-saas-body">
        <div className="acs-sol-saas-sidebar">
          <div className="acs-sol-saas-navitem active">
            <BarChart size={13} /> <span className="lbl">Inicio</span>
          </div>
          <div className="acs-sol-saas-navitem">
            <Bot size={13} /> <span className="lbl">Clientes</span>
          </div>
          <div className="acs-sol-saas-navitem">
            <Sparkles size={13} /> <span className="lbl">Cobros</span>
          </div>
          <div className="acs-sol-saas-navitem">
            <Layers size={13} /> <span className="lbl">IA</span>
          </div>
        </div>

        <div className="acs-sol-saas-main">
          <div className="acs-sol-saas-kpis">
            <div className="acs-sol-saas-kpi">
              <div className="lbl">MRR</div>
              <div className="val">${mrr.toLocaleString("es-PY")}</div>
              <div className="delta">▲ 12.4%</div>
            </div>
            <div className="acs-sol-saas-kpi">
              <div className="lbl">Activos</div>
              <div className="val">142</div>
              <div className="delta">▲ 8</div>
            </div>
            <div className="acs-sol-saas-kpi">
              <div className="lbl">Churn</div>
              <div className="val">2.1%</div>
              <div className="delta down">▼ 0.4</div>
            </div>
          </div>

          <div className="acs-sol-saas-chart">
            <div className="acs-sol-saas-chart-head">
              <span>Ingresos · 12 meses</span>
              <span className="total">${(mrr * 12 / 1000).toFixed(0)}k</span>
            </div>
            <svg width="100%" height="58" viewBox="0 0 240 56" preserveAspectRatio="none">
              <defs>
                <linearGradient id="acs-sol-saas-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%"   stopColor="#3ec7d9" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#3ec7d9" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${path} L240 56 L0 56 Z`} fill="url(#acs-sol-saas-fill)" />
              <path d={path} fill="none" stroke="#3ec7d9" strokeWidth="1.75"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <ul className="acs-sol-saas-tx">
            {tx.map((t, i) => (
              <li key={i}>
                <div className="who">
                  {t.who}
                  <span>{t.plan}</span>
                </div>
                <div className="amt">+ {t.amt}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

window.SolutionSaasMock = SolutionSaasMock;
