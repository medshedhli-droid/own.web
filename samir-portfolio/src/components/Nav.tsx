"use client";

import { useEffect, useState } from "react";
import { nav, identity } from "@/lib/content";

export default function Nav() {
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ids = nav.map((n) => n.id);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-void/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[var(--nav-h)] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="Back to top"
        >
          <span className="dot" />
          <span className="font-mono text-xs tracking-[0.2em] text-ink transition-colors group-hover:text-amber">
            {identity.shortName}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`relative px-3 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] transition-colors ${
                  active === n.id ? "text-amber" : "text-muted hover:text-ink"
                }`}
              >
                {active === n.id && (
                  <span className="absolute left-3 top-1 text-[0.6rem] text-amber">
                    /
                  </span>
                )}
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${identity.email}`}
          className="flex items-center gap-2 border border-amber/40 px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-amber transition-colors hover:bg-amber hover:text-void sm:px-3.5 sm:text-[0.72rem]"
        >
          <span className="h-1.5 w-1.5 bg-ok" />
          Available
        </a>
      </nav>
    </header>
  );
}
