import { useEffect, useState } from "react";

export default function BackgroundParticles() {
  // small mouse parallax (optional)
  const [pos, setPos] = useState({ x: 50, y: 40 });

  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setPos({ x, y });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      className="bgFx"
      style={{
        "--mx": `${pos.x}%`,
        "--my": `${pos.y}%`,
      }}
      aria-hidden="true"
    >
      <div className="bgFx__mesh" />
      <div className="bgFx__blob bgFx__blob--1" />
      <div className="bgFx__blob bgFx__blob--2" />
      <div className="bgFx__blob bgFx__blob--3" />
      <div className="bgFx__noise" />
      <div className="bgFx__vignette" />
    </div>
  );
}
