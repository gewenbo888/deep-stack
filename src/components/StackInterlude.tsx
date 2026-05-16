"use client";

import { motion } from "framer-motion";
import { useLang } from "./LanguageProvider";
import { stack, layers } from "@/content/layers";

export default function StackInterlude() {
  const { lang } = useLang();
  const isZh = lang === "zh";

  return (
    <section className="relative py-32 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <div className="font-mono text-[10px] tracking-widestest uppercase text-silver-400 mb-3">
            {isZh ? "层次之栈" : "The Stack"}
          </div>
          <h3
            className="font-display text-4xl md:text-5xl silver-edge mb-6"
            style={isZh ? { fontFamily: "var(--font-han)" } : undefined}
          >
            {isZh ? stack.title.zh : stack.title.en}
          </h3>
          <p
            className="max-w-2xl mx-auto text-silver-300 text-lg leading-relaxed"
            style={isZh ? { fontFamily: "var(--font-han)" } : undefined}
          >
            {isZh ? stack.body.zh : stack.body.en}
          </p>
        </motion.div>

        {/* stacked layers diagram */}
        <div className="relative mx-auto max-w-3xl">
          {layers.map((l, i) => (
            <motion.a
              key={l.id}
              href={`#${l.id}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="block relative mb-3 group"
            >
              <div
                className="glass rounded px-5 py-4 flex items-center gap-5 transition-all duration-500 hover:translate-x-1"
                style={{
                  borderLeft: `2px solid ${l.accent}`,
                  background: `linear-gradient(90deg, ${l.accent}12 0%, rgba(8,12,28,0.55) 60%)`,
                }}
              >
                <span
                  className="font-mono text-xs tracking-widerer uppercase"
                  style={{ color: l.accent }}
                >
                  {l.index}
                </span>
                <span className="font-display text-xl tracking-wide text-silver-100">
                  {l.name}
                </span>
                <span
                  className="text-silver-300 text-lg"
                  style={{ fontFamily: "var(--font-han)" }}
                >
                  {l.han}
                </span>
                <span className="flex-1 hairline opacity-30" />
                <span className="font-mono text-[10px] tracking-widerer uppercase text-silver-400 hidden md:inline">
                  {isZh ? l.english.zh : l.english.en}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
