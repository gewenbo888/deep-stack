"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";
import { intro } from "@/content/layers";

export default function Hero() {
  const { lang } = useLang();
  const isZh = lang === "zh";

  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex flex-col items-center justify-center px-6 pt-24 pb-16"
    >
      <motion.div
        initial={{ opacity: 0, letterSpacing: "0.6em" }}
        animate={{ opacity: 1, letterSpacing: "0.3em" }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-[18vw] md:text-[12vw] lg:text-[10rem] leading-none silver-edge text-glow text-center"
        style={{ letterSpacing: "0.3em", paddingLeft: "0.3em" }}
      >
        DEEP
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 1.2, ease: "easeOut" }}
        className="mt-6 text-center max-w-3xl"
      >
        <div className="text-[11px] md:text-xs tracking-widestest uppercase text-silver-400 mb-5">
          {isZh ? "人类能力演化的七重深度" : "The Seven Layers of Human Capability Evolution"}
        </div>
        <div
          className="text-base md:text-lg text-silver-200 leading-relaxed"
          style={isZh ? { fontFamily: "var(--font-han)", letterSpacing: "0.04em" } : undefined}
        >
          {isZh ? intro.meta.zh : intro.meta.en}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 1 }}
        className="mt-16 flex flex-col items-center gap-3"
      >
        <div className="font-mono text-[10px] tracking-widestest uppercase text-silver-400">
          {isZh ? intro.scroll.zh : intro.scroll.en}
        </div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-silver-400 to-transparent"
        />
      </motion.div>

      {/* tier glyph row — the seven layers as an icon strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 1.4 }}
        className="absolute bottom-10 left-0 right-0 flex items-center justify-center gap-3 md:gap-6 font-mono text-[10px] md:text-[11px] tracking-widerer uppercase text-silver-500"
      >
        <span>01 Learning</span>
        <span className="opacity-40">/</span>
        <span>02 Computation</span>
        <span className="opacity-40">/</span>
        <span>03 Thinking</span>
        <span className="opacity-40">/</span>
        <span>04 Exploration</span>
        <span className="opacity-40 hidden md:inline">/</span>
        <span className="hidden md:inline">05 Action</span>
        <span className="opacity-40 hidden md:inline">/</span>
        <span className="hidden md:inline">06 Creation</span>
        <span className="opacity-40 hidden md:inline">/</span>
        <span className="hidden md:inline">07 Leadership</span>
      </motion.div>
    </section>
  );
}
