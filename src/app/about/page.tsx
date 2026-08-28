"use client"
import { dict } from "@/lib/dictionary"

export default function AboutPage() {
  const d = dict.en
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-3 py-1 text-[11px] font-bold text-primary mb-4">
          AI Teacher • Software Tester
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{d.about.title}</h1>
        <p className="text-muted-foreground mt-1.5 text-lg">{d.about.subtitle} — @shamshutalks</p>

        <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-elevated">
          <div className="flex gap-4 items-start">
            <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-[#00d68f] to-[#06b6d4] flex items-center justify-center text-[#111214] font-extrabold text-xl shrink-0 shadow-md shadow-emerald-600/20">SS</div>
            <div>
              <div className="font-extrabold text-xl">Shamshuddin Shaik</div>
              <div className="text-sm text-muted-foreground">AI Teacher • Software Tester • Content Creator</div>
              <div className="flex gap-2 mt-2">
                <a href="https://instagram.com/shamshutalks" target="_blank" className="text-xs px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#00d68f] to-[#06b6d4] text-[#111214] font-bold">Instagram @shamshutalks</a>
                <a href="https://youtube.com/@shamshutalks" target="_blank" className="text-xs px-3 py-1.5 rounded-lg bg-card border border-border font-bold">YouTube @shamshutalks</a>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed">
            <p>
              I am Shamshuddin Shaik — Software Tester, AI Teacher. My mission is simple: make AI understandable for every software employee, even a 10th-class student. With stories, analogies, and visuals in clear English.
            </p>
            <p className="text-muted-foreground">
              This site has 78 lessons across 15 tracks — from AI basics to advanced prompt engineering. Every lesson has a Tester Lens: How to test this? — because we are testers, and we will test the future.
            </p>
            <p className="text-muted-foreground">
              All content comes from a deep knowledge base covering AIML Foundations, LLM Foundations, and Prompt Engineering. We have turned it into a premium, modern, 2026-grade learning experience — every lesson is 4,000+ words of clear, in-depth English.
            </p>
          </div>

          <div className="mt-6 grid sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 p-4 text-center card-hover">
              <div className="text-3xl font-black gradient-text">78</div>
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-1">Lessons</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-accent/5 to-blue-500/5 border border-accent/10 p-4 text-center card-hover">
              <div className="text-3xl font-black gradient-text">15</div>
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-1">Tracks</div>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/10 p-4 text-center card-hover">
              <div className="text-3xl font-black gradient-text">4K+</div>
              <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mt-1">Words Each</div>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-gradient-to-br from-[#00d68f] to-[#06b6d4] p-[1px]">
            <div className="rounded-[10px] bg-card p-5">
              <div className="font-bold text-sm">Follow the journey</div>
              <div className="text-sm text-muted-foreground mt-1">Daily AI breakdowns, reels, and threads — for testers, in English.</div>
              <div className="flex gap-2 mt-3">
                <a href="https://instagram.com/shamshutalks" target="_blank" className="h-8 px-3 rounded-lg bg-gradient-to-r from-[#00d68f] to-[#06b6d4] text-[#111214] text-[11px] font-bold inline-flex items-center">Instagram</a>
                <a href="https://youtube.com/@shamshutalks" target="_blank" className="h-8 px-3 rounded-lg bg-card border border-border text-[11px] font-bold inline-flex items-center">YouTube</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
