// Floating Product Showcase: tabbed glass stage that swaps between
// Asistente (chat) / SaaS (dashboard) / Páginas web (browser preview).
// All three live cards float on the same animated mesh-gradient backdrop.

function ProductShowcase({ defaultTab = "asistente" }) {
  const [tab, setTab] = React.useState(defaultTab);
  const { Bot, Layers, Globe } = window.Icon;

  const tabs = [
    {
      id: "asistente",
      icon: <Bot size={14} />,
      label: "Asistente",
      title: "Asistentes que conversan en tiempo real.",
      desc: "Califica, responde y agenda en WhatsApp, web e Instagram, en tu tono.",
      callouts: [
        { pos: "tl", icon: <Bot size={12} />, text: <>Respuesta en <b>&lt; 60s</b></> },
        { pos: "br", icon: <Bot size={12} />, text: <><b>+38%</b> de leads calificados</> },
      ],
    },
    {
      id: "saas",
      icon: <Layers size={14} />,
      label: "SaaS",
      title: "Software a medida con IA integrada.",
      desc: "Paneles operativos, automatizaciones internas y producto para tus clientes.",
      callouts: [
        { pos: "tl", icon: <Layers size={12} />, text: <>Datos en <b>vivo</b></> },
        { pos: "br", icon: <Layers size={12} />, text: <><b>3 fases</b>: diagnóstico → MVP → escala</> },
      ],
    },
    {
      id: "web",
      icon: <Globe size={14} />,
      label: "Páginas web",
      title: "Sitios rápidos pensados para convertir.",
      desc: "Conectados a tus embudos, optimizados para velocidad y SEO desde el día uno.",
      callouts: [
        { pos: "tl", icon: <Globe size={12} />, text: <>Lighthouse <b>99</b></> },
        { pos: "br", icon: <Globe size={12} />, text: <>Carga en <b>&lt; 1.5s</b></> },
      ],
    },
  ];

  const current = tabs.find((t) => t.id === tab) || tabs[0];

  return (
    <div className="acs-showcase">
      <div className="acs-showcase-head">
        <div className="acs-showcase-title">
          <h3>{current.title}</h3>
          <p>{current.desc}</p>
        </div>
        <div className="acs-showcase-tabs" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              className={`acs-showcase-tab ${tab === t.id ? "active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="acs-showcase-stage">
        {/* Shared animated mesh backdrop */}
        <div className="acs-mesh" aria-hidden="true">
          <span className="acs-blob b1"></span>
          <span className="acs-blob b2"></span>
          <span className="acs-blob b3"></span>
          <span className="acs-blob b4"></span>
        </div>
        <div className="acs-mesh-grain" aria-hidden="true"></div>

        {/* Asistente */}
        <div className={`acs-showcase-slot ${tab === "asistente" ? "active" : ""}`}>
          <div style={{ width: "min(440px, 88%)" }}>
            <window.ChatCard />
          </div>
          {tab === "asistente" && current.callouts.map((c, i) => (
            <div key={i} className={`acs-showcase-callout ${c.pos}`}>
              <span className="ico">{c.icon}</span>{c.text}
            </div>
          ))}
        </div>

        {/* SaaS */}
        <div className={`acs-showcase-slot ${tab === "saas" ? "active" : ""}`}>
          <window.SaasCard />
          {tab === "saas" && current.callouts.map((c, i) => (
            <div key={i} className={`acs-showcase-callout ${c.pos}`}>
              <span className="ico">{c.icon}</span>{c.text}
            </div>
          ))}
        </div>

        {/* Web */}
        <div className={`acs-showcase-slot ${tab === "web" ? "active" : ""}`}>
          <window.WebCard />
          {tab === "web" && current.callouts.map((c, i) => (
            <div key={i} className={`acs-showcase-callout ${c.pos}`}>
              <span className="ico">{c.icon}</span>{c.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.ProductShowcase = ProductShowcase;
