// Chat card: WhatsApp/asistente-style with typewriter AI reply.
function ChatCard() {
  const fullReply = "¡Hola! Te ayudo. Tenemos 3 opciones según tu necesidad…";
  const [typed, setTyped] = React.useState("");
  const [phase, setPhase] = React.useState("typing"); // "typing" | "done"

  React.useEffect(() => {
    let i = 0;
    let typingTimer = 0;
    let restartTimer = 0;

    const tick = () => {
      i += 1;
      setTyped(fullReply.slice(0, i));
      if (i < fullReply.length) {
        typingTimer = setTimeout(tick, 35 + Math.random() * 35);
      } else {
        setPhase("done");
        restartTimer = setTimeout(() => {
          i = 0;
          setTyped("");
          setPhase("typing");
          typingTimer = setTimeout(tick, 600);
        }, 5000);
      }
    };

    // small initial delay so user sees the "typing…" indicator first
    const startTimer = setTimeout(tick, 1400);
    return () => {
      clearTimeout(startTimer);
      clearTimeout(typingTimer);
      clearTimeout(restartTimer);
    };
  }, []);

  return (
    <div className="acs-chat">
      <div className="acs-chat-head">
        <div className="acs-chat-avatar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/>
            <path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>
          </svg>
        </div>
        <div className="acs-chat-meta">
          <div className="acs-chat-name">Asistente ACShop</div>
          <div className="acs-chat-status"><span className="dot"></span>en línea</div>
        </div>
      </div>

      <div className="acs-chat-body">
        {/* Customer message */}
        <div className="acs-msg acs-msg-them">
          <div className="acs-bubble acs-bubble-them">Quiero info sobre el producto X</div>
          <div className="acs-time">14:32</div>
        </div>

        {/* AI reply — typing indicator while empty, otherwise text */}
        <div className="acs-msg acs-msg-me">
          <div className="acs-bubble acs-bubble-me">
            {typed.length === 0 ? (
              <span className="acs-typing" aria-label="escribiendo">
                <span></span><span></span><span></span>
              </span>
            ) : (
              <>
                {typed}
                {phase === "typing" && <span className="acs-caret">|</span>}
              </>
            )}
          </div>
          <div className="acs-time">14:32 · IA</div>
        </div>
      </div>
    </div>
  );
}

window.ChatCard = ChatCard;
