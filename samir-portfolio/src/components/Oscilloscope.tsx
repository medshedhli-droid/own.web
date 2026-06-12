"use client";

import { useEffect, useRef } from "react";

/** Ambient telemetry trace behind the hero — a slow scrolling oscilloscope
 *  waveform on canvas. Pauses entirely under reduced-motion. */
export default function Oscilloscope() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(255,178,62,0.5)";
      ctx.beginPath();
      const mid = h / 2;
      for (let x = 0; x <= w; x += 4) {
        const k = x / w;
        // composite of a few sensor-like signals
        const y =
          mid +
          Math.sin(x * 0.018 + t) * 18 * Math.sin(k * Math.PI) +
          Math.sin(x * 0.05 + t * 1.7) * 6 +
          (Math.sin(x * 0.4 + t * 6) > 0.93 ? -14 : 0); // occasional spike
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      t += 0.03;
      raf = requestAnimationFrame(draw);
    };

    if (reduce) {
      // single static frame
      t = 1;
      draw();
      cancelAnimationFrame(raf);
    } else {
      draw();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full opacity-50"
    />
  );
}
