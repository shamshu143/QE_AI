import fs from "fs"
import path from "path"
import type { Lesson } from "./lessons"

// Server-only: loads lesson content from per-track JSON files on demand
const lessonsDir = path.join(process.cwd(), "src", "lib", "lessons")
const trackCache: Record<string, Lesson[]> = {}

function loadTrack(trackSlug: string): Lesson[] {
  if (trackCache[trackSlug]) return trackCache[trackSlug]
  const filePath = path.join(lessonsDir, `${trackSlug}.json`)
  if (!fs.existsSync(filePath)) return []
  trackCache[trackSlug] = JSON.parse(fs.readFileSync(filePath, "utf8")) as Lesson[]
  return trackCache[trackSlug]
}

// Lazy-load all lessons only when needed (e.g., generateStaticParams)
let _allLessons: Lesson[] | null = null
function getAllTrackLessons(): Lesson[] {
  if (_allLessons) return _allLessons
  const files = fs.readdirSync(lessonsDir).filter(f => f.endsWith(".json"))
  _allLessons = files.flatMap(f =>
    JSON.parse(fs.readFileSync(path.join(lessonsDir, f), "utf8"))
  ) as Lesson[]
  return _allLessons
}

export function getLesson(trackSlug: string, lessonSlug: string): Lesson | undefined {
  return loadTrack(trackSlug).find(l => l.slug === lessonSlug)
}

export function getLessonsByTrack(trackSlug: string): Lesson[] {
  return loadTrack(trackSlug)
}

export function getAllLessonsFull(): Lesson[] {
  return getAllTrackLessons()
}
