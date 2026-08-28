"use client"
import { useEffect, useRef, useState } from "react"

/* ═══════════════════════════════════════════════════
   NEURAL DIAGRAMS — Animated SVG Visuals
   Unique animated diagrams for every lesson.
   These are NOT stock images — they are live React 
   components with CSS animations.
   ═══════════════════════════════════════════════════ */

// ─── Utility: Animated counter ───
function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    let start = 0
    const duration = 1200
    const startTime = Date.now()
    const tick = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [value])
  return <>{display}{suffix}</>
}

// ─── Neural Network Diagram ───
export function NeuralNetworkDiagram() {
  const layers = [
    { label: "Input", nodes: 3, color: "#06b6d4" },
    { label: "Hidden 1", nodes: 4, color: "#818cf8" },
    { label: "Hidden 2", nodes: 4, color: "#818cf8" },
    { label: "Hidden 3", nodes: 3, color: "#818cf8" },
    { label: "Output", nodes: 2, color: "#00e4bf" },
  ]
  const w = 520, h = 300
  const layerGap = w / (layers.length + 1)

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Neural Network Architecture</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
        {/* Connections */}
        {layers.map((layer, li) => {
          if (li === 0) return null
          const prev = layers[li - 1]
          return prev.nodes > 0 ? Array.from({ length: prev.nodes }).map((_, pi) =>
            Array.from({ length: layer.nodes }).map((_, ni) => {
              const x1 = layerGap * li, y1 = (h / (prev.nodes + 1)) * (pi + 1)
              const x2 = layerGap * (li + 1), y2 = (h / (layer.nodes + 1)) * (ni + 1)
              return (
                <line key={`${li}-${pi}-${ni}`} x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="rgba(129,140,248,0.12)" strokeWidth="1"
                  style={{ animation: `fadeIn 0.6s ease ${li * 0.1 + pi * 0.02}s both` }} />
              )
            })
          ) : null
        })}
        {/* Nodes */}
        {layers.map((layer, li) =>
          Array.from({ length: layer.nodes }).map((_, ni) => {
            const cx = layerGap * (li + 1)
            const cy = (h / (layer.nodes + 1)) * (ni + 1)
            return (
              <g key={`node-${li}-${ni}`} style={{ animation: `fadeIn 0.5s ease ${li * 0.15 + ni * 0.05}s both` }}>
                <circle cx={cx} cy={cy} r="12" fill={layer.color} opacity="0.15" />
                <circle cx={cx} cy={cy} r="7" fill={layer.color} opacity="0.8" />
                <circle cx={cx} cy={cy} r="7" fill="none" stroke={layer.color} strokeWidth="1.5" opacity="0.4">
                  <animate attributeName="r" values="7;12;7" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.4;0.1;0.4" dur="3s" repeatCount="indefinite" />
                </circle>
              </g>
            )
          })
        )}
        {/* Labels */}
        {layers.map((layer, li) => (
          <text key={`label-${li}`} x={layerGap * (li + 1)} y={h - 8}
            textAnchor="middle" fontSize="9" fill="#7a7d85" fontFamily="var(--font-geist-mono)">
            {layer.label}
          </text>
        ))}
      </svg>
      <style jsx>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  )
}

// ─── Transformer Architecture Diagram ───
export function TransformerDiagram() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Transformer Architecture</div>
      <svg viewBox="0 0 500 350" className="w-full h-auto">
        {/* Input */}
        <g style={{ animation: "fadeSlideUp 0.5s ease 0s both" }}>
          <rect x="180" y="300" width="140" height="36" rx="8" fill="#06b6d4" opacity="0.15" />
          <rect x="180" y="300" width="140" height="36" rx="8" fill="none" stroke="#06b6d4" strokeWidth="1.5" />
          <text x="250" y="323" textAnchor="middle" fontSize="11" fill="#06b6d4" fontWeight="600">Input Tokens</text>
        </g>
        {/* Embeddings */}
        <g style={{ animation: "fadeSlideUp 0.5s ease 0.1s both" }}>
          <rect x="180" y="248" width="140" height="36" rx="8" fill="#818cf8" opacity="0.15" />
          <rect x="180" y="248" width="140" height="36" rx="8" fill="none" stroke="#818cf8" strokeWidth="1.5" />
          <text x="250" y="271" textAnchor="middle" fontSize="11" fill="#818cf8" fontWeight="600">+ Positional Enc</text>
          <line x1="250" y1="296" x2="250" y2="300" stroke="#7a7d85" strokeWidth="1" strokeDasharray="3,3" />
        </g>
        {/* Self-Attention */}
        <g style={{ animation: "fadeSlideUp 0.5s ease 0.2s both" }}>
          <rect x="155" y="188" width="190" height="40" rx="8" fill="#00e4bf" opacity="0.12" />
          <rect x="155" y="188" width="190" height="40" rx="8" fill="none" stroke="#00e4bf" strokeWidth="1.5" />
          <text x="250" y="213" textAnchor="middle" fontSize="11" fill="#00e4bf" fontWeight="600">Multi-Head Self-Attention</text>
          {/* Q K V labels */}
          <text x="175" y="200" fontSize="7" fill="#818cf8" fontWeight="700">Q</text>
          <text x="205" y="200" fontSize="7" fill="#818cf8" fontWeight="700">K</text>
          <text x="235" y="200" fontSize="7" fill="#818cf8" fontWeight="700">V</text>
        </g>
        {/* Add & Norm */}
        <g style={{ animation: "fadeSlideUp 0.5s ease 0.3s both" }}>
          <rect x="180" y="140" width="140" height="30" rx="6" fill="rgba(129,140,248,0.08)" />
          <rect x="180" y="140" width="140" height="30" rx="6" fill="none" stroke="rgba(129,140,248,0.3)" strokeWidth="1" />
          <text x="250" y="160" textAnchor="middle" fontSize="9" fill="#7a7d85">Add & Norm</text>
        </g>
        {/* Feed Forward */}
        <g style={{ animation: "fadeSlideUp 0.5s ease 0.4s both" }}>
          <rect x="155" y="88" width="190" height="36" rx="8" fill="#f59e0b" opacity="0.12" />
          <rect x="155" y="88" width="190" height="36" rx="8" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="250" y="111" textAnchor="middle" fontSize="11" fill="#f59e0b" fontWeight="600">Feed-Forward Network</text>
        </g>
        {/* Output */}
        <g style={{ animation: "fadeSlideUp 0.5s ease 0.5s both" }}>
          <rect x="180" y="22" width="140" height="36" rx="8" fill="#00e4bf" opacity="0.15" />
          <rect x="180" y="22" width="140" height="36" rx="8" fill="none" stroke="#00e4bf" strokeWidth="1.5" />
          <text x="250" y="45" textAnchor="middle" fontSize="11" fill="#00e4bf" fontWeight="600">Output Probabilities</text>
        </g>
        {/* Arrows */}
        {[66, 124, 170, 228, 284].map((y, i) => (
          <line key={i} x1="250" y1={y} x2="250" y2={y + 6} stroke="#7a7d85" strokeWidth="1" markerEnd="url(#arrowhead)" />
        ))}
        <defs>
          <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
            <polygon points="0 0, 6 2, 0 4" fill="#7a7d85" />
          </marker>
        </defs>
      </svg>
      <style jsx>{`
        @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}

// ─── Attention Mechanism Diagram ───
export function AttentionDiagram() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Attention: Q × K → Weights → × V</div>
      <svg viewBox="0 0 480 220" className="w-full h-auto">
        {/* Q */}
        <g style={{ animation: "popIn 0.4s ease 0s both" }}>
          <rect x="20" y="70" width="80" height="70" rx="10" fill="#818cf8" opacity="0.15" />
          <rect x="20" y="70" width="80" height="70" rx="10" fill="none" stroke="#818cf8" strokeWidth="1.5" />
          <text x="60" y="100" textAnchor="middle" fontSize="18" fill="#818cf8" fontWeight="800">Q</text>
          <text x="60" y="120" textAnchor="middle" fontSize="8" fill="#7a7d85">Query</text>
        </g>
        {/* × */}
        <text x="120" y="110" textAnchor="middle" fontSize="20" fill="#00e4bf" fontWeight="700">×</text>
        {/* K */}
        <g style={{ animation: "popIn 0.4s ease 0.1s both" }}>
          <rect x="140" y="70" width="80" height="70" rx="10" fill="#f59e0b" opacity="0.15" />
          <rect x="140" y="70" width="80" height="70" rx="10" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="180" y="100" textAnchor="middle" fontSize="18" fill="#f59e0b" fontWeight="800">K</text>
          <text x="180" y="120" textAnchor="middle" fontSize="8" fill="#7a7d85">Key</text>
        </g>
        {/* → */}
        <text x="245" y="110" textAnchor="middle" fontSize="16" fill="#7a7d85">→</text>
        {/* Softmax */}
        <g style={{ animation: "popIn 0.4s ease 0.2s both" }}>
          <rect x="265" y="75" width="70" height="60" rx="10" fill="#06b6d4" opacity="0.12" />
          <rect x="265" y="75" width="70" height="60" rx="10" fill="none" stroke="#06b6d4" strokeWidth="1.5" />
          <text x="300" y="100" textAnchor="middle" fontSize="9" fill="#06b6d4" fontWeight="700">Softmax</text>
          <text x="300" y="116" textAnchor="middle" fontSize="7" fill="#7a7d85">Weights</text>
        </g>
        {/* × V */}
        <text x="355" y="110" textAnchor="middle" fontSize="20" fill="#00e4bf" fontWeight="700">×</text>
        <g style={{ animation: "popIn 0.4s ease 0.3s both" }}>
          <rect x="375" y="70" width="80" height="70" rx="10" fill="#00e4bf" opacity="0.15" />
          <rect x="375" y="70" width="80" height="70" rx="10" fill="none" stroke="#00e4bf" strokeWidth="1.5" />
          <text x="415" y="100" textAnchor="middle" fontSize="18" fill="#00e4bf" fontWeight="800">V</text>
          <text x="415" y="120" textAnchor="middle" fontSize="8" fill="#7a7d85">Value</text>
        </g>
        {/* Formula */}
        <text x="240" y="195" textAnchor="middle" fontSize="11" fill="#7a7d85" fontFamily="var(--font-geist-mono)">
          Attention(Q,K,V) = softmax(QKᵀ/√dₖ)V
        </text>
      </svg>
      <style jsx>{`
        @keyframes popIn { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  )
}

// ─── Concept Map Diagram ───
export function ConceptMapDiagram({ concepts }: { concepts: string[] }) {
  const cx = 240, cy = 120, r = 90
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Concept Map</div>
      <svg viewBox="0 0 480 250" className="w-full h-auto">
        {/* Center circle */}
        <circle cx={cx} cy={cy} r="35" fill="#00e4bf" opacity="0.12" />
        <circle cx={cx} cy={cy} r="35" fill="none" stroke="#00e4bf" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="35" fill="none" stroke="#00e4bf" strokeWidth="1" opacity="0.3">
          <animate attributeName="r" values="35;45;35" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0.05;0.3" dur="4s" repeatCount="indefinite" />
        </circle>
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fill="#00e4bf" fontWeight="700">Core</text>
        {/* Satellite concepts */}
        {concepts.map((c, i) => {
          const angle = (i / concepts.length) * Math.PI * 2 - Math.PI / 2
          const x = cx + Math.cos(angle) * r
          const y = cy + Math.sin(angle) * r
          const colors = ["#818cf8", "#06b6d4", "#f59e0b", "#f43f5e", "#10b981", "#ec4899"]
          const color = colors[i % colors.length]
          return (
            <g key={i} style={{ animation: `popIn 0.4s ease ${i * 0.08}s both` }}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke={color} strokeWidth="1" opacity="0.3" strokeDasharray="4,4" />
              <circle cx={x} cy={y} r="28" fill={color} opacity="0.1" />
              <circle cx={x} cy={y} r="28" fill="none" stroke={color} strokeWidth="1.2" />
              <text x={x} y={y + 1} textAnchor="middle" fontSize="8" fill={color} fontWeight="600">
                {c.length > 12 ? c.slice(0, 11) + "…" : c}
              </text>
            </g>
          )
        })}
      </svg>
      <style jsx>{`
        @keyframes popIn { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  )
}

// ─── Data Pipeline Diagram ───
export function DataPipelineDiagram({ steps }: { steps?: string[] }) {
  const defaultSteps = ["Raw Data", "Clean", "Features", "Model", "Deploy"]
  const s = steps || defaultSteps
  const stepW = 72, gap = 14, startX = 20, y = 50
  const totalW = s.length * (stepW + gap) - gap
  const scale = Math.min(1, 440 / totalW)

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Data Pipeline</div>
      <svg viewBox="0 0 480 120" className="w-full h-auto">
        {s.map((step, i) => {
          const x = startX + i * (stepW + gap)
          const colors = ["#06b6d4", "#818cf8", "#f59e0b", "#00e4bf", "#10b981"]
          const color = colors[i % colors.length]
          return (
            <g key={i} style={{ animation: `slideIn 0.4s ease ${i * 0.1}s both` }}>
              <rect x={x} y={y} width={stepW} height="32" rx="8" fill={color} opacity="0.12" />
              <rect x={x} y={y} width={stepW} height="32" rx="8" fill="none" stroke={color} strokeWidth="1.2" />
              <text x={x + stepW / 2} y={y + 20} textAnchor="middle" fontSize="9" fill={color} fontWeight="600">{step}</text>
              {i < s.length - 1 && (
                <line x1={x + stepW + 2} y1={y + 16} x2={x + stepW + gap - 2} y2={y + 16}
                  stroke="#7a7d85" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
              )}
              <text x={x + stepW / 2} y={y + 50} textAnchor="middle" fontSize="7" fill="#7a7d85">{i + 1}</text>
            </g>
          )
        })}
      </svg>
      <style jsx>{`
        @keyframes slideIn { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
      `}</style>
    </div>
  )
}

// ─── Tokenization Diagram ───
export function TokenizationDiagram() {
  const text = "Hello, world!"
  const tokens = ["Hello", ",", " world", "!"]
  const colors = ["#818cf8", "#f59e0b", "#06b6d4", "#f43f5e"]
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Tokenization Process</div>
      <div className="flex flex-col items-center gap-3">
        <div className="rounded-lg bg-muted px-4 py-2 font-mono text-sm text-foreground">{text}</div>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12l7 7 7-7" stroke="#00e4bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="flex gap-2">
          {tokens.map((t, i) => (
            <div key={i} className="rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold"
              style={{
                borderColor: colors[i], color: colors[i],
                background: `${colors[i]}10`,
                animation: `popIn 0.3s ease ${i * 0.1}s both`
              }}>
              {t}
            </div>
          ))}
        </div>
        <div className="text-xs text-muted-foreground">IDs: [464, 11, 995, 0]</div>
      </div>
      <style jsx>{`
        @keyframes popIn { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  )
}

// ─── Overfitting Diagram ───
export function OverfittingDiagram() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Overfitting vs Underfitting</div>
      <svg viewBox="0 0 480 200" className="w-full h-auto">
        {/* Axes */}
        <line x1="60" y1="170" x2="450" y2="170" stroke="#7a7d85" strokeWidth="1" />
        <line x1="60" y1="170" x2="60" y2="20" stroke="#7a7d85" strokeWidth="1" />
        <text x="255" y="195" textAnchor="middle" fontSize="9" fill="#7a7d85">Model Complexity →</text>
        <text x="25" y="95" textAnchor="middle" fontSize="9" fill="#7a7d85" transform="rotate(-90,25,95)">Error ↓</text>
        {/* Underfitting zone */}
        <rect x="60" y="20" width="80" height="150" fill="#f59e0b" opacity="0.06" />
        <text x="100" y="35" textAnchor="middle" fontSize="8" fill="#f59e0b" fontWeight="600">Underfitting</text>
        {/* Overfitting zone */}
        <rect x="360" y="20" width="90" height="150" fill="#f43f5e" opacity="0.06" />
        <text x="405" y="35" textAnchor="middle" fontSize="8" fill="#f43f5e" fontWeight="600">Overfitting</text>
        {/* Sweet spot */}
        <rect x="220" y="20" width="60" height="150" fill="#00e4bf" opacity="0.06" />
        <text x="250" y="35" textAnchor="middle" fontSize="8" fill="#00e4bf" fontWeight="600">Sweet Spot</text>
        {/* Training error curve (decreases) */}
        <path d="M80,150 Q150,100 250,60 Q350,35 440,25" fill="none" stroke="#818cf8" strokeWidth="2" strokeDasharray="6,3" />
        {/* Validation error curve (U-shape) */}
        <path d="M80,150 Q150,80 250,50 Q350,55 440,140" fill="none" stroke="#00e4bf" strokeWidth="2" />
        {/* Legend */}
        <line x1="80" y1="45" x2="100" y2="45" stroke="#818cf8" strokeWidth="2" strokeDasharray="6,3" />
        <text x="105" y="48" fontSize="8" fill="#7a7d85">Training Error</text>
        <line x1="180" y1="45" x2="200" y2="45" stroke="#00e4bf" strokeWidth="2" />
        <text x="205" y="48" fontSize="8" fill="#7a7d85">Validation Error</text>
      </svg>
    </div>
  )
}

// ─── Bias-Variance Diagram ───
export function BiasDiagram() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Bias-Variance Tradeoff</div>
      <svg viewBox="0 0 480 200" className="w-full h-auto">
        <line x1="60" y1="170" x2="440" y2="170" stroke="#7a7d85" strokeWidth="1" />
        <line x1="60" y1="170" x2="60" y2="20" stroke="#7a7d85" strokeWidth="1" />
        <text x="250" y="195" textAnchor="middle" fontSize="9" fill="#7a7d85">Model Complexity →</text>
        {/* Total Error */}
        <path d="M80,130 Q160,60 250,50 Q340,60 420,120" fill="none" stroke="#f43f5e" strokeWidth="2" />
        <text x="430" y="115" fontSize="8" fill="#f43f5e" fontWeight="600">Total</text>
        {/* Bias² */}
        <path d="M80,60 Q160,50 250,45 Q340,44 420,43" fill="none" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4,3" />
        <text x="430" y="48" fontSize="8" fill="#818cf8">Bias²</text>
        {/* Variance */}
        <path d="M80,155 Q160,150 250,100 Q340,60 420,45" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4,3" />
        <text x="430" y="60" fontSize="8" fill="#f59e0b">Variance</text>
      </svg>
    </div>
  )
}

// ─── Drift Detection Diagram ───
export function DriftDiagram() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Data Drift Detection</div>
      <svg viewBox="0 0 480 180" className="w-full h-auto">
        {/* Timeline */}
        <line x1="40" y1="100" x2="450" y2="100" stroke="#7a7d85" strokeWidth="1" />
        {/* Training distribution */}
        <ellipse cx="120" cy="100" rx="60" ry="35" fill="#818cf8" opacity="0.12" stroke="#818cf8" strokeWidth="1.2" />
        <text x="120" y="104" textAnchor="middle" fontSize="8" fill="#818cf8" fontWeight="600">Training Data</text>
        {/* Drift point */}
        <line x1="240" y1="60" x2="240" y2="140" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="4,4" />
        <text x="240" y="55" textAnchor="middle" fontSize="8" fill="#f43f5e" fontWeight="600">⚠ Drift Point</text>
        {/* Production distribution (shifted) */}
        <ellipse cx="360" cy="100" rx="60" ry="35" fill="#f59e0b" opacity="0.12" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="360" y="104" textAnchor="middle" fontSize="8" fill="#f59e0b" fontWeight="600">Production Data</text>
        {/* Arrow showing shift */}
        <path d="M175,85 Q240,60 305,85" fill="none" stroke="#f43f5e" strokeWidth="1.2" markerEnd="url(#arrowhead)" />
      </svg>
    </div>
  )
}

// ─── ML Pipeline Full Diagram ───
export function MLPipelineDiagram() {
  const stages = [
    { label: "Data Collection", icon: "📥", color: "#06b6d4" },
    { label: "Preprocessing", icon: "🧹", color: "#818cf8" },
    { label: "Feature Eng.", icon: "⚡", color: "#f59e0b" },
    { label: "Training", icon: "🏋️", color: "#00e4bf" },
    { label: "Evaluation", icon: "📊", color: "#ec4899" },
    { label: "Deployment", icon: "🚀", color: "#10b981" },
  ]
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">ML Lifecycle</div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {stages.map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1 rounded-lg border px-3 py-2"
              style={{ borderColor: `${s.color}30`, background: `${s.color}08`, animation: `popIn 0.3s ease ${i * 0.08}s both` }}>
              <span className="text-lg">{s.icon}</span>
              <span className="text-[10px] font-semibold" style={{ color: s.color }}>{s.label}</span>
            </div>
            {i < stages.length - 1 && (
              <svg width="20" height="12" viewBox="0 0 20 12">
                <path d="M0,6 L14,6 M11,2 L15,6 L11,10" fill="none" stroke="#7a7d85" strokeWidth="1.5" />
              </svg>
            )}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes popIn { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  )
}

// ─── LLM Sampling Diagram ───
export function SamplingDiagram() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">LLM Sampling Parameters</div>
      <svg viewBox="0 0 480 200" className="w-full h-auto">
        {/* Temperature bar */}
        <text x="20" y="35" fontSize="9" fill="#7a7d85" fontWeight="600">Temperature</text>
        <rect x="120" y="22" width="340" height="12" rx="6" fill="#16181e" />
        <rect x="120" y="22" width="100" height="12" rx="6" fill="#818cf8" opacity="0.6" />
        <text x="120" y="18" fontSize="7" fill="#818cf8">0.0</text>
        <text x="255" y="18" fontSize="7" fill="#00e4bf">1.0</text>
        <text x="460" y="18" fontSize="7" fill="#f43f5e">2.0</text>
        <text x="130" y="32" fontSize="7" fill="#fff">Focused</text>
        <text x="430" y="32" fontSize="7" fill="#fff">Creative</text>
        {/* Top-K */}
        <text x="20" y="75" fontSize="9" fill="#7a7d85" fontWeight="600">Top-K</text>
        <g>
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x={120 + i * 34} y="62" width="30" height="20" rx="4"
              fill={i < 3 ? "#00e4bf" : "#16181e"} opacity={i < 3 ? 0.6 : 0.3}
              stroke={i < 3 ? "#00e4bf" : "rgba(255,255,255,0.06)"} strokeWidth="1" />
          ))}
        </g>
        <text x="470" y="78" fontSize="8" fill="#7a7d85">K=3</text>
        {/* Top-P */}
        <text x="20" y="115" fontSize="9" fill="#7a7d85" fontWeight="600">Top-P</text>
        <rect x="120" y="102" width="340" height="12" rx="6" fill="#16181e" />
        <rect x="120" y="102" width="200" height="12" rx="6" fill="#f59e0b" opacity="0.5" />
        <text x="130" y="112" fontSize="7" fill="#fff">P=0.9</text>
      </svg>
    </div>
  )
}

// ─── Statistics Grid ───
export function StatsGrid({ stats }: { stats: { label: string; value: string; color: string }[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((s, i) => (
        <div key={i} className="card-neural p-4 text-center" style={{ animation: `popIn 0.4s ease ${i * 0.1}s both` }}>
          <div className="text-2xl font-extrabold gradient-text">{s.value}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">{s.label}</div>
        </div>
      ))}
      <style jsx>{`
        @keyframes popIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  )
}

// ─── Floating Particles Background ───
export function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="absolute rounded-full bg-primary/10"
          style={{
            width: `${4 + Math.random() * 8}px`,
            height: `${4 + Math.random() * 8}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${5 + Math.random() * 5}s ease-in-out ${Math.random() * 3}s infinite`,
          }} />
      ))}
    </div>
  )
}
