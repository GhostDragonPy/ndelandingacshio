// Sticky top nav. Section-tracked active state via parent prop.
function Nav({ active, onNavigate }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { id: "servicios", label: "Servicios" },
    { id: "nosotros", label: "Nosotros" },
    { id: "ventajas", label: "Ventajas" },
    { id: "contacto", label: "Contacto" },
  ];

  return (
    <nav className={"acs-nav" + (scrolled ? " scrolled" : "")}>
      <a className="acs-brand" onClick={() => onNavigate?.("top")}>
        <span className="ac">Ac</span><span className="shop">Shop</span>
      </a>
      <div className="acs-nav-links">
        {items.map((it) => (
          <button
            key={it.id}
            className={"acs-nav-link" + (active === it.id ? " active" : "")}
            onClick={() => onNavigate?.(it.id)}
          >
            {it.label}
          </button>
        ))}
      </div>
      <button className="acs-login" onClick={() => alert("Iniciar sesión — demo")}>Iniciar sesión</button>
    </nav>
  );
}

window.Nav = Nav;
