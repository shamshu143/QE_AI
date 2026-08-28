"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { dict } from "@/lib/dictionary"
import { tracks } from "@/lib/tracks"
import { lessons } from "@/lib/lessons"

export default function TracksPage() {
  const d = dict.en
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-2xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{d.tracksTitle}</h1>
        <p className="text-muted-foreground mt-1.5 text-[15px] leading-relaxed">{d.tracksSubtitle} — 78 lessons across 15 tracks. Pick a track or jump to any lesson.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tracks.map((t, i) => {
          const count = lessons.filter(l => l.trackSlug === t.slug).length
          return (
            <motion.div key={t.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Link href={`/tracks/${t.slug}`} className="group block rounded-2xl border border-border bg-card overflow-hidden card-hover card-glow">
                <div className={`h-28 bg-gradient-to-br ${t.gradient} p-5 relative overflow-hidden`}>
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
                  <div className="h-9 w-9 rounded-lg bg-white/15 backdrop-blur flex items-center justify-center text-lg border border-white/20">{t.icon}</div>
                  <div className="mt-3 inline-flex rounded-lg bg-white/15 backdrop-blur border border-white/20 px-2.5 py-1 text-[11px] font-bold text-white">
                    {count} lessons · {t.category === "aiml" ? "AIML" : t.category === "llm" ? "LLM" : "Prompt"}
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-bold text-[15px] leading-tight">{t.title}</div>
                  <div className="text-sm text-muted-foreground mt-1 line-clamp-2">{t.description}</div>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary group-hover:gap-2 transition-all">
                    {d.viewAll} <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
