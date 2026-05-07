// Mini website mockup (browser frame + landing) used inside the Solutions section.
// Hero + service strip with icons. Static — feels like a finished site preview.

function SolutionWebMock() {
  const { Globe, Bot, Sparkles, BarChart } = window.Icon;

  return (
    <div className="acs-sol-web">
      <div className="acs-sol-web-bar">
        <div className="acs-sol-web-dots">
          <span></span><span></span><span></span>
        </div>
        <div className="acs-sol-web-url">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          tu-cliente.com
        </div>
      </div>

      <div className="acs-sol-web-canvas">
        <div className="acs-sol-web-eyebrow">Tu marca · Online</div>
        <div className="acs-sol-web-h1">Tu negocio, online<br/>y vendiendo 24/7.</div>
        <div className="acs-sol-web-cta">Empezar ahora →</div>

        <div className="acs-sol-web-services">
          <div className="acs-sol-web-service">
            <div className="ico"><Sparkles size={12} /></div>
            <div className="lbl">Diseño premium</div>
            <div className="sub">responsive</div>
          </div>
          <div className="acs-sol-web-service">
            <div className="ico"><Bot size={12} /></div>
            <div className="lbl">IA integrada</div>
            <div className="sub">chat 24/7</div>
          </div>
          <div className="acs-sol-web-service">
            <div className="ico"><BarChart size={12} /></div>
            <div className="lbl">SEO + Analytics</div>
            <div className="sub">desde el día 1</div>
          </div>
        </div>
      </div>
    </div>
  );
}

window.SolutionWebMock = SolutionWebMock;
