function Footer() {
  const cols = [
    { h: "Producto", links: ["Asistentes", "Embudos omnicanal", "Soporte 24/7", "Paneles", "Páginas web", "SaaS a medida"] },
    { h: "Empresa",  links: ["Nosotros", "Casos", "Blog", "Contacto"] },
    { h: "Recursos", links: ["Diagnóstico gratis", "Guía PyME", "FAQ", "Soporte"] },
  ];
  return (
    <footer className="acs-footer" id="contacto">
      <div className="container">
        <div className="acs-footer-grid">
          <div>
            <a className="acs-brand" style={{ fontSize: 22 }}>
              <span className="ac">Ac</span><span className="shop">Shop</span>
            </a>
            <p className="acs-footer-tag">
              Agencia de IA en Paraguay. Ventas, marketing y soporte automatizados — sin perder el toque humano.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <h5>{c.h}</h5>
              <ul>{c.links.map((l) => <li key={l}><a>{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="acs-footer-bottom">
          <span>© 2026 ACShop · AI Automation & Analytics</span>
          <span>Asunción, Paraguay</span>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
