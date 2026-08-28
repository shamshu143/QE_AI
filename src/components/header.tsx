"use client"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { dict } from "@/lib/dictionary"
import { Search, Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react"
import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { motion, AnimatePresence } from "framer-motion"

export function Header() {
  const { searchQuery, setSearchQuery } = useStore()
  const d = dict.en
  const { theme, setTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setMounted(true), [])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ease-out ${scrolled ? "glass shadow-soft" : "bg-transparent"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#00d68f] to-[#06b6d4] flex items-center justify-center text-[#111214] font-extrabold text-sm tracking-tight shadow-md shadow-emerald-600/20 group-hover:shadow-emerald-600/30 transition-shadow">
              T<span className="text-cyan-800">AI</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-extrabold text-sm leading-none tracking-tight">TestAI Gurukulam</div>
              <div className="text-[10px] text-muted-foreground font-medium tracking-wide mt-0.5">by Shamshuddin Shaik</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {[ 
              { href: "/tracks", label: d.nav.tracks },
              { href: "/playground", label: d.nav.playground },
              { href: "/glossary", label: d.nav.glossary },
              { href: "/about", label: d.nav.about },
            ].map(item => (
              <Link key={item.href} href={item.href} className="px-3.5 py-2 rounded-lg text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-200">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Search */}
          <div className="hidden md:flex items-center flex-1 max-w-[280px] mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={d.searchPlaceholder}
                className="w-full h-8 pl-8 pr-3 rounded-lg bg-muted/70 border border-transparent text-[13px] placeholder:text-muted-foreground/60 focus:border-primary/30 focus:bg-card focus:ring-2 focus:ring-primary/10 focus:outline-none transition-all duration-200"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="h-8 w-8 rounded-lg bg-muted/70 hover:bg-muted border border-transparent hover:border-border flex items-center justify-center transition-all duration-200"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>
            )}

            <a
              href="https://instagram.com/shamshutalks"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex h-8 px-3 rounded-lg bg-gradient-to-r from-[#00d68f] to-[#06b6d4] text-[#111214] text-[11px] font-bold items-center gap-1 hover:opacity-90 transition-all shadow-sm shadow-emerald-600/20"
            >
              @shamshutalks <ArrowUpRight className="h-3 w-3" />
            </a>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden h-8 w-8 rounded-lg bg-muted/70 border border-transparent hover:border-border flex items-center justify-center transition-all">
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={d.searchPlaceholder}
              className="w-full h-8 pl-8 pr-3 rounded-lg bg-muted/70 border border-transparent text-[13px] placeholder:text-muted-foreground/60 focus:border-primary/30 focus:bg-card focus:ring-2 focus:ring-primary/10 focus:outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-border bg-card/95 backdrop-blur-xl overflow-hidden"
          >
            <nav className="px-4 py-3 flex flex-col gap-0.5">
              {[
                { href: "/", label: d.nav.learn },
                { href: "/tracks", label: d.nav.tracks },
                { href: "/playground", label: d.nav.playground },
                { href: "/glossary", label: d.nav.glossary },
                { href: "/about", label: d.nav.about },
              ].map(item => (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-muted transition-colors">
                  {item.label}
                </Link>
              ))}
              <a href="https://instagram.com/shamshutalks" target="_blank" className="mt-1.5 h-9 rounded-lg bg-gradient-to-r from-[#00d68f] to-[#06b6d4] text-[#111214] flex items-center justify-center font-bold text-sm gap-1">
                Follow @shamshutalks <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
