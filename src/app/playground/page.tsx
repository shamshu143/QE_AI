"use client"
import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Calculator, Thermometer, Hash, DollarSign, Activity, FlaskConical } from "lucide-react"
import { dict } from "@/lib/dictionary"

function MetricsCalculator() {
  const d = dict.en
  const [tp, setTp] = useState(80)
  const [tn, setTn] = useState(90)
  const [fp, setFp] = useState(10)
  const [fn, setFn] = useState(20)
  const total = tp + tn + fp + fn
  const accuracy = total ? (tp + tn) / total : 0
  const precision = tp + fp ? tp / (tp + fp) : 0
  const recall = tp + fn ? tp / (tp + fn) : 0
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0
  const fpr = fp + tn ? fp / (fp + tn) : 0

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 font-bold mb-4"><Calculator className="h-5 w-5 text-primary" /> Metrics Calculator — Confusion Matrix</div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {[
          { label: "TP", value: tp, setter: setTp, color: "bg-emerald-500" },
          { label: "TN", value: tn, setter: setTn, color: "bg-blue-500" },
          { label: "FP", value: fp, setter: setFp, color: "bg-amber-500" },
          { label: "FN", value: fn, setter: setFn, color: "bg-red-500" },
        ].map(f => (
          <div key={f.label} className="rounded-xl bg-muted border border-border p-3">
            <div className="flex items-center gap-2 text-xs font-bold"><span className={`h-2 w-2 rounded-full ${f.color}`} />{f.label}</div>
            <input type="range" min={0} max={100} value={f.value} onChange={e => f.setter(parseInt(e.target.value))} className="w-full mt-2 accent-violet-600" />
            <div className="text-center font-black text-lg mt-1">{f.value}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: "Accuracy", value: accuracy },
          { label: "Precision", value: precision },
          { label: "Recall", value: recall },
          { label: "F1 Score", value: f1 },
          { label: "FPR", value: fpr },
        ].map(m => (
          <div key={m.label} className="rounded-xl bg-gradient-to-br from-[#6d28d9] to-[#2563eb] text-white p-3 text-center">
            <div className="text-[10px] uppercase tracking-widest opacity-80">{m.label}</div>
            <div className="font-black text-lg">{(m.value * 100).toFixed(1)}%</div>
            <div className="text-[10px] opacity-60">{m.value.toFixed(3)}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-amber-500/10 border border-amber-500/20 p-3 text-xs leading-relaxed">
        <b>Tester tip:</b> Imbalanced data makes accuracy misleading — check F1 and precision/recall. Precision for spam filter, recall for cancer detection.
      </div>
    </div>
  )
}

function SamplerPlayground() {
  const d = dict.en
  const [temp, setTemp] = useState(0.7)
  const [topK, setTopK] = useState(50)
  const [topP, setTopP] = useState(0.9)

  // mock distribution
  const tokens = ["Paris", "London", "Berlin", "Madrid", "Rome"]
  const baseLogits = [2.5, 1.2, 0.8, 0.3, 0.1]
  const scaled = baseLogits.map(l => l / Math.max(0.1, temp))
  const maxLogit = Math.max(...scaled)
  const exps = scaled.map(l => Math.exp(l - maxLogit))
  const sum = exps.reduce((a, b) => a + b, 0)
  const probs = exps.map(e => e / sum)

  // top-k filter
  const sortedIdx = probs.map((p, i) => [p, i] as const).sort((a, b) => b[0] - a[0])
  const topKSet = new Set(sortedIdx.slice(0, topK).map(([, i]) => i))
  const filtered = probs.map((p, i) => topKSet.has(i) ? p : 0)
  const filteredSum = filtered.reduce((a, b) => a + b, 0) || 1
  const finalProbs = filtered.map(p => p / filteredSum)

  // top-p filter (nucleus) on top of top-k
  let cum = 0
  const nucleusSet = new Set<number>()
  for (const [p, i] of sortedIdx) {
    if (!topKSet.has(i)) continue
    cum += p / filteredSum
    nucleusSet.add(i)
    if (cum >= topP) break
  }
  const nucleusProbs = finalProbs.map((p, i) => nucleusSet.has(i) ? p : 0)
  const nucleusSum = nucleusProbs.reduce((a, b) => a + b, 0) || 1
  const displayProbs = nucleusProbs.map(p => p / nucleusSum)

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 font-bold mb-4"><Thermometer className="h-5 w-5 text-accent" /> Temperature & Top-k / Top-p Sampler</div>
      <div className="grid sm:grid-cols-3 gap-4 mb-4">
        <div className="rounded-xl bg-muted border border-border p-4">
          <div className="text-xs font-bold">Temperature: {temp.toFixed(2)}</div>
          <input type="range" min={0.1} max={2} step={0.1} value={temp} onChange={e => setTemp(parseFloat(e.target.value))} className="w-full mt-2 accent-violet-600" />
          <div className="text-xs text-muted-foreground mt-1">{temp < 0.4 ? "Focused, deterministic" : temp < 1 ? "Balanced" : "Creative, random"}</div>
        </div>
        <div className="rounded-xl bg-muted border border-border p-4">
          <div className="text-xs font-bold">Top-k: {topK}</div>
          <input type="range" min={1} max={5} step={1} value={topK} onChange={e => setTopK(parseInt(e.target.value))} className="w-full mt-2 accent-violet-600" />
          <div className="text-xs text-muted-foreground mt-1">Only top {topK} tokens considered</div>
        </div>
        <div className="rounded-xl bg-muted border border-border p-4">
          <div className="text-xs font-bold">Top-p: {topP.toFixed(2)}</div>
          <input type="range" min={0.1} max={1} step={0.05} value={topP} onChange={e => setTopP(parseFloat(e.target.value))} className="w-full mt-2 accent-violet-600" />
          <div className="text-xs text-muted-foreground mt-1">Nucleus threshold</div>
        </div>
      </div>
      <div className="space-y-2">
        {tokens.map((tok, i) => (
          <div key={tok} className="flex items-center gap-3">
            <div className="w-16 text-sm font-medium">{tok}</div>
            <div className="flex-1 h-7 rounded-full bg-muted border border-border overflow-hidden relative">
              <motion.div initial={false} animate={{ width: `${displayProbs[i] * 100}%` }} className="h-full bg-gradient-to-r from-[#6d28d9] to-[#0ea5e9]" />
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold">{(displayProbs[i] * 100).toFixed(1)}%</span>
            </div>
            <div className="w-12 text-xs text-muted-foreground text-right">{displayProbs[i] > 0 ? "✓" : "✗"}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-xs text-muted-foreground">Prompt: "The capital of France is ___" — watch how temperature flattens the distribution and top-k/top-p filter candidates.</div>
    </div>
  )
}

function TokenCounter() {
  const d = dict.en
  const [text, setText] = useState("Hello, how are you? Namaste, ela unnaru?")
  // rough tiktoken approximation: ~4 chars per token for English, more for Telugu
  const approxTokens = useMemo(() => {
    if (!text) return 0
    // byte-level BPE approx: split by words and estimate
    const words = text.split(/\s+/).filter(Boolean)
    let count = 0
    for (const w of words) {
      // Telugu chars (U+0C00-0C7F) take more tokens
      const teluguChars = (w.match(/[\u0C00-\u0C7F]/g) || []).length
      const asciiChars = w.length - teluguChars
      count += Math.ceil(asciiChars / 4) + teluguChars * 1.2
      count += 0.3 // overhead
    }
    return Math.max(1, Math.round(count))
  }, [text])
  const chars = text.length
  const costPer1k = 0.005 // $ per 1k input tokens (GPT-4o approx)
  const cost = (approxTokens / 1000) * costPer1k

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 font-bold mb-4"><Hash className="h-5 w-5 text-emerald-600" /> Token Counter (approx)</div>
      <textarea value={text} onChange={e => setText(e.target.value)} rows={3} className="w-full rounded-xl bg-muted border border-border p-3 text-sm focus:outline-none focus:border-violet-500/30" placeholder="Type text to count tokens..." />
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white p-4 text-center">
          <div className="text-2xl font-black">{approxTokens}</div>
          <div className="text-xs opacity-80">Tokens (approx)</div>
        </div>
        <div className="rounded-xl bg-muted border border-border p-4 text-center">
          <div className="text-2xl font-black">{chars}</div>
          <div className="text-xs text-muted-foreground">Characters</div>
        </div>
        <div className="rounded-xl bg-muted border border-border p-4 text-center">
          <div className="text-2xl font-black">${cost.toFixed(4)}</div>
          <div className="text-xs text-muted-foreground">Est. cost (input)</div>
        </div>
      </div>
      <div className="mt-3 text-xs text-muted-foreground">Real tiktoken uses byte-level BPE (cl100k_base). This is an approximation — Telugu text takes ~2-3× more tokens than English. Use tiktoken library for exact counts.</div>
    </div>
  )
}

function CostCalculator() {
  const d = dict.en
  const [inputTokens, setInputTokens] = useState(2000)
  const [outputTokens, setOutputTokens] = useState(500)
  const [requests, setRequests] = useState(10000)
  const inputRate = 5 // $ per 1M
  const outputRate = 15
  const perRequest = (inputTokens * inputRate + outputTokens * outputRate) / 1_000_000
  const monthly = perRequest * requests

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 font-bold mb-4"><DollarSign className="h-5 w-5 text-amber-500" /> LLM Cost Calculator (GPT-4o rates)</div>
      <div className="grid sm:grid-cols-3 gap-4 mb-4">
        <div className="rounded-xl bg-muted border border-border p-4">
          <div className="text-xs font-bold">Input tokens / req</div>
          <input type="range" min={100} max={8000} step={100} value={inputTokens} onChange={e => setInputTokens(parseInt(e.target.value))} className="w-full mt-2 accent-violet-600" />
          <div className="font-black mt-1">{inputTokens.toLocaleString()}</div>
        </div>
        <div className="rounded-xl bg-muted border border-border p-4">
          <div className="text-xs font-bold">Output tokens / req</div>
          <input type="range" min={50} max={2000} step={50} value={outputTokens} onChange={e => setOutputTokens(parseInt(e.target.value))} className="w-full mt-2 accent-violet-600" />
          <div className="font-black mt-1">{outputTokens.toLocaleString()}</div>
        </div>
        <div className="rounded-xl bg-muted border border-border p-4">
          <div className="text-xs font-bold">Requests / month</div>
          <input type="range" min={1000} max={100000} step={1000} value={requests} onChange={e => setRequests(parseInt(e.target.value))} className="w-full mt-2 accent-violet-600" />
          <div className="font-black mt-1">{requests.toLocaleString()}</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-gradient-to-br from-[#6d28d9] to-[#2563eb] text-white p-4 text-center">
          <div className="text-xs opacity-80">Per request</div>
          <div className="text-xl font-black">${perRequest.toFixed(4)}</div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white p-4 text-center">
          <div className="text-xs opacity-80">Monthly</div>
          <div className="text-xl font-black">${monthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        </div>
      </div>
      <div className="mt-3 text-xs text-muted-foreground">Rates: Input $5/1M, Output $15/1M. Tip: cache repeated prompts, use smaller models for simple tasks, set max_tokens.</div>
    </div>
  )
}

function DriftSimulator() {
  const d = dict.en
  const [drift, setDrift] = useState(30)
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 font-bold mb-4"><Activity className="h-5 w-5 text-red-600" /> Drift Simulator</div>
      <div className="rounded-xl bg-muted border border-border p-4 mb-4">
        <div className="flex justify-between text-xs font-bold mb-2">
          <span>Training distribution</span>
          <span>Production drift: {drift}%</span>
        </div>
        <input type="range" min={0} max={80} value={drift} onChange={e => setDrift(parseInt(e.target.value))} className="w-full accent-violet-600" />
        <div className="flex gap-2 mt-3 h-20 items-end">
          {/* training bars */}
          <div className="flex-1 flex gap-1 h-full items-end">
            {[40, 60, 80, 60, 40].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-lg bg-[#6d28d9]" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="w-px bg-border h-full" />
          <div className="flex-1 flex gap-1 h-full items-end">
            {[40 - drift * 0.3, 60 - drift * 0.2, 80, 60 + drift * 0.2, 40 + drift * 0.4].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-lg bg-cyan-500" style={{ height: `${Math.max(10, h)}%` }} />
            ))}
          </div>
        </div>
        <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
          <span>Violet = Training</span>
          <span>Cyan = Production (drifted)</span>
        </div>
      </div>
      <div className={`rounded-xl p-3 text-sm font-medium border ${drift > 40 ? "bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-300" : drift > 20 ? "bg-amber-500/10 border-amber-500/20" : "bg-emerald-500/10 border-emerald-500/20"}`}>
        {drift > 40 
          ? "🚨 High drift — retrain now! Model performance will degrade." 
          : drift > 20 
            ? "⚠️ Moderate drift — monitor with Evidently AI, schedule retrain." 
            : "✅ Low drift — model healthy. Keep monitoring."}
      </div>
      <div className="mt-3 text-xs text-muted-foreground">Types: <b>Covariate shift</b> (P(X) changes), <b>Label drift</b> (P(y) changes), <b>Concept drift</b> (P(y|X) changes) — hardest, needs ground truth.</div>
    </div>
  )
}

export default function PlaygroundPage() {
  const d = dict.en
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-2xl mb-8">
        <div className="inline-flex items-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-3 py-1 text-[11px] font-bold text-primary mb-3">
          <FlaskConical className="h-3.5 w-3.5" /> Interactive • No setup
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{d.playground.title}</h1>
        <p className="text-muted-foreground mt-1.5">{d.playground.subtitle} — metrics, sampling, tokens, cost, drift. Play, break, learn.</p>
      </div>

      <div className="grid gap-6">
        <MetricsCalculator />
        <SamplerPlayground />
        <TokenCounter />
        <CostCalculator />
        <DriftSimulator />
      </div>
    </div>
  )
}
