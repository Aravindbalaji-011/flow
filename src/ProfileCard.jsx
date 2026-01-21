import { useEffect, useMemo, useRef, useState } from "react";

export default function ProfileCard({
  name = "Your Name",
  title = "Software Engineer",
  handle = "yourhandle",
  status = "Online",
  contactText = "Contact Me",
  avatarUrl = "",
  showUserInfo = true,
  enableTilt = true,
  enableMobileTilt = false,
  onContactClick,
  showIcon = true,
  showBehindGlow = true,
  behindGlowColor = "rgba(255,255,255,0.18)",
  customInnerGradient = "",
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const canTilt = useMemo(() => {
    if (!enableTilt) return false;
    if (typeof window === "undefined") return false;
    const isMobile = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    return enableMobileTilt ? true : !isMobile;
  }, [enableTilt, enableMobileTilt]);

  useEffect(() => {
    if (!canTilt) return;

    const el = cardRef.current;
    if (!el) return;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const px = x / rect.width;  // 0..1
      const py = y / rect.height; // 0..1

      const max = 10; // tilt strength
      const ry = (px - 0.5) * max * 2;
      const rx = -(py - 0.5) * max * 2;

      setTilt({ rx, ry });
    };

    const handleLeave = () => setTilt({ rx: 0, ry: 0 });

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [canTilt]);

  const style = {
    "--rx": `${tilt.rx}deg`,
    "--ry": `${tilt.ry}deg`,
    "--behindGlow": behindGlowColor,
    "--innerGradient": customInnerGradient || "",
  };

  return (
    <div className="pcWrap">
      {showBehindGlow ? <div className="pcGlow" style={style} aria-hidden="true" /> : null}

      <div
        ref={cardRef}
        className={`pcCard ${canTilt ? "pcTilt" : ""}`}
        style={style}
      >
        <div className="pcTop">
          <div className="pcAvatar">
            {avatarUrl ? (
              <img src={avatarUrl} alt={`${name} avatar`} />
            ) : (
              <div className="pcAvatarFallback" aria-hidden="true">
                {name
                  .split(" ")
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((w) => w[0]?.toUpperCase())
                  .join("")}
              </div>
            )}
          </div>

          <div className="pcMeta">
            <div className="pcNameRow">
              <h3 className="pcName">{name}</h3>
              {showIcon ? <span className="pcVerified" title="Verified">●</span> : null}
            </div>
            <div className="pcTitle">{title}</div>
            <div className="pcHandle">@{handle}</div>
          </div>
        </div>

        {showUserInfo ? (
          <div className="pcInfo">
            <div className="pcStatus">
              <span className="pcDot" />
              <span>{status}</span>
            </div>
            <div className="pcPill">Open to work</div>
          </div>
        ) : (
          <div className="pcInfo">
            <div className="pcStatus">
              <span className="pcDot" />
              <span>{status}</span>
            </div>
          </div>
        )}

        <button
          type="button"
          className="pcBtn"
          onClick={onContactClick}
        >
          {contactText}
        </button>
      </div>
    </div>
  );
}
