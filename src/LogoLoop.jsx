import { useMemo } from "react";

export default function LogoLoop({
  logos = [],
  speed = 100, // px/sec
  direction = "left", // "left" or "right"
  logoHeight = 56,
  gap = 48,
  hoverSpeed = 0, // 0 = pause on hover
  scaleOnHover = true,
  fadeOut = true,
  fadeOutColor = "#070707",
  ariaLabel = "Logo loop",
  useCustomRender = true, // if logos contain {node}, set true; if {src}, set false
}) {
  const dur = useMemo(() => {
    // make duration proportional to number of items
    // (simple & stable even if sizes vary)
    const baseWidth = logos.length * (logoHeight + gap);
    const px = Math.max(900, baseWidth);
    const s = px / Math.max(20, speed);
    return Math.max(6, Math.min(40, s));
  }, [logos.length, logoHeight, gap, speed]);

  const dir = direction === "right" ? "reverse" : "normal";

  return (
    <div
      className={`llWrap ${fadeOut ? "llFade" : ""} ${scaleOnHover ? "llScale" : ""}`}
      style={{
        "--llDur": `${dur}s`,
        "--llGap": `${gap}px`,
        "--llH": `${logoHeight}px`,
        "--llDir": dir,
        "--llFade": fadeOutColor,
        "--llHoverDur": hoverSpeed === 0 ? "0s" : `${Math.max(1, dur * (speed / Math.max(1, hoverSpeed)))}s`,
      }}
      aria-label={ariaLabel}
    >
      <div className="llTrack">
        <div className="llRow">
          {logos.map((l, i) => (
            <LogoItem key={`a-${i}`} item={l} logoHeight={logoHeight} useCustomRender={useCustomRender} />
          ))}
        </div>

        {/* duplicate for seamless loop */}
        <div className="llRow" aria-hidden="true">
          {logos.map((l, i) => (
            <LogoItem key={`b-${i}`} item={l} logoHeight={logoHeight} useCustomRender={useCustomRender} />
          ))}
        </div>
      </div>
    </div>
  );
}

function LogoItem({ item, logoHeight, useCustomRender }) {
  const style = { height: logoHeight, width: logoHeight, display: "grid", placeItems: "center" };

  // node-based
  if (useCustomRender && item.node) {
    return (
      <a className="llItem" href={item.href || "#"} target="_blank" rel="noreferrer" title={item.title || ""}>
        <span className="llNode" style={style}>
          {item.node}
        </span>
        {item.title ? <span className="llTitle">{item.title}</span> : null}
      </a>
    );
  }

  // image-based
  if (item.src) {
    return (
      <a className="llItem" href={item.href || "#"} target="_blank" rel="noreferrer" title={item.alt || ""}>
        <img className="llImg" src={item.src} alt={item.alt || "logo"} style={{ height: logoHeight }} />
      </a>
    );
  }

  return null;
}
