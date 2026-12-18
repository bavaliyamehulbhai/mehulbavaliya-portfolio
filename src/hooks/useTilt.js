import { useRef } from "react";

/**
 * Lightweight mouse-driven 3D tilt effect, no external library.
 * Attach the returned ref to the element you want to tilt.
 *
 * @param {Object} options
 * @param {number} options.max - max tilt rotation in degrees
 * @param {number} options.scale - hover scale factor
 * @param {number} options.glare - if true, adds a moving glare highlight via CSS vars
 */
export function useTilt({ max = 10, scale = 1.03, glare = false } = {}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * max * 2;
    const rotateX = (0.5 - y) * max * 2;

    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;

    if (glare) {
      el.style.setProperty("--glare-x", `${x * 100}%`);
      el.style.setProperty("--glare-y", `${y * 100}%`);
      el.style.setProperty("--glare-opacity", "1");
    }
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;

    el.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";

    if (glare) {
      el.style.setProperty("--glare-opacity", "0");
    }
  };

  return {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  };
}

export default useTilt;
