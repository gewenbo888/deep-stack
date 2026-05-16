"use client";

import { useLang } from "./LanguageProvider";
import { layers } from "@/content/layers";
import { useEffect, useState } from "react";

export default function Nav() {
  const { lang, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...layers.map((l) => l.id), "closing"];
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { threshold: 0.4 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "opacity-100" : "opacity-90"
        }`}
      >
        <a href="#hero" className="flex items-baseline gap-3 group">
          <span className="font-display text-xl tracking-widerer silver-edge">
            DEEP
          </span>
          <span className="text-[10px] tracking-widestest uppercase text-silver-400 hidden sm:inline">
            {lang === "en" ? "The Stack" : "层次之栈"}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1 text-[11px] tracking-widerer uppercase text-silver-300">
          {layers.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`px-2.5 py-1.5 rounded transition-colors hover:text-silver-100 ${
                active === l.id ? "text-silver-100" : ""
              }`}
            >
              <span className="text-silver-500 mr-1.5">{l.index}</span>
              {lang === "en" ? l.english.en : l.han}
            </a>
          ))}
        </nav>

        <button
          onClick={toggle}
          className="text-[11px] tracking-widerer uppercase glass px-3 py-1.5 rounded-full hover:text-silver-100 transition-colors"
          aria-label="Toggle language"
        >
          <span className={lang === "en" ? "text-silver-100" : "text-silver-500"}>EN</span>
          <span className="text-silver-500 mx-1.5">/</span>
          <span className={lang === "zh" ? "text-silver-100" : "text-silver-500"} style={{ fontFamily: "var(--font-han)" }}>中</span>
        </button>
      </div>
    </header>
  );
}
