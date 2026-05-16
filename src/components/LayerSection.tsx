"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";
import type { Layer } from "@/content/layers";
import Glyph from "./Glyph";

export default function LayerSection({ layer, idx }: { layer: Layer; idx: number }) {
  const { lang } = useLang();
  const isZh = lang === "zh";
  const flipped = idx % 2 === 1;

  return (
    <section
      id={layer.id}
      className="relative min-h-[100vh] flex items-center px-6 py-28"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* TEXT BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}
        >
          <div className="flex items-baseline gap-4 mb-5">
            <span
              className="font-mono text-xs tracking-widestest uppercase text-silver-400"
              style={{ color: layer.accent, opacity: 0.85 }}
            >
              {layer.index}
            </span>
            <div className="hairline flex-1 max-w-[180px]" />
            <span className="font-mono text-[10px] tracking-widerer uppercase text-silver-400">
              {isZh ? layer.english.zh : layer.english.en}
            </span>
          </div>

          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-3 silver-edge">
            {layer.name}
          </h2>
          <div
            className="text-3xl md:text-4xl text-silver-200 mb-8 tracking-wide"
            style={{ fontFamily: "var(--font-han)" }}
          >
            {layer.han}
          </div>

          <p
            className="text-lg md:text-xl text-silver-100 leading-relaxed mb-3 max-w-2xl"
            style={isZh ? { fontFamily: "var(--font-han)", letterSpacing: "0.03em" } : undefined}
          >
            {isZh ? layer.tagline.zh : layer.tagline.en}
          </p>
          <p
            className="text-base text-silver-300 leading-relaxed mb-10 max-w-2xl"
            style={isZh ? { fontFamily: "var(--font-han)", letterSpacing: "0.03em" } : undefined}
          >
            {isZh ? layer.body.zh : layer.body.en}
          </p>

          {/* themes */}
          <div className="flex flex-wrap gap-2 mb-10 max-w-2xl">
            {layer.themes.map((th, i) => (
              <span
                key={i}
                className="font-mono text-[10px] tracking-widerer uppercase px-2.5 py-1 rounded-full border border-silver-500/30 text-silver-300"
                style={{ borderColor: `${layer.accent}40`, color: "#dde2ee" }}
              >
                {isZh ? th.zh : th.en}
              </span>
            ))}
          </div>

          {/* insight callout */}
          <div className="glass rounded-md p-5 max-w-2xl">
            <div
              className="font-mono text-[10px] tracking-widestest uppercase mb-2"
              style={{ color: layer.accent }}
            >
              {isZh ? "本层心要" : "Key Insight"}
            </div>
            <div
              className="text-lg md:text-xl text-silver-100 leading-snug"
              style={isZh ? { fontFamily: "var(--font-han)" } : { fontFamily: "var(--font-display)", letterSpacing: "0.02em" }}
            >
              {isZh ? `“${layer.insight.zh}”` : `“${layer.insight.en}”`}
            </div>
          </div>
        </motion.div>

        {/* VISUAL BLOCK */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, delay: 0.15, ease: "easeOut" }}
          className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}
        >
          <div className="relative aspect-[5/4] glass rounded-md overflow-hidden noise drift">
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${layer.accent}26 0%, transparent 65%)`,
              }}
            />
            <div className="relative w-full h-full">
              <Glyph kind={layer.glyph} accent={layer.accent} />
            </div>
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-widerer uppercase text-silver-400">
              <span style={{ color: layer.accent }}>{layer.index} · {layer.name}</span>
              <span>{isZh ? layer.english.zh : layer.english.en}</span>
            </div>
            <div className="absolute bottom-3 left-3 right-3">
              <div
                className="text-xs md:text-sm text-silver-300 leading-snug"
                style={isZh ? { fontFamily: "var(--font-han)" } : undefined}
              >
                {isZh ? layer.artifact.zh : layer.artifact.en}
              </div>
            </div>
          </div>

          {/* visual list */}
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-[10px] tracking-widerer uppercase text-silver-500">
            {layer.visuals.map((v, i) => (
              <div key={i} className="flex items-center gap-2">
                <span style={{ color: layer.accent, opacity: 0.7 }}>◆</span>
                <span>{isZh ? v.zh : v.en}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
