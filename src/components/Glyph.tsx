"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import type { Layer } from "@/content/layers";

type Props = { kind: Layer["glyph"]; accent: string };

export default function Glyph({ kind, accent }: Props) {
  switch (kind) {
    case "graph":
      return <GraphGlyph accent={accent} />;
    case "matrix":
      return <MatrixGlyph accent={accent} />;
    case "tree":
      return <TreeGlyph accent={accent} />;
    case "compass":
      return <CompassGlyph accent={accent} />;
    case "pipeline":
      return <PipelineGlyph accent={accent} />;
    case "grid":
      return <GridGlyph accent={accent} />;
    case "network":
      return <NetworkGlyph accent={accent} />;
  }
}

function seeded(n: number) {
  let s = n;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function GraphGlyph({ accent }: { accent: string }) {
  const rng = seeded(11);
  const nodes = useMemo(
    () =>
      Array.from({ length: 22 }).map(() => ({
        x: rng() * 380 + 10,
        y: rng() * 320 + 10,
        r: rng() * 2.5 + 1.6,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const edges = useMemo(() => {
    const e: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      let best = -1, dist = Infinity;
      for (let j = 0; j < nodes.length; j++) {
        if (j === i) continue;
        const b = nodes[j];
        const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
        if (d < dist) { dist = d; best = j; }
      }
      if (best >= 0) e.push([i, best]);
      if (i % 3 === 0) {
        const j = (i + 5) % nodes.length;
        e.push([i, j]);
      }
    }
    return e;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <svg viewBox="0 0 400 340" className="w-full h-full">
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke={accent}
          strokeOpacity={0.28}
          strokeWidth={0.7}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay: i * 0.02 }}
          viewport={{ once: true, margin: "-100px" }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.r}
          fill={accent}
          fillOpacity={0.6}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 + i * 0.03 }}
          viewport={{ once: true }}
        />
      ))}
      <text x="14" y="328" className="font-mono" fontSize="9" fill="#aab2c4" opacity="0.5">
        KNOWLEDGE GRAPH · n=22
      </text>
    </svg>
  );
}

function MatrixGlyph({ accent }: { accent: string }) {
  const rows = 14, cols = 22;
  const rng = seeded(99);
  const cells = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < rows * cols; i++) arr.push(rng());
    return arr;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <svg viewBox="0 0 400 340" className="w-full h-full">
      {cells.map((v, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const x = 14 + c * 17;
        const y = 24 + r * 21;
        return (
          <motion.rect
            key={i}
            x={x}
            y={y}
            width={13}
            height={17}
            fill={accent}
            fillOpacity={v * 0.35 + 0.04}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: (r + c) * 0.015 }}
            viewport={{ once: true, margin: "-100px" }}
          />
        );
      })}
      {/* an equation overlay */}
      <text x="14" y="330" className="font-mono" fontSize="10" fill="#dde2ee" opacity="0.7">
        ∑ᵢ pᵢ log pᵢ = −H(X)    ⟹    civilization = min surprise
      </text>
    </svg>
  );
}

function TreeGlyph({ accent }: { accent: string }) {
  type Branch = { x1: number; y1: number; x2: number; y2: number; d: number };
  const branches = useMemo(() => {
    const out: Branch[] = [];
    function grow(x: number, y: number, angle: number, len: number, depth: number) {
      if (depth > 6 || len < 6) return;
      const x2 = x + Math.cos(angle) * len;
      const y2 = y + Math.sin(angle) * len;
      out.push({ x1: x, y1: y, x2, y2, d: depth });
      const spread = 0.42 + (depth % 2) * 0.05;
      grow(x2, y2, angle - spread, len * 0.74, depth + 1);
      grow(x2, y2, angle + spread, len * 0.74, depth + 1);
    }
    grow(200, 330, -Math.PI / 2, 70, 0);
    return out;
  }, []);
  return (
    <svg viewBox="0 0 400 340" className="w-full h-full">
      {branches.map((b, i) => (
        <motion.line
          key={i}
          x1={b.x1}
          y1={b.y1}
          x2={b.x2}
          y2={b.y2}
          stroke={accent}
          strokeOpacity={0.6 - b.d * 0.08}
          strokeWidth={Math.max(0.5, 2.4 - b.d * 0.36)}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: b.d * 0.18 + i * 0.01 }}
          viewport={{ once: true, margin: "-100px" }}
        />
      ))}
      <text x="14" y="20" className="font-mono" fontSize="9" fill="#aab2c4" opacity="0.5">
        DECISION TREE · depth 6
      </text>
    </svg>
  );
}

function CompassGlyph({ accent }: { accent: string }) {
  const rings = [40, 70, 100, 140];
  const rng = seeded(7);
  const stars = useMemo(
    () =>
      Array.from({ length: 38 }).map(() => ({
        x: rng() * 380 + 10,
        y: rng() * 320 + 10,
        r: rng() * 1.3 + 0.5,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  return (
    <svg viewBox="0 0 400 340" className="w-full h-full">
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#aab2c4" opacity={0.5} />
      ))}
      {rings.map((r, i) => (
        <motion.circle
          key={i}
          cx={200}
          cy={170}
          r={r}
          fill="none"
          stroke={accent}
          strokeOpacity={0.4 - i * 0.07}
          strokeWidth={0.7}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1.2, delay: i * 0.18 }}
          viewport={{ once: true }}
          style={{ transformOrigin: "200px 170px" }}
        />
      ))}
      <motion.line
        x1={200} y1={170} x2={200} y2={30}
        stroke={accent} strokeWidth={1} strokeOpacity={0.8}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        viewport={{ once: true }}
      />
      <motion.polygon
        points="200,30 196,42 204,42"
        fill={accent}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        viewport={{ once: true }}
      />
      <circle cx={200} cy={170} r={3} fill={accent} />
      <text x="14" y="328" className="font-mono" fontSize="9" fill="#aab2c4" opacity="0.5">
        FRONTIER · bearing N
      </text>
    </svg>
  );
}

function PipelineGlyph({ accent }: { accent: string }) {
  const stages = [
    { x: 30, label: "OBSERVE" },
    { x: 115, label: "DECIDE" },
    { x: 200, label: "ACT" },
    { x: 285, label: "SETTLE" },
  ];
  return (
    <svg viewBox="0 0 400 340" className="w-full h-full">
      {stages.map((s, i) => (
        <g key={i}>
          <motion.rect
            x={s.x}
            y={140}
            width={70}
            height={60}
            fill="none"
            stroke={accent}
            strokeOpacity={0.5}
            strokeWidth={0.8}
            initial={{ opacity: 0, y: 160 }}
            whileInView={{ opacity: 1, y: 140 }}
            transition={{ duration: 0.5, delay: i * 0.18 }}
            viewport={{ once: true }}
          />
          <text x={s.x + 35} y={175} textAnchor="middle" fill={accent} className="font-mono" fontSize="10" opacity="0.95">
            {s.label}
          </text>
          {i < stages.length - 1 && (
            <motion.line
              x1={s.x + 70}
              y1={170}
              x2={s.x + 85}
              y2={170}
              stroke={accent}
              strokeWidth={0.8}
              strokeOpacity={0.7}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: i * 0.18 + 0.2 }}
              viewport={{ once: true }}
            />
          )}
        </g>
      ))}
      {/* particles flowing */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.circle
          key={i}
          cx={30}
          cy={170}
          r={1.6}
          fill={accent}
          initial={{ x: 0, opacity: 0 }}
          animate={{ x: [0, 325], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 4,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
      <text x="14" y="328" className="font-mono" fontSize="9" fill="#aab2c4" opacity="0.5">
        EXECUTION PIPELINE · OODA
      </text>
    </svg>
  );
}

function GridGlyph({ accent }: { accent: string }) {
  const cols = 7;
  const rows = 5;
  const rng = seeded(31);
  const cells = useMemo(
    () =>
      Array.from({ length: cols * rows }).map(() => ({
        v: rng(),
        spawn: rng(),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  return (
    <svg viewBox="0 0 400 340" className="w-full h-full">
      {cells.map((c, i) => {
        const r = Math.floor(i / cols);
        const col = i % cols;
        const x = 30 + col * 50;
        const y = 30 + r * 50;
        return (
          <motion.g key={i}>
            <motion.rect
              x={x}
              y={y}
              width={42}
              height={42}
              fill={accent}
              fillOpacity={c.v * 0.25 + 0.03}
              stroke={accent}
              strokeOpacity={0.4}
              strokeWidth={0.6}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: c.spawn * 1.2 }}
              viewport={{ once: true }}
              style={{ transformOrigin: `${x + 21}px ${y + 21}px` }}
            />
            {c.v > 0.7 && (
              <circle cx={x + 21} cy={y + 21} r={3} fill={accent} />
            )}
          </motion.g>
        );
      })}
      <text x="14" y="328" className="font-mono" fontSize="9" fill="#aab2c4" opacity="0.5">
        GENERATIVE LATTICE · n={cols * rows}
      </text>
    </svg>
  );
}

function NetworkGlyph({ accent }: { accent: string }) {
  const nodes = useMemo(() => {
    const out: { x: number; y: number; hub?: boolean }[] = [];
    out.push({ x: 200, y: 170, hub: true });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      out.push({ x: 200 + Math.cos(a) * 75, y: 170 + Math.sin(a) * 75 });
    }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      out.push({ x: 200 + Math.cos(a) * 140, y: 170 + Math.sin(a) * 110 });
    }
    return out;
  }, []);

  return (
    <svg viewBox="0 0 400 340" className="w-full h-full">
      {nodes.slice(1, 9).map((n, i) => (
        <motion.line
          key={`a-${i}`}
          x1={200} y1={170} x2={n.x} y2={n.y}
          stroke={accent}
          strokeOpacity={0.45}
          strokeWidth={0.7}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: i * 0.08 }}
          viewport={{ once: true }}
        />
      ))}
      {nodes.slice(9).map((n, i) => {
        const parent = nodes[1 + (i % 8)];
        return (
          <motion.line
            key={`b-${i}`}
            x1={parent.x} y1={parent.y} x2={n.x} y2={n.y}
            stroke={accent}
            strokeOpacity={0.22}
            strokeWidth={0.5}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.7 + i * 0.04 }}
            viewport={{ once: true }}
          />
        );
      })}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={n.hub ? 6 : i < 9 ? 3.4 : 2}
          fill={accent}
          fillOpacity={n.hub ? 1 : 0.7}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 + i * 0.02 }}
          viewport={{ once: true }}
        />
      ))}
      <text x="14" y="328" className="font-mono" fontSize="9" fill="#aab2c4" opacity="0.5">
        GOVERNANCE NETWORK · 1 hub · 8 nodes · 16 edges
      </text>
    </svg>
  );
}
