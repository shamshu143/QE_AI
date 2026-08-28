import Link from "next/link"
import { notFound } from "next/navigation"
import { lessons } from "@/lib/lessons"
import { getLesson, getLessonsByTrack } from "@/lib/lessons-server"
import { trackBySlug } from "@/lib/tracks"
import { Markdown } from "@/components/markdown"
import { LessonClient } from "@/components/lesson-client"

export function generateStaticParams() {
  return lessons.map(l => ({ track: l.trackSlug, lesson: l.slug }))
}

export default async function LessonPage({ params }: { params: Promise<{ track: string; lesson: string }> }) {
  const { track, lesson } = await params
  const l = getLesson(track, lesson)
  if (!l) return notFound()
  const t = trackBySlug(track)
  const trackLessons = getLessonsByTrack(track)
  const idx = trackLessons.findIndex(x => x.slug === lesson)
  const prev = idx > 0 ? trackLessons[idx - 1] : null
  const next = idx < trackLessons.length - 1 ? trackLessons[idx + 1] : null

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/tracks" className="hover:text-foreground">Tracks</Link>
        <span>›</span>
        <Link href={`/tracks/${track}`} className="hover:text-foreground">{t?.title || track}</Link>
        <span>›</span>
        <span className="text-foreground font-medium truncate">{l.title}</span>
      </div>

      <LessonClient lesson={l} track={t} prev={prev} next={next} trackLessons={trackLessons} idx={idx} />
    </div>
  )
}
