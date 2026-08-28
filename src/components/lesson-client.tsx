"use client"
import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { Clock, ChevronLeft, ChevronRight, Share2, CheckCircle2, Lightbulb, FlaskConical, BookOpen, Target, Sparkles, Eye } from "lucide-react"
import { Markdown } from "./markdown"
import { getTesterLens } from "@/lib/tester-lens"
import { getDisplayContent, getFirstParagraph } from "@/lib/bilingual"
import { dict } from "@/lib/dictionary"
import { NeuralNetworkDiagram, AttentionDiagram, TransformerDiagram, DataPipelineDiagram, BiasDiagram, OverfittingDiagram, TokenizationDiagram, ConceptMapDiagram, DriftDiagram } from "./diagrams"
import type { Lesson } from "@/lib/lessons"
import type { Track } from "@/lib/tracks"

/** Map lesson slugs to their best-fit diagram component */
function getDiagramForLesson(slug: string): { component: React.ReactNode; title: string; description: string } | null {
  const diagrams: Record<string, { component: React.ReactNode; title: string; description: string }> = {
    "what-is-ai": { component: <ConceptMapDiagram concepts={["ML", "NLP", "CV", "Robotics", "Deep Learning", "Expert Systems"]} />, title: "AI Subfields Map", description: "AI is a big circle — inside it are ML, NLP, Computer Vision, and more." },
    "what-is-ml": { component: <DataPipelineDiagram />, title: "ML Data Pipeline", description: "Raw Data → Clean → Features → Model → Deploy. This is the ML lifecycle." },
    "what-is-dl": { component: <NeuralNetworkDiagram />, title: "Neural Network Architecture", description: "Deep Learning uses layers of interconnected neurons to learn patterns from data." },
    "what-is-gen-ai-ai-agents-agentic-ai": { component: <ConceptMapDiagram concepts={["Gen AI", "Agents", "Agentic AI", "LLMs", "Tools", "Memory"]} />, title: "Gen AI & Agents Ecosystem", description: "Generative AI powers agents that can think, plan, and act autonomously." },
    "supervised-unsupervised-reinforcement-learning": { component: <ConceptMapDiagram concepts={["Supervised", "Unsupervised", "Reinforcement", "Classification", "Clustering", "Rewards"]} />, title: "Learning Paradigms", description: "Three ways machines learn: labeled data, finding patterns, or trial-and-error." },
    "training-vs-inference": { component: <DataPipelineDiagram />, title: "Training vs Inference", description: "Training learns from data, Inference makes predictions on new data." },
    "overfitting-and-underfitting": { component: <OverfittingDiagram />, title: "Overfitting vs Underfitting", description: "Model complexity vs error — finding the sweet spot between too simple and too complex." },
    "bias-variance-noise": { component: <BiasDiagram />, title: "Bias-Variance Tradeoff", description: "Balancing model simplicity (bias) with flexibility (variance) for best results." },
    "train-test-split-cross-validation": { component: <DataPipelineDiagram />, title: "Data Splitting Strategy", description: "Split data into train/validation/test sets to evaluate model performance honestly." },
    "accuracy-precision-recall-f1-roc-auc": { component: <ConceptMapDiagram concepts={["Accuracy", "Precision", "Recall", "F1", "ROC-AUC", "Confusion Matrix"]} />, title: "Evaluation Metrics", description: "Different metrics reveal different aspects of model performance." },
    "discriminative-vs-generative-models": { component: <ConceptMapDiagram concepts={["Discriminative", "Generative", "Decision Boundary", "Distribution", "Classification"]} />, title: "Model Types", description: "Discriminative models learn boundaries, Generative models learn distributions." },
    "neurons": { component: <NeuralNetworkDiagram />, title: "Artificial Neuron", description: "Each neuron takes inputs, applies weights, adds bias, and passes through activation." },
    "layers": { component: <NeuralNetworkDiagram />, title: "Neural Network Layers", description: "Input → Hidden → Output. Each layer transforms data into higher-level features." },
    "activation": { component: <ConceptMapDiagram concepts={["ReLU", "Sigmoid", "Tanh", "Softmax", "Linear"]} />, title: "Activation Functions", description: "Functions that decide whether a neuron should fire — adding non-linearity." },
    "backprop-conceptual": { component: <NeuralNetworkDiagram />, title: "Backpropagation Flow", description: "Error flows backward, updating weights via gradient descent." },
    "embeddings": { component: <TokenizationDiagram />, title: "Embeddings Overview", description: "Words become vectors — similar words are closer in vector space." },
    "attention": { component: <AttentionDiagram />, title: "Attention Mechanism", description: "Query × Key = Attention weights applied to Values. The core of Transformers." },
    "transformers": { component: <TransformerDiagram />, title: "Transformer Architecture", description: "Self-attention + feed-forward + layer norm = the backbone of modern AI." },
    "tokenization-bpe-wordpiece": { component: <TokenizationDiagram />, title: "Tokenization (BPE)", description: "Text → Subword tokens. BPE merges frequent character pairs iteratively." },
    "tokens-vs-embeddings": { component: <ConceptMapDiagram concepts={["Tokens", "Embeddings", "Vocabulary", "Vector Space", "Subwords"]} />, title: "Tokens vs Embeddings", description: "Tokens are text chunks, Embeddings are their numerical representations." },
    "pandas": { component: <DataPipelineDiagram />, title: "Pandas Data Flow", description: "Load → Clean → Transform → Analyze → Visualize with DataFrames." },
    "numpy-essentials": { component: <ConceptMapDiagram concepts={["Arrays", "Broadcasting", "Slicing", "Linear Algebra", "Random"]} />, title: "NumPy Operations", description: "Fast array operations — the foundation of numerical computing in Python." },
    "numpy-vs-pandas": { component: <ConceptMapDiagram concepts={["NumPy", "Pandas", "Arrays", "DataFrames", "Speed", "Use Cases"]} />, title: "NumPy vs Pandas", description: "NumPy for arrays and math, Pandas for labeled data and analysis." },
    "basic-eda": { component: <DataPipelineDiagram />, title: "EDA Pipeline", description: "Explore: distributions, correlations, outliers, patterns in your data." },
    "data-train-validate-test-deploy": { component: <DataPipelineDiagram />, title: "ML Pipeline", description: "Data → Train → Validate → Test → Deploy. The full ML lifecycle." },
    "data-drift": { component: <DriftDiagram />, title: "Data Drift Detection", description: "When input data distribution changes over time, models degrade silently." },
    "model-drift": { component: <DriftDiagram />, title: "Model Drift", description: "Model performance degrades as real-world patterns shift from training data." },
    "concept-drift": { component: <DriftDiagram />, title: "Concept Drift", description: "The relationship between inputs and outputs changes over time." },
    "bias": { component: <BiasDiagram />, title: "ML Bias Detection", description: "Bias in training data leads to unfair predictions. Testing must catch this." },
    "explainability": { component: <ConceptMapDiagram concepts={["SHAP", "LIME", "Feature Importance", "Attention Maps", "Counterfactuals"]} />, title: "Explainability Methods", description: "Making black-box models interpretable — crucial for AI testing." },
    "fairness": { component: <BiasDiagram />, title: "Fairness Metrics", description: "Equal opportunity, demographic parity, disparate impact — measuring fairness." },
    "tokens": { component: <TokenizationDiagram />, title: "Token Counts", description: "See how text breaks into tokens — the unit LLMs actually process." },
    "temperature-top-k": { component: <ConceptMapDiagram concepts={["Temperature", "Top-k", "Top-p", "Randomness", "Creativity"]} />, title: "Sampling Parameters", description: "Temperature controls randomness, Top-k limits choices." },
  }
  return diagrams[slug] || null
}

function tldrFor(lesson: Lesson) {
  const content = getDisplayContent(lesson)
  // Extract meaningful bullet points — filter out empty lines and markdown artifacts
  const rawParts = content.split("\n")
    .map(l => l.trim())
    .filter(l => l.startsWith("- ") || l.startsWith("1.") || l.startsWith("2.") || l.startsWith("3.") || (l.startsWith("**") && l.length > 10))
    .slice(0, 5)
  const cleaned = rawParts
    .map(p => p.replace(/^[-*\d.\s]+/, "").replace(/\*\*/g, "").replace(/[:]/g, "").trim())
    .filter(p => p.length > 15)
    .slice(0, 3)
  if (cleaned.length >= 2) return cleaned.map(p => p.slice(0, 120))
  // Fallback: always return 3 meaningful bullets
  const fallback = "Tester Lens: how to test this in production — see below."
  return [
    lesson.title,
    lesson.excerpt.slice(0, 110),
    fallback,
  ]
}

export function LessonClient({ lesson, track, prev, next, trackLessons, idx }: {
  lesson: Lesson
  track?: Track
  prev: Lesson | null
  next: Lesson | null
  trackLessons: Lesson[]
  idx: number
}) {
  const d = dict.en
  const lens = getTesterLens(lesson.slug)
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)
  const displayContent = getDisplayContent(lesson)

  const tldr = tldrFor(lesson)
  const quiz = {
    q: `What is the main idea of "${lesson.title}"?`,
    options: ["Understand the concept through story & analogy", "Memorize without understanding", "Deploy without testing"],
    correct: 0,
    explain: "Story + analogy makes the concept stick — that's our approach.",
  }

  return (
    <div className="grid lg:grid-cols-[1fr_300px] gap-8">
      {/* Main */}
      <div>
        {/* Hero */}
        <div className={`rounded-2xl bg-gradient-to-br ${track?.gradient || "from-[#00d68f] to-[#06b6d4]"} p-6 sm:p-8 text-white relative overflow-hidden shadow-elevated`}>
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/15 backdrop-blur border border-white/20 px-3 py-1 text-[11px] font-bold">
              {track?.title || lesson.trackTitle} • Lesson {idx + 1} of {trackLessons.length}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 leading-tight">{lesson.title}</h1>
            <p className="text-white/80 mt-2 leading-relaxed max-w-2xl">{getFirstParagraph(displayContent)}</p>
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 backdrop-blur border border-white/20 px-3 py-1.5 text-[11px] font-bold">
                <Clock className="h-3 w-3" /> {lesson.readingMinutes} {d.lesson.readingTime}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white text-[#00c9a7] px-3 py-1.5 text-[11px] font-bold">
                English • 4K+ Words
              </span>
              <button onClick={() => navigator.share ? navigator.share({ title: lesson.title, url: location.href }) : navigator.clipboard.writeText(location.href)} className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 backdrop-blur border border-white/20 px-3 py-1.5 text-[11px] font-bold hover:bg-white/20 transition-colors">
                <Share2 className="h-3 w-3" /> {d.lesson.share}
              </button>
            </div>
          </div>
        </div>

        {/* TL;DR */}
        <div className="mt-6 rounded-xl border border-amber-500/20 bg-gradient-to-br from-amber-500/5 via-amber-500/3 to-orange-500/5 p-5">
          <div className="flex items-center gap-2 font-bold text-sm mb-3">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            {d.lesson.tldr}
          </div>
          <ul className="space-y-2">
            {tldr.map((t, i) => (
              <li key={i} className="flex gap-2 text-sm leading-relaxed">
                <span className="text-amber-500 font-bold">•</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>



        {/* Mobile TOC */}
        <div className="mt-6 lg:hidden rounded-xl border border-border bg-card p-4">
          <div className="font-bold text-sm flex items-center gap-2 mb-2"><BookOpen className="h-4 w-4 text-primary" /> {d.lesson.toc}</div>
          <div className="flex flex-wrap gap-1.5">
            {trackLessons.map((l, i) => (
              <Link key={l.slug} href={`/learn/${l.trackSlug}/${l.slug}`} className={`px-2.5 py-1.5 rounded-lg text-xs leading-tight transition-colors ${l.slug === lesson.slug ? "bg-primary text-white font-bold" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
                {i + 1}. {l.title.length > 25 ? l.title.slice(0, 25) + "…" : l.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Visual Explainer */}
        {(() => {
          const diagramInfo = getDiagramForLesson(lesson.slug)
          if (!diagramInfo) return null
          return (
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
              <div className="bg-gradient-to-r from-[#00c9a7] via-[#06b6d4] to-[#0ea5e9] p-4 text-white flex items-center gap-2">
                <Eye className="h-4 w-4" />
                <span className="font-bold text-sm">{d.lesson.visual}</span>
                <span className="ml-auto text-[10px] bg-white/20 backdrop-blur px-2 py-0.5 rounded-md font-bold">Interactive</span>
              </div>
              <div className="p-5">
                <div className="rounded-xl bg-muted border border-border p-4 mb-3">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">📐 {diagramInfo.title}</div>
                  <div className="rounded-xl bg-white dark:bg-zinc-900 border border-border p-4 flex items-center justify-center">
                    {diagramInfo.component}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{diagramInfo.description}</p>
                </div>
              </div>
            </motion.div>
          )
        })()}

        {/* Content — AI Teacher Card */}
        <div className="mt-6 rounded-xl border border-border bg-card overflow-hidden">
          {/* AI Teacher Header */}
              <div className="bg-gradient-to-r from-[#00c9a7]/10 via-[#06b6d4]/10 to-[#0ea5e9]/10 p-5 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#00c9a7] to-[#06b6d4] flex items-center justify-center text-[#0a0b0e] font-extrabold text-sm shadow-md shadow-primary/20">AI</div>
              <div>
                <div className="font-bold text-sm">AI Teacher — Shamshuddin Shaik</div>
                <div className="text-xs text-muted-foreground">@shamshutalks • For Software Employees • {lesson.readingMinutes} {d.lesson.readingTime}</div>
              </div>
              <div className="ml-auto">
                <span className="text-[11px] px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary font-bold">{d.lesson.story}</span>
              </div>
            </div>
          </div>
          {/* Lesson Content */}
          <div className="p-6 sm:p-8">
            <Markdown content={displayContent} />
          </div>
          {/* Key Takeaway Footer */}
          <div className="bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 p-5 border-t border-border">
            <div className="flex items-start gap-3">
              <span className="h-8 w-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-sm shrink-0">💡</span>
              <div>
                <div className="text-sm font-bold mb-1">Key Takeaway</div>
                <div className="text-sm text-muted-foreground leading-relaxed">
                  "{lesson.title}" — learn this, apply it in testing. Drift, bias, hallucinations — all testable. Practice and ship reliable AI!
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tester Lens */}
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-6 rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-accent/3 to-transparent p-6">
          <div className="flex items-center gap-2 font-extrabold text-sm mb-3">
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#00c9a7] to-[#06b6d4] text-[#0a0b0e] flex items-center justify-center"><FlaskConical className="h-4 w-4" /></span>
            {lens.title}
            <span className="ml-auto text-[11px] px-2.5 py-1 rounded-md bg-primary text-white font-bold">Tester Lens</span>
          </div>
          <ul className="space-y-2.5">
            {lens.points.map((p, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
                <span className="mt-0.5 h-5 w-5 rounded-md bg-primary text-white flex items-center justify-center text-[10px] font-black shrink-0">{i + 1}</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-lg bg-card border border-border p-4">
            <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5"><Target className="h-3 w-3" /> Checklist</div>
            <div className="flex flex-wrap gap-1.5">
              {lens.checklist.map(c => (
                <span key={c} className="inline-flex items-center gap-1.5 rounded-lg bg-muted border border-border px-2.5 py-1.5 text-[11px] font-bold">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" /> {c}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Quiz */}
        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 font-bold text-sm mb-4">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            {d.lesson.quiz}
            <span className="ml-auto text-[11px] font-medium text-muted-foreground">3 options • 1 correct</span>
          </div>
          <div className="font-semibold text-sm mb-3">{quiz.q}</div>
          <div className="grid gap-2">
            {quiz.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => { setQuizAnswer(i); setShowAnswer(true) }}
                className={`text-left p-3 rounded-xl border text-sm font-medium transition-colors ${quizAnswer === i ? (i === quiz.correct ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300" : "bg-red-500/10 border-red-500/30") : "bg-muted border-border hover:bg-muted/80"}`}
              >
                {opt}
              </button>
            ))}
          </div>
          {showAnswer && (
            <div className={`mt-3 p-3 rounded-xl text-sm ${quizAnswer === quiz.correct ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-amber-500/10 border border-amber-500/20"}`}>
              {quizAnswer === quiz.correct ? "✅ Correct! " : "💡 Hint: "} {quiz.explain}
            </div>
          )}
        </div>

        {/* Prev / Next */}
        <div className="mt-6 grid sm:grid-cols-2 gap-2.5">
          {prev ? (
            <Link href={`/learn/${prev.trackSlug}/${prev.slug}`} className="rounded-xl border border-border bg-card p-4 card-hover">
              <div className="text-[11px] font-bold text-muted-foreground flex items-center gap-1"><ChevronLeft className="h-3 w-3" /> {d.lesson.prev}</div>
              <div className="font-semibold text-sm mt-1 line-clamp-2 group-hover:text-primary transition-colors">{prev.title}</div>
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/learn/${next.trackSlug}/${next.slug}`} className="rounded-xl border border-border bg-card p-4 card-hover text-right sm:text-left">
              <div className="text-[11px] font-bold text-muted-foreground flex items-center justify-end sm:justify-start gap-1">{d.lesson.next} <ChevronRight className="h-3 w-3" /></div>
              <div className="font-semibold text-sm mt-1 line-clamp-2 group-hover:text-primary transition-colors">{next.title}</div>
            </Link>
          ) : <div />}
        </div>
      </div>

      {/* Sidebar */}
      <div className="hidden lg:block">
        <div className="sticky top-[80px] space-y-4">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="font-bold text-sm flex items-center gap-2 mb-2"><BookOpen className="h-4 w-4 text-primary" /> {d.lesson.toc}</div>
            <div className="space-y-0.5 max-h-[50vh] overflow-auto pr-1">
              {trackLessons.map((l, i) => (
                <Link key={l.slug} href={`/learn/${l.trackSlug}/${l.slug}`} className={`block px-3 py-2 rounded-lg text-sm leading-tight ${l.slug === lesson.slug ? "bg-primary text-white font-bold" : "hover:bg-muted text-muted-foreground hover:text-foreground"}`}>
                  <span className="text-[11px] opacity-60 mr-1.5">{i + 1}.</span>{l.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-[#00d68f] to-[#06b6d4] p-[1px]">
            <div className="rounded-[10px] bg-card p-4">
              <div className="font-bold text-sm">Need hands-on?</div>
              <div className="text-sm text-muted-foreground mt-1">Try the playgrounds — metrics, tokens, cost, drift.</div>
              <Link href="/playground" className="mt-3 inline-flex h-8 px-3 rounded-lg bg-gradient-to-r from-[#00d68f] to-[#06b6d4] text-white text-[11px] font-bold items-center gap-1 hover:opacity-90 transition-opacity">
                Open Playground <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
