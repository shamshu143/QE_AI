"use client"
import { useState } from "react"
import { Search } from "lucide-react"
import { dict } from "@/lib/dictionary"

const terms = [
  { term: "AI (Artificial Intelligence)", tg: "Manushulala alochinche yantram", def: "Machines that mimic human intelligence — learning, reasoning, deciding. Narrow AI (today) vs AGI (future).", defTg: "Manishi la alochinche, nerchukune machine — ippudu Narrow AI mathrame undi." },
  { term: "ML (Machine Learning)", tg: "Data nundi nerchukune yantram", def: "AI subfield where machines learn patterns from data instead of hard-coded rules. Supervised / Unsupervised / RL.", defTg: "Data tho patterns nerchukune AI subfield — Supervised, Unsupervised, RL." },
  { term: "Deep Learning", tg: "Brain-inspired magic", def: "ML with multi-layer neural networks. Learns hierarchical features automatically — edges → shapes → objects.", defTg: "Multiple layers unna neural networks — hierarchical features automatic ga nerchukuntundi." },
  { term: "GenAI", tg: "Creative powerhouse", def: "Generates new content — text, images, code. ChatGPT, Midjourney. Creates, but doesn't act.", defTg: "Kotha content create chesthundi — text, images, code. Create chesthundi, action theeyadu." },
  { term: "AI Agent", tg: "Digital worker with tools", def: "LLM + memory + tools that takes actions — calls APIs, browses, writes files. AutoGPT, Devin.", defTg: "LLM + memory + tools tho actions theeskune system — API calls, browsing." },
  { term: "Agentic AI", tg: "Goal-driven autonomy", def: "Paradigm where AI has agency — plans, executes, adapts without constant human guidance.", defTg: "AI ki autonomy ichi, goal-driven ga pani chese paradigm." },
  { term: "Overfitting", tg: "By-heart chesindi", def: "Model memorizes training data, fails on new data. High variance. Fix: regularization, more data, dropout.", defTg: "Training data ni by-heart chesi, kotha data ki fail avvadam. Regularization tho fix." },
  { term: "Bias-Variance", tg: "Rendu forces", def: "Bias = underfitting (too simple), Variance = overfitting (too sensitive). Total error = Bias² + Variance + Noise.", defTg: "Bias = underfitting, Variance = overfitting. Balance cheyyali." },
  { term: "Precision / Recall / F1", tg: "Metrics", def: "Precision = TP/(TP+FP) (minimize false alarms), Recall = TP/(TP+FN) (minimize misses), F1 = harmonic mean.", defTg: "Precision = false alarms thagginchadam, Recall = misses thagginchadam, F1 = balance." },
  { term: "ROC-AUC", tg: "Discrimination power", def: "Area under ROC curve (TPR vs FPR). 1 = perfect, 0.5 = random. Threshold-independent.", defTg: "ROC curve kindha area — model discrimination power. 1 perfect, 0.5 random." },
  { term: "Tokenization (BPE)", tg: "Text ni pieces ga cut cheyyadam", def: "Split text into subwords. BPE merges frequent pairs. Handles OOV. GPT uses byte-level BPE.", defTg: "Text ni subwords ga cut cheyyadam. BPE frequent pairs ni merge chesthundi." },
  { term: "Embeddings", tg: "Meaning in numbers", def: "Dense vectors where similar words are close. king - man + woman ≈ queen. Static (Word2Vec) vs contextual (BERT).", defTg: "Similar words deggara unna dense vectors. Static vs contextual." },
  { term: "Attention", tg: "Context ni focus cheyyadam", def: "Each word attends to all others. Q·Kᵀ/√d · V. Self-attention, multi-head, cross-attention. Transformer core.", defTg: "Prathi word migitha words tho relation calculate chesthundi — Transformer core." },
  { term: "Transformer", tg: "Pure attention architecture", def: "2017 'Attention is All You Need'. Encoder-decoder, only attention, parallel, scalable. BERT, GPT, T5.", defTg: "2017 lo vachina architecture — only attention, parallel, scalable. BERT, GPT." },
  { term: "Data Drift", tg: "Model ki Alzheimer's", def: "Production data distribution shifts from training. Covariate / label / concept drift. Detect with KS test, Evidently.", defTg: "Production data training data kante maripovadam. KS test, Evidently tho detect." },
  { term: "Hallucination", tg: "Imagination overdose", def: "LLM generates confident but false info. Cause: next-token prediction, no grounding. Fix: RAG, low temp, tools.", defTg: "Model confident ga thappu cheppadam. RAG, low temperature tho thagginchachu." },
  { term: "Temperature / Top-k / Top-p", tg: "DJ console", def: "Controls randomness. Low temp = focused, high = creative. Top-k = top k tokens, Top-p = nucleus threshold.", defTg: "Randomness control. Low temp focused, high creative. Top-k/top-p candidates filter." },
  { term: "Tiktoken", tg: "GPT chef's knife", def: "OpenAI's byte-level BPE tokenizer (cl100k_base). Fast Rust, reversible, handles any Unicode.", defTg: "OpenAI tokenizer — byte-level BPE, fast, reversible." },
  { term: "Quantization (Q4_K_M)", tg: "Model slimming", def: "Compress weights from FP16 to 4-bit. Q4_K_M = sweet spot. GGUF for local inference, safetensors for training.", defTg: "Weights ni compress cheyyadam — Q4_K_M sweet spot. GGUF local ki, safetensors training ki." },
  { term: "JSON Mode / Instructor", tg: "Form filling", def: "Force LLM to output structured JSON. Instructor uses Pydantic for type-safe parsing + retries.", defTg: "LLM output ni JSON format lo force cheyyadam. Instructor Pydantic tho type-safe." },
]

export default function GlossaryPage() {
  const d = dict.en
  const [search, setSearch] = useState("")
  const filtered = search 
    ? terms.filter(t => t.term.toLowerCase().includes(search.toLowerCase()) || t.def.toLowerCase().includes(search.toLowerCase()))
    : terms

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-2xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{d.glossary.title}</h1>
        <p className="text-muted-foreground mt-1.5">{d.glossary.subtitle} — {terms.length} terms, all in clear English.</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search terms…"
          className="w-full h-10 pl-10 pr-4 rounded-lg bg-muted border border-transparent focus:border-primary/30 focus:bg-card focus:ring-2 focus:ring-primary/10 focus:outline-none text-sm placeholder:text-muted-foreground transition-all"
        />
      </div>

      <div className="grid gap-3 stagger-children">
        {filtered.map(t => (
          <div key={t.term} className="rounded-xl border border-border bg-card p-4 card-hover">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="font-bold">{t.term}</div>
              <span className="text-[11px] px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary font-bold shrink-0">Quick Ref</span>
            </div>
            <div className="text-sm text-muted-foreground leading-relaxed mt-2">{t.def}</div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <div className="text-4xl mb-3">🔍</div>
            <div className="font-semibold">No terms match your search</div>
          </div>
        )}
      </div>
    </div>
  )
}
