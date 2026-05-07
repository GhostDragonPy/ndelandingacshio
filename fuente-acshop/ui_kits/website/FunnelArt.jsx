// 3D-ish particle funnel — pure CSS/SVG approximation of the hero artwork.
// Decorative; respects prefers-reduced-motion.
function FunnelArt() {
  // Generate scattered particles falling through a funnel cone.
  const top = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < 38; i++) {
      // Top swirl: random points on an ellipse
      const t = Math.random();
      const angle = t * Math.PI * 2;
      const r = 90 + Math.random() * 10;
      arr.push({
        cx: 200 + Math.cos(angle) * r,
        cy: 110 + Math.sin(angle) * r * 0.32,
        r: 1.5 + Math.random() * 2.5,
        d: Math.random() * 4,
      });
    }
    return arr;
  }, []);

  const mid = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < 60; i++) {
      // Funnel cone — narrows from y=130 (wide) to y=300 (narrow)
      const ty = Math.random();
      const yPos = 130 + ty * 200;
      const widthAt = 100 - ty * 65;
      const xJit = (Math.random() - 0.5) * widthAt * 2;
      arr.push({
        cx: 200 + xJit,
        cy: yPos,
        r: 1 + Math.random() * 2,
        d: Math.random() * 3,
      });
    }
    return arr;
  }, []);

  const bottom = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < 80; i++) {
      // Falling stream below
      arr.push({
        cx: 195 + (Math.random() - 0.5) * 50,
        cy: 340 + Math.random() * 100,
        r: 1.5 + Math.random() * 2.5,
        d: Math.random() * 5,
      });
    }
    return arr;
  }, []);

  return (
    <div className="acs-art">
      <svg viewBox="0 0 400 480" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="dot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#bff5fc" stopOpacity="1" />
            <stop offset="60%" stopColor="#3ec7d9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3ec7d9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3ec7d9" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#4a7ec7" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Top swirl ring */}
        <ellipse cx="200" cy="110" rx="100" ry="32" fill="none" stroke="url(#cone)" strokeWidth="1" opacity="0.55" />
        <ellipse cx="200" cy="110" rx="80"  ry="25" fill="none" stroke="url(#cone)" strokeWidth="0.7" opacity="0.35" />

        {/* Funnel cone — radial line guides */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * Math.PI * 2;
          const x1 = 200 + Math.cos(angle) * 100;
          const y1 = 110 + Math.sin(angle) * 32;
          const x2 = 200 + Math.cos(angle) * 18;
          const y2 = 320;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                       stroke="url(#cone)" strokeWidth="0.6" opacity="0.30" />;
        })}

        {/* Top swirl dots */}
        {top.map((p, i) => (
          <circle key={"t"+i} cx={p.cx} cy={p.cy} r={p.r} fill="url(#dot)">
            <animate attributeName="opacity" values="0.4;1;0.4" dur={(2.4 + p.d) + "s"} repeatCount="indefinite" />
          </circle>
        ))}

        {/* Funnel mid dots */}
        {mid.map((p, i) => (
          <circle key={"m"+i} cx={p.cx} cy={p.cy} r={p.r} fill="url(#dot)">
            <animate attributeName="opacity" values="0.3;1;0.3" dur={(1.8 + p.d) + "s"} repeatCount="indefinite" />
          </circle>
        ))}

        {/* Falling stream */}
        {bottom.map((p, i) => (
          <circle key={"b"+i} cx={p.cx} cy={p.cy} r={p.r} fill="url(#dot)">
            <animate attributeName="cy" values={`${p.cy};${p.cy + 80}`} dur={(2.5 + p.d) + "s"} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;0" dur={(2.5 + p.d) + "s"} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    </div>
  );
}

window.FunnelArt = FunnelArt;
