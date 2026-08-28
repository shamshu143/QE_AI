// Lightweight index (no contentEn) for client-safe import
import index from "./lessons-index.json"

export type Lesson = {
  slug: string
  title: string
  fileName: string
  trackSlug: string
  trackTitle: string
  category: "aiml" | "llm" | "prompt"
  order: number
  contentEn: string
  excerpt: string
  readingMinutes: number
}

type LessonMeta = Omit<Lesson, "contentEn">

// Client-safe: search/listing (no heavy content, no fs)
export const lessons = index as LessonMeta[]
export function getLessonsByTrack(trackSlug: string) {
  return lessons.filter(l => l.trackSlug === trackSlug)
}
export function searchLessons(query: string) {
  const q = query.toLowerCase().trim()
  if (!q) return []
  return lessons.filter(l =>
    l.title.toLowerCase().includes(q) ||
    l.excerpt.toLowerCase().includes(q) ||
    l.trackTitle.toLowerCase().includes(q)
  ).slice(0, 12)
}

// Re-export server functions for convenience (but import from lessons-server directly in server components)
// import { getLesson, getLessonsByTrack } from "@/lib/lessons-server"
