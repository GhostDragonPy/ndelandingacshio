function Method() {
  const { Compass, Wrench, Rocket } = window.Icon;
  const phases = [
    {
      n: "01",
      icon: <Compass size={22} />,
      title: "Diagnóstico",
      desc: "Auditamos canales, embudos y herramientas. Identificamos pérdidas y oportunidades reales.",
      bullets: ["Sesión de 90 minutos", "Mapa de canales actuales", "Plan de impacto a 90 días"],
    },
    {
      n: "02",
      icon: <Wrench size={22} />,
      title: "Implementación",
      desc: "Construimos asistentes, embudos y dashboards. Tu equipo entrenado y la IA en producción.",
      bullets: ["Asistentes en WhatsApp y web", "Integración con tu CRM", "Onboarding al equipo"],
    },
    {
      n: "03",
      icon: <Rocket size={22} />,
      title: "Escalado",
      desc: "Optimizamos cada semana con datos. Más canales, más casos, más resultado.",
      bullets: ["Reportes mensuales", "Mejora continua de la IA", "Nuevas integraciones"],
    },
  ];

  return (
    <section className="acs-section" id="nosotros" style={{ paddingTop: 32 }}>
      <div className="container">
        <div className="acs-section-head">
          <div className="eye">El método ACShop</div>
          <h2>Tres fases. Sin sorpresas.</h2>
          <p>Trabajamos por etapas claras, con entregables medibles en cada una.</p>
        </div>
        <div className="acs-method">
          {phases.map((p) => (
            <article key={p.n} className="acs-phase">
              <span className="num">{p.n}</span>
              <div className="pico">{p.icon}</div>
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
              <ul>
                {p.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Method = Method;
