"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, BookOpen, ChevronRight, ArrowUpRight, Sparkles, Zap, Brain, Target } from "lucide-react"
import { useStore } from "@/lib/store"
import { dict } from "@/lib/dictionary"
import { tracks } from "@/lib/tracks"
import { lessons, searchLessons } from "@/lib/lessons"
import { FloatingParticles, StatsGrid } from "@/components/diagrams"

const ease = [0.16, 1, 0.3, 1] as const

export default function Home() {
  const { searchQuery } = useStore()
  const d = dict.en
  const filtered = searchQuery ? searchLessons(searchQuery) : []

  return (
    <div className="min-h-screen relative z-10">
      {/* Search overlay */}
      {searchQuery && filtered.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
          <div className="card-neural p-4 shadow-elevated">
            <div className="text-sm font-bold mb-3">Search results for &quot;{searchQuery}&quot; — {filtered.length} lessons</div>
            <div className="grid gap-1.5">
              {filtered.map(l => (
                <Link key={`${l.trackSlug}-${l.slug}`} href={`/learn/${l.trackSlug}/${l.slug}`} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted transition-colors">
                  <div>
                    <div className="font-semibold text-sm">{l.title}</div>
                    <div className="text-xs text-muted-foreground">{l.trackTitle} • {l.readingMinutes} min</div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ═══ HERO — Neural Terminal ═══ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
        <FloatingParticles />

        {/* Decorative orbs */}
        <div className="absolute top-16 left-[8%] h-80 w-80 rounded-full bg-primary/8 blur-[100px]" />
        <div className="absolute top-32 right-[12%] h-96 w-96 rounded-full bg-accent/8 blur-[120px]" />
        <div className="absolute bottom-0 left-[40%] h-64 w-[500px] rounded-full bg-amber-500/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            {/* Left — Text */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/8 px-3 py-1.5 text-xs font-bold text-primary mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {d.hero.badge}
              </div>

              <h1 className="text-[42px] sm:text-[58px] lg:text-[68px] font-extrabold tracking-[-0.04em] leading-[0.88] mb-5 text-balance">
                <span className="gradient-text">{d.hero.title1}</span>
                <br />
                <span className="text-foreground">{d.hero.title2}</span>
              </h1>

              <p className="text-[17px] leading-relaxed text-muted-foreground max-w-[540px] mb-8">
                {d.hero.subtitle}
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link href="/tracks" className="btn-neural btn-neural-primary">
                  {d.hero.ctaPrimary} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/tracks" className="btn-neural btn-neural-secondary">
                  {d.hero.ctaSecondary}
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-3 max-w-[400px]">
                {d.hero.stats.map(s => (
                  <div key={s.label} className="card-neural p-3 text-center">
                    <div className="text-xl font-extrabold tracking-tight gradient-text">{s.value}</div>
                    <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-[0.15em] mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Neural Terminal */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12, ease }} className="relative">
              <div className="terminal-window shadow-elevated">
                <div className="terminal-header">
                  <div className="terminal-dot bg-red-400" />
                  <div className="terminal-dot bg-yellow-400" />
                  <div className="terminal-dot bg-green-400" />
                  <div className="text-[10px] font-mono text-muted-foreground ml-2">testai-gurukulam • 78 lessons</div>
                </div>
                <div className="terminal-body">
                  <div className="mb-3 text-primary font-bold">$ teach-ai --track ai-foundations</div>
                  <div className="mb-2">
                    <span className="text-accent">Loading</span> 78 lessons across 15 tracks...
                  </div>
                  <div className="mb-2">
                    <span className="text-amber-400">Each lesson:</span> 4000-7000+ words, pure English
                  </div>
                  <div className="mb-3">
                    <span className="text-emerald-400">✓</span> Animated diagrams for every concept
                  </div>
                  <div className="flex gap-2 mb-3">
                    {tracks.slice(0, 5).map(t => (
                      <div key={t.slug} className="flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px]">
                        <span>{t.icon}</span>
                        <span className="text-foreground">{t.title.split(" ")[0]}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-emerald-400 font-bold">
                    → Ready! 500,000+ testers learning AI
                  </div>
                  <div className="mt-2 h-4 w-0.5 bg-foreground animate-[blink_1s_infinite]" />
                </div>
              </div>

              {/* Floating badges */}
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -right-3 -top-3 hidden sm:flex items-center gap-1.5 rounded-xl glass shadow-soft px-3 py-1.5 text-[10px] font-bold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live • 78 lessons
              </motion.div>
              <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 5, repeat: Infinity }} className="absolute -left-3 bottom-8 hidden sm:flex items-center gap-1.5 rounded-xl glass shadow-soft px-3 py-1.5 text-[10px] font-bold">
                ✨ 10th-class simple
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ TRACKS — Neural Cards ═══ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{d.tracksTitle}</h2>
            <p className="text-muted-foreground mt-1 text-[15px]">{d.tracksSubtitle}</p>
          </div>
          <Link href="/tracks" className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-1">
            {d.viewAll} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tracks.map((t, i) => (
            <motion.div key={t.slug} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04, duration: 0.5 }}>
              <Link href={`/tracks/${t.slug}`} className="group block card-neural overflow-hidden">
                <div className={`h-24 bg-gradient-to-br ${t.gradient} p-4 relative overflow-hidden`}>
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/15 blur-2xl" />
                  <div className="relative">
                    <div className="h-8 w-8 rounded-lg bg-white/15 backdrop-blur flex items-center justify-center text-base border border-white/20">{t.icon}</div>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur border border-white/20 px-2 py-0.5 text-[10px] font-bold text-white">
                      {t.category === "aiml" ? "AIML" : t.category === "llm" ? "LLM" : "Prompt"} • {t.lessons} lessons
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-bold text-[15px] leading-tight">{t.title}</div>
                  <div className="text-sm text-muted-foreground leading-relaxed mt-1 line-clamp-2">{t.description}</div>
                  <div className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary group-hover:gap-1.5 transition-all">
                    {d.startTrack} <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ WHY — Unique Value Props ═══ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="card-neural p-6 sm:p-8 lg:p-10 shadow-soft">
          <div className="max-w-xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{d.why.title}</h2>
            <p className="text-muted-foreground mt-1.5 text-[15px]">{d.why.subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {d.why.cards.map((card, i) => (
              <motion.div key={card.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.4 }}>
                <div className="rounded-xl bg-muted/50 p-5 border border-border/50 card-hover h-full">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-base mb-3">{card.icon}</div>
                  <div className="font-bold text-sm">{card.title}</div>
                  <div className="text-sm text-muted-foreground leading-relaxed mt-1">{card.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">How It Works</h2>
          <p className="text-muted-foreground mt-1.5 max-w-md mx-auto text-[15px]">Learn AI in 4 simple steps — from zero to shipping.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: "01", icon: "📚", title: "Pick a Track", desc: "AI Foundations, ML, DL, NLP, LLM — start anywhere." },
            { step: "02", icon: "📖", title: "Read the Lesson", desc: "AI Teacher Shamshuddin explains with stories and analogies." },
            { step: "03", icon: "🔬", title: "Apply Tester Lens", desc: "Every lesson has a testing angle — drift, bias, hallucination." },
            { step: "04", icon: "⚡", title: "Play in Playground", desc: "Interactive demos — metrics, tokens, cost, drift simulator." },
          ].map((item, i) => (
            <motion.div key={item.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }} className="relative">
              <div className="card-neural p-5 text-center h-full">
                <div className="text-3xl font-extrabold gradient-text opacity-25 mb-1">{item.step}</div>
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="font-bold text-sm">{item.title}</div>
                <div className="text-sm text-muted-foreground leading-relaxed mt-1.5">{item.desc}</div>
              </div>
              {i < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gradient-to-r from-primary to-accent rounded-full z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ AUTHOR ═══ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-[#00c9a7] via-[#06b6d4] to-[#818cf8] p-[1px]">
          <div className="rounded-[15px] bg-card p-6 sm:p-8 lg:p-10">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/8 border border-primary/15 px-3 py-1 text-xs font-bold text-primary mb-4">
                  {d.author.role}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{d.author.name}</h3>
                <p className="text-muted-foreground leading-relaxed mt-3 max-w-xl text-[15px]">{d.author.bio}</p>
                <div className="flex flex-wrap gap-3 mt-5">
                  <a href="https://instagram.com/shamshutalks" target="_blank" className="btn-neural btn-neural-primary text-sm">
                    Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a href="https://youtube.com/@shamshutalks" target="_blank" className="btn-neural btn-neural-secondary text-sm">
                    YouTube <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="rounded-xl bg-muted/50 border border-border/50 p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#00c9a7] to-[#06b6d4] flex items-center justify-center text-[#0a0b0e] font-extrabold text-sm">SS</div>
                  <div>
                    <div className="font-bold text-sm">Shamshuddin Shaik</div>
                    <div className="text-[11px] text-muted-foreground">AI Teacher • 15+ yrs • For Testers</div>
                  </div>
                </div>
                <div className="space-y-2.5 text-sm">
                  {[
                    ["AI Teacher", "explains AI like a story, not a textbook."],
                    ["For Software Employees", "every lesson has a Tester Lens."],
                    ["English Only", "clear, simple explanations for everyone."],
                  ].map(([b, rest]) => (
                    <div key={b} className="flex gap-2.5"><span className="text-primary font-bold">▸</span><span><b>{b}</b> — {rest}</span></div>
                  ))}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[["78", "Lessons"], ["15", "Tracks"], ["∞", "Curiosity"]].map(([v, l]) => (
                    <div key={l} className="rounded-lg bg-card border border-border p-2.5">
                      <div className="font-extrabold gradient-text text-lg">{v}</div>
                      <div className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURED LESSONS ═══ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-extrabold tracking-tight flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" /> Featured lessons</h3>
          <Link href="/tracks" className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-1">Browse all <ChevronRight className="h-3.5 w-3.5" /></Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {lessons.slice(0, 6).map(l => (
            <Link key={`${l.trackSlug}-${l.slug}`} href={`/learn/${l.trackSlug}/${l.slug}`} className="card-neural p-4">
              <div className="text-[10px] font-bold text-primary uppercase tracking-widest">{l.trackTitle}</div>
              <div className="font-bold text-[15px] leading-tight mt-0.5 line-clamp-2">{l.title}</div>
              <div className="text-sm text-muted-foreground line-clamp-2 mt-1">{l.excerpt?.slice(0, 200) || ""}</div>
              <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
                <span className="px-2 py-0.5 rounded-md bg-muted border border-border font-bold">{l.readingMinutes} min</span>
                <span className="ml-auto inline-flex items-center gap-0.5 font-bold text-foreground">Read <ArrowRight className="h-3 w-3" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
