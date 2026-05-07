function LogoStrip() {
  const logos = ["Maderera Sur", "Clínica Río", "Inmobiliaria CD", "Capital Foods", "Tigo Negocios"];
  return (
    <section className="acs-strip">
      <div className="container">
        <div className="label">Equipos que confían en automatización inteligente</div>
        <div className="acs-logos">
          {logos.map((l) => (
            <div key={l} className="acs-logo-tile">{l}</div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.LogoStrip = LogoStrip;
