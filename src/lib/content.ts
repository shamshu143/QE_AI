import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { readingTime } from "./utils"

const ROOT = path.resolve(process.cwd(), "..")
const AIML_ROOT = path.join(ROOT, "1 - AIML-Foundations")
const LLM_ROOT = path.join(ROOT, "2 - LLM-Foundations")

export type Lesson = {
  slug: string
  title: string
  fileName: string
  filePath: string
  trackSlug: string
  trackTitle: string
  category: "aiml" | "llm"
  order: number
  content: string
  excerpt: string
  readingMinutes: number
  rawTitle: string
}

// Map folder names to track slugs
const AIML_MAP: Record<string, { slug: string; title: string }> = {
  "1 - AI_ML_DL_GenAI_AIAgents_AgenticAI": { slug: "ai-foundations", title: "AI Foundations" },
  "2 - Core ML Concepts": { slug: "core-ml", title: "Core ML Concepts" },
  "3 - Deep Learning Basics": { slug: "deep-learning", title: "Deep Learning Basics" },
  "4 - NLP Basics": { slug: "nlp-basics", title: "NLP Basics" },
  "5 -  Data Handling": { slug: "data-handling", title: "Data Handling" },
  "6 - AI & ML Systems": { slug: "ai-systems", title: "AI & ML Systems" },
}

const LLM_MAP: Record<string, { slug: string; title: string }> = {
  "1 - How LLMs Actually Work": { slug: "llm-core", title: "How LLMs Work" },
  "2 - LLM Works": { slug: "llm-core", title: "How LLMs Work" },
  "3 -  Inference Parameters": { slug: "llm-inference", title: "Inference & Tokens" },
  "4 - Context Window & Tokens": { slug: "llm-inference", title: "Inference & Tokens" },
  "5 - Open-Source LLM Landscape": { slug: "llm-ecosystem", title: "Open-Source & APIs" },
  "6 - LLM Failure Modes": { slug: "llm-production", title: "Failure & Structured Outputs" },
  "7 - LLM APIs": { slug: "llm-ecosystem", title: "Open-Source & APIs" },
  "8 -  Structured Outputs": { slug: "llm-production", title: "Failure & Structured Outputs" },
}

function slugifyFile(name: string) {
  // Remove .md, remove leading number like "1 - " or "4- " or "3- "
  let base = name.replace(/\.md$/i, "")
  base = base.replace(/^\s*\d+\s*[-–—]\s*/, "")
  base = base.trim().toLowerCase()
  base = base.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  return base || "lesson"
}

function extractTitle(content: string, fileName: string) {
  const m = content.match(/^#\s+(.+)$/m)
  if (m) return m[1].replace(/^[^\w]*/, "").trim().slice(0, 120)
  // fallback to filename
  let base = fileName.replace(/\.md$/i, "").replace(/^\s*\d+\s*[-–—]\s*/, "").trim()
  return base
}

function excerptFrom(content: string) {
  // first paragraph after title
  const lines = content.split("\n").filter(l => l.trim() && !l.startsWith("#") && !l.startsWith("---") && !l.startsWith("!") && !l.startsWith("["))
  return lines.slice(0, 2).join(" ").slice(0, 180) + (lines.join(" ").length > 180 ? "…" : "")
}

function walkLessons(): Lesson[] {
  const lessons: Lesson[] = []

  const scan = (root: string, map: Record<string, { slug: string; title: string }>, category: "aiml" | "llm") => {
    if (!fs.existsSync(root)) return
    const subfolders = fs.readdirSync(root, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)
    for (const folder of subfolders) {
      const mapping = map[folder]
      if (!mapping) continue
      const folderPath = path.join(root, folder)
      const files = fs.readdirSync(folderPath).filter(f => f.toLowerCase().endsWith(".md"))
      for (const file of files) {
        const filePath = path.join(folderPath, file)
        const raw = fs.readFileSync(filePath, "utf-8")
        const parsed = matter(raw)
        const content = parsed.content || raw
        const title = extractTitle(content, file)
        const slug = slugifyFile(file)
        // order from leading number
        const orderMatch = file.match(/^\s*(\d+)/)
        const order = orderMatch ? parseInt(orderMatch[1], 10) : 99
        lessons.push({
          slug,
          title,
          fileName: file,
          filePath,
          trackSlug: mapping.slug,
          trackTitle: mapping.title,
          category,
          order,
          content,
          excerpt: excerptFrom(content),
          readingMinutes: readingTime(content),
          rawTitle: title,
        })
      }
    }
  }

  scan(AIML_ROOT, AIML_MAP, "aiml")
  scan(LLM_ROOT, LLM_MAP, "llm")

  // sort by track order then lesson order
  const trackOrder = ["ai-foundations", "core-ml", "deep-learning", "nlp-basics", "data-handling", "ai-systems", "llm-core", "llm-inference", "llm-ecosystem", "llm-production"]
  lessons.sort((a, b) => {
    const ai = trackOrder.indexOf(a.trackSlug)
    const bi = trackOrder.indexOf(b.trackSlug)
    if (ai !== bi) return ai - bi
    if (a.order !== b.order) return a.order - b.order
    return a.slug.localeCompare(b.slug)
  })

  // deduplicate slugs within same track by appending suffix if needed
  const seen = new Map<string, number>()
  for (const l of lessons) {
    const key = `${l.trackSlug}::${l.slug}`
    const count = seen.get(key) || 0
    if (count > 0) {
      l.slug = `${l.slug}-${count + 1}`
    }
    seen.set(key, count + 1)
  }

  return lessons
}

let cached: Lesson[] | null = null
export function getAllLessons(): Lesson[] {
  if (cached) return cached
  try {
    cached = walkLessons()
  } catch {
    cached = []
  }
  return cached
}

export function getLesson(trackSlug: string, lessonSlug: string): Lesson | undefined {
  return getAllLessons().find(l => l.trackSlug === trackSlug && l.slug === lessonSlug)
}

export function getLessonsByTrack(trackSlug: string): Lesson[] {
  return getAllLessons().filter(l => l.trackSlug === trackSlug)
}

export function searchLessons(query: string): Lesson[] {
  const q = query.toLowerCase().trim()
  if (!q) return []
  return getAllLessons().filter(l =>
    l.title.toLowerCase().includes(q) ||
    l.excerpt.toLowerCase().includes(q) ||
    l.trackTitle.toLowerCase().includes(q) ||
    l.content.toLowerCase().includes(q.slice(0, 30))
  ).slice(0, 12)
}
