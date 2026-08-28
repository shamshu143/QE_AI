"use client"
import Link from "next/link"
import { useState, useEffect } from "react"
import { trackBySlug } from "@/lib/tracks"
import { getLessonsByTrack } from "@/lib/lessons"
import { ArrowLeft, Clock, BookOpen } from "lucide-react"

export default function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const [trackSlug, setTrackSlug] = useState<string | null>(null)
  
  useEffect(() => { params.then(p => setTrackSlug(p.track)) }, [params])
  
  if (!trackSlug) return null
  const t = trackBySlug(trackSlug)
  if (!t) return null
  const lessonList = getLessonsByTrack(trackSlug)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/tracks" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to tracks
      </Link>

      <div className={`rounded-2xl bg-gradient-to-br ${t.gradient} p-6 sm:p-8 text-white relative overflow-hidden shadow-elevated`}>
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-10 bottom-0 text-[120px] opacity-10 leading-none">{t.icon}</div>
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-lg bg-white/15 backdrop-blur border border-white/20 px-3 py-1 text-[11px] font-bold">
            {t.category === "aiml" ? "AIML Foundations" : t.category === "llm" ? "LLM Foundations" : "Prompt Engineering"} · {lessonList.length} lessons
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">{t.title}</h1>
          <p className="text-white/80 mt-2 max-w-2xl leading-relaxed">{t.description}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-2.5">
        {lessonList.map((l, idx) => (
          <Link key={l.slug} href={`/learn/${t.slug}/${l.slug}`} className="group flex gap-4 p-4 sm:p-5 rounded-xl border border-border bg-card card-hover duration-300">
            <div className="h-10 w-10 rounded-lg bg-muted border border-border flex items-center justify-center font-extrabold text-sm shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#00d68f] group-hover:to-[#06b6d4] group-hover:text-[#111214] group-hover:border-transparent transition-all duration-300">
              {idx + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors line-clamp-2">{l.title}</div>
              <div className="text-sm text-muted-foreground line-clamp-2 mt-1">{l.excerpt?.slice(0, 200) || ""}</div>
              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {l.readingMinutes} min</span>
                <span className="inline-flex items-center gap-1"><BookOpen className="h-3 w-3" /> Lesson {idx + 1}</span>
              </div>
            </div>
            <div className="hidden sm:flex items-center text-muted-foreground group-hover:text-primary transition-colors">
              <span className="text-sm font-bold">Open →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
