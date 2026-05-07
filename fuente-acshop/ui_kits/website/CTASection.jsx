function CTASection({ onCTA }) {
  const { ArrowRight } = window.Icon;
  return (
    <section className="acs-section" id="ventajas" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="acs-cta-band">
          <h2>Una llamada. Un plan a 90 días. Cero compromiso.</h2>
          <p>Te decimos en concreto cuánto tiempo y cuántos leads recuperás con IA — antes de que firmes nada.</p>
          <div style={{ display: "inline-flex", gap: 12 }}>
            <button className="acs-btn acs-btn-primary" onClick={() => onCTA?.("diagnostico")}>
              Solicitar diagnóstico gratis
            </button>
            <button className="acs-btn acs-btn-secondary" onClick={() => onCTA?.("contacto")}>
              Hablar con ventas <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

window.CTASection = CTASection;
