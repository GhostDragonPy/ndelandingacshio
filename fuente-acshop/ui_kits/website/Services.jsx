function Services({ onPick }) {
  const { Bot, Funnel, Shield, BarChart, Globe, Layers, ArrowRight } = window.Icon;
  const items = [
    {
      id: "asistentes",
      icon: <Bot size={22} />,
      title: "Asistentes inteligentes",
      desc: "IA entrenada con tu producto, tu tono y tu catálogo. Califica leads y agenda en segundos.",
    },
    {
      id: "embudos",
      icon: <Funnel size={22} />,
      title: "Embudos omnicanal",
      desc: "Web, WhatsApp e Instagram en un único flujo. Atribución clara, handoff humano cuando importa.",
    },
    {
      id: "soporte",
      icon: <Shield size={22} />,
      title: "Soporte 24/7 con IA",
      desc: "Respondemos a tus clientes a toda hora, en español, con escalamiento si la IA no está segura.",
    },
    {
      id: "paneles",
      icon: <BarChart size={22} />,
      title: "Paneles de rendimiento",
      desc: "Conversión, tiempo de respuesta y ROI por canal. Decisiones con números, no con intuición.",
    },
    {
      id: "web",
      icon: <Globe size={22} />,
      title: "Páginas web a medida",
      desc: "Sitios rápidos, optimizados para conversión y conectados a tus embudos desde el día uno.",
    },
    {
      id: "saas",
      icon: <Layers size={22} />,
      title: "SaaS a medida",
      desc: "Construimos el software interno o de cliente que tu operación necesita, con IA integrada.",
    },
  ];

  return (
    <section className="acs-section" id="servicios">
      <div className="container">
        <div className="acs-section-head">
          <div className="eye">Servicios</div>
          <h2>IA, web y software que mueven el resultado.</h2>
          <p>Seis piezas que se montan rápido y trabajan juntas. Empezás por una y crecés.</p>
        </div>
        <div className="acs-services">
          {items.map((s) => (
            <article key={s.id} className="acs-service" onClick={() => onPick?.(s.id)}>
              <div className="icotile">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="more">Ver detalle <ArrowRight size={14} /></span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Services = Services;
