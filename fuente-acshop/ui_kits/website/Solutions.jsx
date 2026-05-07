// "Soluciones que se venden solas" — paired SaaS + Web blocks with floating
// product showcases. Reuses kit tokens. Drops into the website index between
// LogoStrip/Services and ProductShowcase (or wherever you want a deeper sell).

function Solutions({ onCTA }) {
  const { ArrowRight, Check, Layers, Globe, Sparkles, Bot, BarChart } = window.Icon;

  // ---- Reveal-on-scroll for the two blocks ----
  const refs = [React.useRef(null), React.useRef(null)];
  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      refs.forEach((r) => r.current && r.current.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    refs.forEach((r) => r.current && io.observe(r.current));
    return () => io.disconnect();
  }, []);

  // ---- Lead-notification slide cycle (~8s) ----
  const [notifIn, setNotifIn] = React.useState(false);
  React.useEffect(() => {
    let inT, outT, loopT;
    const cycle = () => {
      setNotifIn(true);
      outT = setTimeout(() => setNotifIn(false), 5200);
      loopT = setTimeout(cycle, 8000);
    };
    inT = setTimeout(cycle, 700);
    return () => { clearTimeout(inT); clearTimeout(outT); clearTimeout(loopT); };
  }, []);

  // ---- Chatbot typewriter (~14s loop) ----
  const aiAnswer = "¡Sí! Envíos en 24h dentro de Asunción.";
  const [typed, setTyped] = React.useState("");
  const [typing, setTyping] = React.useState(true);
  React.useEffect(() => {
    let t1, t2, t3;
    const run = () => {
      setTyped("");
      setTyping(true);
      let i = 0;
      t1 = setInterval(() => {
        i += 1;
        setTyped(aiAnswer.slice(0, i));
        if (i >= aiAnswer.length) {
          clearInterval(t1);
          setTyping(false);
          t2 = setTimeout(run, 5200);
        }
      }, 60);
    };
    t3 = setTimeout(run, 600);
    return () => { clearTimeout(t3); clearTimeout(t2); clearInterval(t1); };
  }, []);

  // ---- Mouse parallax for the two stages ----
  const stageRefs = [React.useRef(null), React.useRef(null)];
  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 880px)").matches;
    if (reduced || isMobile) return;

    const handlers = stageRefs.map((ref) => {
      const onMove = (e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width - 0.5;
        const cy = (e.clientY - r.top)  / r.height - 0.5;
        const inner = el.querySelector(".acs-sol-stage-inner");
        if (inner) {
          inner.style.transform = `rotateY(${cx * 6}deg) rotateX(${-cy * 5}deg)`;
        }
      };
      const onLeave = () => {
        const inner = ref.current?.querySelector(".acs-sol-stage-inner");
        if (inner) inner.style.transform = "rotateY(0deg) rotateX(0deg)";
      };
      const node = ref.current;
      if (node) {
        node.addEventListener("mousemove", onMove);
        node.addEventListener("mouseleave", onLeave);
      }
      return { node, onMove, onLeave };
    });
    return () => handlers.forEach(({ node, onMove, onLeave }) => {
      if (!node) return;
      node.removeEventListener("mousemove", onMove);
      node.removeEventListener("mouseleave", onLeave);
    });
  }, []);

  return (
    <section className="acs-sols" id="soluciones">
      <div className="container">
        <div className="acs-sols-head">
          <span className="eye">Soluciones</span>
          <h2>Soluciones que se venden solas</h2>
          <p>
            Sistemas SaaS y sitios web con IA integrada para que tu negocio opere y
            convierta sin que estés encima.
          </p>
        </div>

        <div className="acs-sols-grid">

          {/* ====================== BLOQUE 1 — SAAS ====================== */}
          <div className="acs-sol" ref={refs[0]}>
            <div className="acs-sol-copy">
              <span className="acs-sol-eyebrow">SaaS a medida</span>
              <h3>Tu sistema, tu lógica, tu marca</h3>
              <p className="desc">
                Diseñamos plataformas SaaS adaptadas a tu modelo de negocio: gestión
                de clientes, automatización de cobros, paneles con métricas en vivo
                y módulos con IA integrada.
              </p>
              <ul className="acs-sol-bullets">
                <li><span className="check"><Check size={14} /></span>Multi-tenant con login seguro</li>
                <li><span className="check"><Check size={14} /></span>Pagos recurrentes y suscripciones</li>
                <li><span className="check"><Check size={14} /></span>Dashboards con IA predictiva</li>
                <li><span className="check"><Check size={14} /></span>Integraciones con tus sistemas actuales</li>
              </ul>
              <a className="acs-sol-cta" href="#contacto" onClick={(e) => { onCTA?.("saas"); }}>
                Solicitar demo SaaS <ArrowRight size={15} />
              </a>
            </div>

            <div className="acs-sol-stage" ref={stageRefs[0]}>
              <div className="acs-sol-stage-inner">
                <div className="acs-sol-main">
                  <window.SolutionSaasMock />
                </div>

                {/* Notificación de pago — top right, slides in/out */}
                <div className={"acs-sol-float acs-sol-float--tr acs-sol-float--notif" + (notifIn ? " is-in" : "")}>
                  <div className="acs-sol-float-row">
                    <span className="acs-sol-float-icon">
                      <Sparkles size={14} />
                    </span>
                    <span className="acs-sol-float-label">Pago recibido</span>
                  </div>
                  <div className="acs-sol-float-big">$249</div>
                  <div className="acs-sol-float-meta">Juan Benítez · Plan Pro</div>
                </div>

                {/* IA Insight — bottom left, pulsating border */}
                <div className="acs-sol-float acs-sol-float--bl acs-sol-float--pulse">
                  <div className="acs-sol-float-row">
                    <span className="acs-sol-float-icon">
                      <Bot size={14} />
                    </span>
                    <span className="acs-sol-float-label">IA detectó</span>
                  </div>
                  <div className="acs-sol-float-title">3 clientes en riesgo de churn</div>
                  <div className="acs-sol-float-meta">Sugerido: campaña re-engagement</div>
                </div>
              </div>
            </div>
          </div>

          {/* ====================== BLOQUE 2 — WEB ====================== */}
          <div className="acs-sol acs-sol--reverse" ref={refs[1]}>
            <div className="acs-sol-copy">
              <span className="acs-sol-eyebrow">Sitios web inteligentes</span>
              <h3>Web que vende mientras dormís</h3>
              <p className="desc">
                Creamos sitios profesionales con chatbots IA, formularios inteligentes
                y SEO optimizado para que tu marca capte y convierta sin equipo
                dedicado.
              </p>
              <ul className="acs-sol-bullets">
                <li><span className="check"><Check size={14} /></span>Diseño premium responsive</li>
                <li><span className="check"><Check size={14} /></span>Chat IA 24/7 que califica leads</li>
                <li><span className="check"><Check size={14} /></span>Formularios que ya filtran prospectos</li>
                <li><span className="check"><Check size={14} /></span>SEO técnico + analytics integrado</li>
              </ul>
              <a className="acs-sol-cta" href="#casos" onClick={(e) => { onCTA?.("web"); }}>
                Ver casos de éxito <ArrowRight size={15} />
              </a>
            </div>

            <div className="acs-sol-stage" ref={stageRefs[1]}>
              <div className="acs-sol-stage-inner">
                <div className="acs-sol-main">
                  <window.SolutionWebMock />
                </div>

                {/* Chatbot float — top right */}
                <div className="acs-sol-float acs-sol-float--tr">
                  <div className="acs-sol-float-row">
                    <span className="acs-sol-float-icon">
                      <Bot size={14} />
                    </span>
                    <span className="acs-sol-float-label">Chat IA</span>
                  </div>
                  <div className="acs-sol-chat-msg">
                    ¿Hacen envíos a Asunción?
                  </div>
                  <div className="acs-sol-chat-msg ai">
                    {typed}
                    {typing && (
                      <span className="acs-sol-chat-typing">
                        <span></span><span></span><span></span>
                      </span>
                    )}
                  </div>
                </div>

                {/* SEO float — bottom left */}
                <div className="acs-sol-float acs-sol-float--bl">
                  <div className="acs-sol-float-row">
                    <span className="acs-sol-float-icon">
                      <BarChart size={14} />
                    </span>
                    <span className="acs-sol-float-label">SEO Google</span>
                  </div>
                  <div className="acs-sol-float-big">Top 3</div>
                  <div className="acs-sol-float-meta">"agencia IA Paraguay"</div>
                  <div className="acs-sol-seo-chart">
                    <span style={{ height: "30%" }}></span>
                    <span style={{ height: "45%" }}></span>
                    <span style={{ height: "55%" }}></span>
                    <span style={{ height: "72%" }}></span>
                    <span style={{ height: "85%" }}></span>
                    <span style={{ height: "100%" }}></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

window.Solutions = Solutions;
