// Notification card — slides in from above, holds, slides out. ~8s loop.
function NotifCard() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    let inT = 0, outT = 0, loopT = 0;
    const cycle = () => {
      setVisible(true);
      outT = setTimeout(() => setVisible(false), 5200);
      loopT = setTimeout(cycle, 8000);
    };
    inT = setTimeout(cycle, 800);
    return () => { clearTimeout(inT); clearTimeout(outT); clearTimeout(loopT); };
  }, []);

  return (
    <div className={"acs-notif" + (visible ? " is-in" : " is-out")}>
      <div className="acs-notif-icon">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.9 5.8L4 10l5.8 1.9L12 18l1.9-6.1L20 10l-6.1-1.9z"/>
        </svg>
      </div>
      <div className="acs-notif-body">
        <div className="acs-notif-title">Nuevo lead calificado</div>
        <div className="acs-notif-text">
          María González · <span className="acs-notif-match">95% match</span>
        </div>
      </div>
      <div className="acs-notif-time">ahora</div>
    </div>
  );
}

window.NotifCard = NotifCard;
