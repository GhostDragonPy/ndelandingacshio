function Hero({ onCTA }) {
  const Verified = window.Icon.Verified;
  const ArrowRight = window.Icon.ArrowRight;
  return (
    <section className="acs-hero" id="top">
      <div className="container">
        <div className="acs-hero-grid">
          <div>
            <span className="acs-eyebrow">
              <Verified size={14} />
              Agencia IA en Paraguay para crecimiento real
            </span>
            <h1>Automatizamos ventas, marketing y soporte con IA aplicada a tu negocio.</h1>
            <p className="lead">
              Diseñamos embudos inteligentes, asistentes y operaciones asistidas por IA
              para convertir más leads y responder más rápido, sin ampliar equipo.
            </p>
            <div className="acs-cta-row">
              <button className="acs-btn acs-btn-primary" onClick={() => onCTA?.("diagnostico")}>
                Solicitar diagnóstico gratis
              </button>
              <button className="acs-btn acs-btn-secondary" onClick={() => onCTA?.("servicios")}>
                Ver servicios <ArrowRight size={16} />
              </button>
            </div>
            <div className="acs-trust">
              <span className="pulse"></span>
              +40 implementaciones activas en PyMEs y equipos comerciales.
            </div>
          </div>
          <window.HeroProductoEnAccion />
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
