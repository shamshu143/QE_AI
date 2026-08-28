"use client"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { dict } from "@/lib/dictionary"
import { Heart, ArrowUp, ExternalLink } from "lucide-react"
import { useState, useEffect } from "react"

export function Footer() {
  const d = dict.en
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <footer className="relative mt-24 border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Brand */}
            <div className="md:col-span-5">
              <Link href="/" className="flex items-center gap-2.5 mb-4 group">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#00d68f] to-[#06b6d4] flex items-center justify-center text-[#111214] font-extrabold text-sm shadow-md shadow-emerald-600/20">
                  T<span className="text-cyan-800">AI</span>
                </div>
                <div>
                  <div className="font-extrabold text-sm tracking-tight">TestAI Gurukulam</div>
                  <div className="text-[10px] text-muted-foreground font-medium">by Shamshuddin Shaik</div>
                </div>
              </Link>
              <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-5">
                {d.footer.tagline}
              </p>
              <div className="flex gap-2">
                <a href="https://instagram.com/shamshutalks" target="_blank" rel="noopener noreferrer"
                  className="h-8 px-3 rounded-lg bg-muted text-[11px] font-bold flex items-center gap-1.5 hover:bg-primary hover:text-white transition-all duration-200">
                  <ExternalLink className="h-3 w-3" /> Instagram
                </a>
                <a href="https://youtube.com/@shamshutalks" target="_blank" rel="noopener noreferrer"
                  className="h-8 px-3 rounded-lg bg-muted text-[11px] font-bold flex items-center gap-1.5 hover:bg-red-500 hover:text-white transition-all duration-200">
                  <ExternalLink className="h-3 w-3" /> YouTube
                </a>
              </div>
            </div>

            {/* Learn */}
            <div className="md:col-span-3">
              <div className="font-extrabold text-xs uppercase tracking-widest text-muted-foreground mb-4">Learn</div>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                {[
                  { href: "/tracks", label: "Tracks" },
                  { href: "/playground", label: "Playground" },
                  { href: "/glossary", label: "Glossary" },
                  { href: "/about", label: "About" },
                ].map(item => (
                  <Link key={item.href} href={item.href} className="hover:text-foreground transition-colors w-fit">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Tracks */}
            <div className="md:col-span-4">
              <div className="font-extrabold text-xs uppercase tracking-widest text-muted-foreground mb-4">Tracks</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
                {[
                  { href: "/tracks/ai-foundations", label: "AI Foundations" },
                  { href: "/tracks/core-ml", label: "Core ML" },
                  { href: "/tracks/deep-learning", label: "Deep Learning" },
                  { href: "/tracks/nlp-fundamentals", label: "NLP" },
                  { href: "/tracks/data-handling", label: "Data Handling" },
                  { href: "/tracks/ai-systems", label: "AI Systems" },
                  { href: "/tracks/how-llms-work", label: "How LLMs Work" },
                  { href: "/tracks/inference-tokens", label: "Inference" },
                  { href: "/tracks/open-source-llms", label: "Open-Source" },
                  { href: "/tracks/llm-failure-modes", label: "Failure Modes" },
                  { href: "/tracks/llm-apis-structured", label: "LLM APIs" },
                  { href: "/tracks/prompt-engineering", label: "Prompt Eng." },
                  { href: "/tracks/prompt-patterns", label: "Prompt Patterns" },
                  { href: "/tracks/prompt-structure-tools", label: "Prompt Tools" },
                  { href: "/tracks/engineering-beyond-prompts", label: "Beyond Prompts" },
                ].map(item => (
                  <Link key={item.href} href={item.href} className="hover:text-foreground transition-colors">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-1.5">
              {d.footer.rights}
              <span className="mx-1">·</span>
              <span className="flex items-center gap-1">Built with <Heart className="h-2.5 w-2.5 text-red-500 fill-red-500" /> for 500,000+ testers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Next.js 16 · React 19 · Tailwind v4
            </div>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 h-10 w-10 rounded-xl bg-gradient-to-br from-[#00d68f] to-[#06b6d4] text-[#111214] shadow-lg shadow-emerald-600/30 flex items-center justify-center hover:scale-105 transition-all duration-200 animate-fade-up"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </>
  )
}
