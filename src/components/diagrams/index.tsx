"use client"

import { motion } from "framer-motion"

// ── Animated Neural Network Diagram ──
export function NeuralNetworkDiagram() {
  const layers = [
    { nodes: 3, label: "Input", x: 60 },
    { nodes: 4, label: "Hidden", x: 200 },
    { nodes: 4, label: "Hidden", x: 340 },
    { nodes: 2, label: "Output", x: 480 },
  ]
  const nodeColor = "fill-violet-500"
  const edgeColor = "stroke-zinc-300 dark:stroke-zinc-700"

  return (
    <svg viewBox="0 0 540 280" className="w-full h-auto">
      {/* Edges */}
      {layers.map((layer, li) =>
        li < layers.length - 1
          ? Array.from({ length: layer.nodes }).flatMap((_, ni) =>
              Array.from({ length: layers[li + 1].nodes }).map((__, mi) => (
                <motion.line
                  key={`${li}-${ni}-${mi}`}
                  x1={layer.x}
                  y1={40 + ni * (200 / (layer.nodes + 1))}
                  x2={layers[li + 1].x}
                  y2={40 + mi * (200 / (layers[li + 1].nodes + 1))}
                  className={edgeColor}
                  strokeWidth={1}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.4 }}
                  transition={{ duration: 1.2, delay: li * 0.3 + ni * 0.1 }}
                />
              ))
            )
          : null
      )}
      {/* Nodes */}
      {layers.map((layer, li) =>
        Array.from({ length: layer.nodes }).map((_, ni) => (
          <motion.circle
            key={`node-${li}-${ni}`}
            cx={layer.x}
            cy={40 + ni * (200 / (layer.nodes + 1))}
            r={12}
            className={nodeColor}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: li * 0.3 + ni * 0.15 }}
          />
        ))
      )}
      {/* Layer labels */}
      {layers.map((layer) => (
        <text key={layer.label + layer.x} x={layer.x} y={270} textAnchor="middle" className="fill-muted-foreground text-xs font-semibold">
          {layer.label}
        </text>
      ))}
    </svg>
  )
}

// ── Attention Mechanism Diagram ──
export function AttentionDiagram() {
  return (
    <svg viewBox="0 0 500 200" className="w-full h-auto">
      {/* Query, Key, Value boxes */}
      {[
        { label: "Query (Q)", x: 30, color: "fill-violet-500" },
        { label: "Key (K)", x: 190, color: "fill-indigo-500" },
        { label: "Value (V)", x: 350, color: "fill-cyan-500" },
      ].map((item, i) => (
        <motion.g key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2, duration: 0.5 }}>
          <rect x={item.x} y={30} width={120} height={50} rx={12} className={item.color} opacity={0.9} />
          <text x={item.x + 60} y={60} textAnchor="middle" className="fill-white text-sm font-bold">{item.label}</text>
        </motion.g>
      ))}
      {/* Arrows */}
      <motion.path d="M 150 55 L 190 55" className="stroke-zinc-400" strokeWidth={2} fill="none" markerEnd="url(#arrowhead)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.4 }} />
      <motion.path d="M 310 55 L 350 55" className="stroke-zinc-400" strokeWidth={2} fill="none" markerEnd="url(#arrowhead)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.4 }} />
      {/* Output */}
      <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.5 }}>
        <rect x={140} y={120} width={220} height={50} rx={12} className="fill-emerald-500" opacity={0.9} />
        <text x={250} y={150} textAnchor="middle" className="fill-white text-sm font-bold">Attention Output</text>
      </motion.g>
      <defs>
        <marker id="arrowhead" markerWidth={10} markerHeight={7} refX={10} refY={3.5} orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" className="fill-zinc-400" />
        </marker>
      </defs>
    </svg>
  )
}

// ── Transformer Block Diagram ──
export function TransformerDiagram() {
  const blocks = [
    { label: "Input Embedding", y: 0, color: "from-violet-500 to-violet-600" },
    { label: "Positional Encoding", y: 70, color: "from-indigo-500 to-indigo-600" },
    { label: "Multi-Head Attention", y: 140, color: "from-cyan-500 to-cyan-600" },
    { label: "Feed Forward Network", y: 210, color: "from-emerald-500 to-emerald-600" },
    { label: "Layer Norm + Residual", y: 280, color: "from-amber-500 to-amber-600" },
    { label: "Output Probabilities", y: 350, color: "from-rose-500 to-rose-600" },
  ]

  return (
    <svg viewBox="0 0 400 420" className="w-full h-auto max-w-sm mx-auto">
      {blocks.map((block, i) => (
        <motion.g key={block.label} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15, duration: 0.5 }}>
          <rect x={50} y={block.y} width={300} height={50} rx={12} className={`fill-gradient-${i}`} style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))" }} />
          <rect x={50} y={block.y} width={300} height={50} rx={12} fill={`url(#grad${i})`} />
          <text x={200} y={block.y + 30} textAnchor="middle" className="fill-white text-sm font-bold">{block.label}</text>
          {i < blocks.length - 1 && (
            <motion.path
              d={`M 200 ${block.y + 50} L 200 ${block.y + 70}`}
              className="stroke-zinc-300 dark:stroke-zinc-600"
              strokeWidth={2}
              fill="none"
              markerEnd="url(#arrowDown)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: i * 0.15 + 0.3, duration: 0.3 }}
            />
          )}
        </motion.g>
      ))}
      <defs>
        <marker id="arrowDown" markerWidth={8} markerHeight={8} refX={4} refY={4} orient="auto">
          <path d="M 0 0 L 4 4 L 8 0" className="stroke-zinc-400" fill="none" strokeWidth={1.5} />
        </marker>
        {blocks.map((block, i) => (
          <linearGradient key={`grad${i}`} id={`grad${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={['#8b5cf6', '#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#f43f5e'][i]} />
            <stop offset="100%" stopColor={['#7c3aed', '#4f46e5', '#0891b2', '#059669', '#d97706', '#e11d48'][i]} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  )
}

// ── Data Pipeline Diagram ──
export function DataPipelineDiagram() {
  const steps = [
    { icon: "📊", label: "Raw Data", color: "from-violet-500 to-violet-600" },
    { icon: "🧹", label: "Clean", color: "from-indigo-500 to-indigo-600" },
    { icon: "🔧", label: "Features", color: "from-cyan-500 to-cyan-600" },
    { icon: "🧠", label: "Model", color: "from-emerald-500 to-emerald-600" },
    { icon: "🚀", label: "Deploy", color: "from-amber-500 to-amber-600" },
  ]

  return (
    <div className="flex items-center justify-center gap-1 flex-wrap">
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-center gap-1">
          <motion.div
            className={`flex flex-col items-center gap-1 rounded-2xl bg-gradient-to-br ${step.color} p-3 text-white min-w-[80px]`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.15, duration: 0.4 }}
          >
            <span className="text-xl">{step.icon}</span>
            <span className="text-[10px] font-bold">{step.label}</span>
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div
              className="text-zinc-300 dark:text-zinc-600 text-lg"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 + 0.1, duration: 0.3 }}
            >
              →
            </motion.div>
          )}
        </div>
      ))}
    </div>
  )
}

// ── Bias/Fairness Visual ──
export function BiasDiagram() {
  return (
    <svg viewBox="0 0 400 180" className="w-full h-auto">
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        {/* Balanced scale */}
        <line x1={200} y1={20} x2={200} y2={100} className="stroke-zinc-400" strokeWidth={2} />
        <line x1={80} y1={100} x2={320} y2={100} className="stroke-zinc-400" strokeWidth={3} />
        {/* Left pan */}
        <rect x={60} y={105} width={80} height={40} rx={8} className="fill-violet-500" opacity={0.8} />
        <text x={100} y={130} textAnchor="middle" className="fill-white text-xs font-bold">Fairness</text>
        {/* Right pan */}
        <rect x={260} y={105} width={80} height={40} rx={8} className="fill-cyan-500" opacity={0.8} />
        <text x={300} y={130} textAnchor="middle" className="fill-white text-xs font-bold">Accuracy</text>
        {/* Fulcrum */}
        <polygon points="200,95 190,105 210,105" className="fill-amber-500" />
        {/* Label */}
        <text x={200} y={170} textAnchor="middle" className="fill-muted-foreground text-xs font-semibold">Balancing ML Model Goals</text>
      </motion.g>
    </svg>
  )
}

// ── Overfitting Visual ──
export function OverfittingDiagram() {
  return (
    <svg viewBox="0 0 400 200" className="w-full h-auto">
      {/* Axes */}
      <line x1={50} y1={170} x2={370} y2={170} className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth={1.5} />
      <line x1={50} y1={170} x2={50} y2={20} className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth={1.5} />
      <text x={210} y={195} textAnchor="middle" className="fill-muted-foreground text-xs">Model Complexity →</text>
      <text x={20} y={95} textAnchor="middle" className="fill-muted-foreground text-xs" transform="rotate(-90, 20, 95)">Error →</text>
      {/* Data points */}
      {[[80, 120], [120, 100], [160, 90], [200, 80], [240, 85], [280, 110], [320, 130]].map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={4} className="fill-violet-500" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.1 }} />
      ))}
      {/* Good fit line */}
      <motion.path d="M 70 130 Q 200 75 340 125" className="stroke-emerald-500" strokeWidth={2.5} fill="none" strokeDasharray="0" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1 }} />
      {/* Overfit line */}
      <motion.path d="M 80 120 C 100 110 110 95 120 100 C 130 105 150 88 160 90 C 170 92 190 78 200 80 C 210 82 230 90 240 85 C 250 80 270 115 280 110 C 290 105 310 135 320 130" className="stroke-rose-500" strokeWidth={2} fill="none" strokeDasharray="4 3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 1.2 }} />
      {/* Legend */}
      <line x1={280} y1={30} x2={310} y2={30} className="stroke-emerald-500" strokeWidth={2.5} />
      <text x={315} y={34} className="fill-muted-foreground text-[10px]">Good Fit</text>
      <line x1={280} y1={48} x2={310} y2={48} className="stroke-rose-500" strokeWidth={2} strokeDasharray="4 3" />
      <text x={315} y={52} className="fill-muted-foreground text-[10px]">Overfitting</text>
    </svg>
  )
}

// ── Tokenization Visual ──
export function TokenizationDiagram() {
  const words = ["AI", " is", " the", " future", " of", " testing"]
  const tokens = ["AI", " is", " the", " future", " of", " test", "ing"]
  const colors = ["bg-violet-500", "bg-indigo-500", "bg-cyan-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-purple-500"]

  return (
    <div className="space-y-4">
      <div>
        <div className="text-xs font-bold text-muted-foreground mb-2">📝 Input Text</div>
        <div className="flex flex-wrap gap-1">
          {words.map((w, i) => (
            <motion.span key={i} className="px-3 py-1.5 rounded-lg bg-muted border border-border text-sm font-mono" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              {w}
            </motion.span>
          ))}
        </div>
      </div>
      <div className="text-center text-zinc-400">↓ Tokenizer (BPE)</div>
      <div>
        <div className="text-xs font-bold text-muted-foreground mb-2">🔢 Tokens</div>
        <div className="flex flex-wrap gap-1">
          {tokens.map((t, i) => (
            <motion.span key={i} className={`px-3 py-1.5 rounded-lg ${colors[i % colors.length]} text-white text-sm font-mono font-bold`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.1 }}>
              {t}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Concept Map (generic for any lesson) ──
export function ConceptMapDiagram({ concepts }: { concepts: string[] }) {
  const center = { x: 200, y: 130 }
  const radius = 100

  return (
    <svg viewBox="0 0 400 260" className="w-full h-auto">
      {/* Center */}
      <motion.circle cx={center.x} cy={center.y} r={40} className="fill-violet-500" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }} />
      <text x={center.x} y={center.y + 4} textAnchor="middle" className="fill-white text-xs font-bold">Core</text>
      {/* Surrounding concepts */}
      {concepts.slice(0, 6).map((concept, i) => {
        const angle = (i / Math.min(concepts.length, 6)) * Math.PI * 2 - Math.PI / 2
        const x = center.x + Math.cos(angle) * radius
        const y = center.y + Math.sin(angle) * radius
        return (
          <motion.g key={concept} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}>
            <line x1={center.x} y1={center.y} x2={x} y2={y} className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth={1.5} />
            <circle cx={x} cy={y} r={28} className="fill-indigo-500" opacity={0.85} />
            <text x={x} y={y + 3} textAnchor="middle" className="fill-white text-[9px] font-bold">
              {concept.length > 12 ? concept.slice(0, 11) + "…" : concept}
            </text>
          </motion.g>
        )
      })}
    </svg>
  )
}

// ── Drift Detection Diagram ──
export function DriftDiagram() {
  return (
    <svg viewBox="0 0 400 200" className="w-full h-auto">
      {/* Timeline */}
      <line x1={40} y1={150} x2={380} y2={150} className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth={1.5} />
      <text x={210} y={185} textAnchor="middle" className="fill-muted-foreground text-xs">Time →</text>
      {/* Performance line — steady then drops */}
      <motion.path d="M 50 80 L 150 78 L 200 82 L 250 110 L 300 140 L 350 155" className="stroke-emerald-500" strokeWidth={2.5} fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }} />
      {/* Drift point */}
      <motion.circle cx={230} cy={95} r={6} className="fill-amber-500" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1 }} />
      <text x={230} y={80} textAnchor="middle" className="fill-amber-600 text-xs font-bold">⚠️ Drift Detected</text>
      {/* Baseline */}
      <line x1={50} y1={80} x2={380} y2={80} className="stroke-zinc-300 dark:stroke-zinc-600" strokeWidth={1} strokeDasharray="4 3" />
      <text x={385} y={83} className="fill-muted-foreground text-[10px]">Baseline</text>
      {/* Labels */}
      <text x={100} y={70} className="fill-emerald-600 text-[10px] font-semibold">Stable</text>
      <text x={300} y={145} className="fill-rose-600 text-[10px] font-semibold">Performance Drop</text>
    </svg>
  )
}
