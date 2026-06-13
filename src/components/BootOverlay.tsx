"use client";

import { useEffect, useState } from "react";

const LINES = [
  "[ 0.000 ] console.init  — operator terminal",
  "[ 0.014 ] mount /subsystems ......... OK",
  "[ 0.061 ] ros2 daemon ............... ONLINE",
  "[ 0.092 ] nav2 + slam_toolbox ....... READY",
  "[ 0.140 ] vision/yolo ............... 8-12 FPS",
  "[ 0.183 ] wakeword 'hey mimi' ....... ARMED",
  "[ 0.211 ] iot/safety flame+gas ...... NOMINAL",
  "[ 0.250 ] loading operator profile .. S. HEDHLI",
];

/** One orchestrated page-load moment: a subsystem boot log that wipes away to
 *  reveal the console. StrictMode-safe, and backed by a pure-CSS failsafe that
 *  fades the overlay out even if JS stalls — so it can never trap the page. */
export default function BootOverlay() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const seen =
      typeof sessionStorage !== "undefined" &&
      sessionStorage.getItem("booted") === "1";

    if (reduce || seen) {
      setDone(true);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    LINES.forEach((_, i) => {
      timers.push(setTimeout(() => setCount(i + 1), 90 + i * 115));
    });
    const finish = setTimeout(() => {
      try {
        sessionStorage.setItem("booted", "1");
      } catch {}
      setDone(true);
    }, 90 + LINES.length * 115 + 480);
    timers.push(finish);

    return () => timers.forEach(clearTimeout);
  }, []);

  if (done) return null;

  return (
    <div
      className="boot-overlay fixed inset-0 z-[100] flex items-center justify-center bg-void px-6"
      aria-hidden="true"
    >
      <div className="w-full max-w-xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="dot" />
          <span className="label !text-amber">SYSTEM BOOT</span>
        </div>
        <div className="font-mono text-[0.78rem] leading-7 text-muted">
          {LINES.slice(0, count).map((l, i) => {
            const m = l.match(/(OK|ONLINE|READY|ARMED|NOMINAL|S\. HEDHLI|8-12 FPS)/);
            const tag = m ? m[0] : "";
            const ok = /OK|ONLINE|READY|ARMED|NOMINAL/.test(tag);
            return (
              <div key={i} className="whitespace-pre-wrap">
                <span className="text-faint">{tag ? l.replace(tag, "") : l}</span>
                {tag && <span className={ok ? "text-ok" : "text-amber"}>{tag}</span>}
              </div>
            );
          })}
          {count < LINES.length && <span className="caret text-amber" />}
        </div>
      </div>

      {/* CSS failsafe: regardless of JS, fade the overlay away after ~2.4s and
          stop it intercepting input, so the site is always reachable. */}
      <style>{`
        .boot-overlay {
          animation: boot-failsafe 0.4s ease forwards 2.4s;
        }
        @keyframes boot-failsafe {
          to { opacity: 0; visibility: hidden; pointer-events: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .boot-overlay { animation: none; opacity: 0; visibility: hidden; pointer-events: none; }
        }
      `}</style>
    </div>
  );
}
