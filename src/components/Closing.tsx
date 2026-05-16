"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";
import { closing } from "@/content/layers";

export default function Closing() {
  const { lang } = useLang();
  const isZh = lang === "zh";

  return (
    <section
      id="closing"
      className="relative min-h-[100vh] flex items-center justify-center px-6 py-32"
    >
      {/* expanding rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3, 4, 5, 6].map((r) => (
          <motion.div
            key={r}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{
              scale: [0, 1.4 + r * 0.4],
              opacity: [0.5, 0],
            }}
            transition={{
              duration: 7,
              delay: r * 0.6,
              repeat: Infinity,
              ease: "easeOut",
            }}
            viewport={{ once: false }}
            className="absolute rounded-full border border-deepblue-200"
            style={{
              width: `${200 + r * 80}px`,
              height: `${200 + r * 80}px`,
              borderColor: "rgba(170, 178, 196, 0.18)",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
          className="font-mono text-[11px] tracking-widestest uppercase text-silver-400 mb-6"
        >
          {isZh ? closing.eyebrow.zh : closing.eyebrow.en}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, delay: 0.15 }}
          className="font-display text-4xl md:text-6xl leading-tight silver-edge mb-12"
          style={isZh ? { fontFamily: "var(--font-han)", letterSpacing: "0.04em" } : { letterSpacing: "0.04em" }}
        >
          {isZh ? closing.title.zh : closing.title.en}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="text-lg md:text-xl text-silver-300 leading-relaxed mb-16 max-w-3xl mx-auto"
          style={isZh ? { fontFamily: "var(--font-han)" } : undefined}
        >
          {isZh ? closing.body.zh : closing.body.en}
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.6, delay: 0.7 }}
          className="glass rounded-md px-10 py-10 max-w-2xl mx-auto"
        >
          <div
            className="font-display text-xl md:text-2xl shimmer mb-4"
            style={{ letterSpacing: "0.03em" }}
          >
            “{closing.quote.en}”
          </div>
          <div
            className="text-base md:text-lg text-silver-200"
            style={{ fontFamily: "var(--font-han)" }}
          >
            “{closing.quote.zh}”
          </div>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="mt-16 font-mono text-[10px] tracking-widestest uppercase text-silver-500"
        >
          {isZh ? closing.sign.zh : closing.sign.en}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="mt-6 flex items-center justify-center gap-4 text-[11px] tracking-widerer uppercase font-mono text-silver-400"
        >
          <a href="https://psyverse.fun" className="hover:text-silver-100 transition-colors">
            psyverse.fun
          </a>
          <span className="opacity-30">·</span>
          <a
            href="https://psyverse.fun/atlas.html"
            className="hover:text-silver-100 transition-colors"
          >
            atlas
          </a>
        </motion.div>
      </div>
    </section>
  );
}
