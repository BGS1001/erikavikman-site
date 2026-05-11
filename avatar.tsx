import { useEffect, useState } from "react";

/**
 * A controlled stage-light that follows the cursor — soft cherry-red glow,
 * eased toward the pointer. Hidden on touch devices.
 */
export function Spotlight() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [target, setTarget] = useState({ x: -1000, y: -1000 });
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    const t = window.matchMedia("(hover: none)").matches;
    setTouch(t);
    if (t) return;
    const onMove = (e: PointerEvent) =>
      setTarget({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    if (touch) return;
    let raf = 0;
    const tick = () => {
      setPos((p) => ({
        x: p.x + (target.x - p.x) * 0.08,
        y: p.y + (target.y - p.y) * 0.08,
      }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, touch]);

  if (touch) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] mix-blend-screen"
      style={{
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, oklch(0.46 0.18 22 / 0.18), transparent 65%)`,
      }}
    />
  );
}
