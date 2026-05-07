// "Producto en acción" hero artwork.
// - Animated mesh-gradient background (cyan / deep navy / mid blue, ~20s aurora loop)
// - Chat card (center) with typewriter AI reply + 3-dot indicator
// - Notification card (top-right) sliding in/out every 8s
// - Conversions widget (bottom-left) with counting number + bar chart
// - Subtle mouse-tilt parallax on desktop. Disabled on touch / reduced-motion.

function HeroProductoEnAccion() {
  const stageRef = React.useRef(null);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const reduced = React.useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    []
  );
  const isTouch = React.useMemo(
    () => typeof window !== "undefined" && window.matchMedia?.("(hover: none)").matches,
    []
  );

  React.useEffect(() => {
    if (reduced || isTouch) return;
    const el = stageRef.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / r.width;   // -0.5 .. 0.5
      const dy = (e.clientY - cy) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setTilt({ x: dx, y: dy }));
    };
    const onLeave = () => setTilt({ x: 0, y: 0 });
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [reduced, isTouch]);

  // Per-card depth multiplier (px translation)
  const t = (depth) => ({
    transform: `translate3d(${tilt.x * depth}px, ${tilt.y * depth}px, 0)`,
  });

  return (
    <div className="acs-stage" ref={stageRef}>
      {/* Animated mesh-gradient backdrop */}
      <div className="acs-mesh" aria-hidden="true">
        <span className="acs-blob b1"></span>
        <span className="acs-blob b2"></span>
        <span className="acs-blob b3"></span>
        <span className="acs-blob b4"></span>
      </div>
      <div className="acs-mesh-grain" aria-hidden="true"></div>

      {/* Center: chat card */}
      <div className="acs-float acs-float-chat" style={t(-14)}>
        <window.ChatCard />
      </div>

      {/* Top-right: notification */}
      <div className="acs-float acs-float-notif" style={t(-26)}>
        <window.NotifCard />
      </div>

      {/* Bottom-left: metric widget */}
      <div className="acs-float acs-float-metric" style={t(-22)}>
        <window.MetricCard />
      </div>
    </div>
  );
}

window.HeroProductoEnAccion = HeroProductoEnAccion;
