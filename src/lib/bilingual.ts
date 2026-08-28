/**
 * Content Engine — TestAI Gurukulam (V3)
 * 
 * English-only content delivery. All lessons are authored in clear, readable English.
 */

import type { Lesson } from "./lessons"

/**
 * Get the display content for a lesson.
 * All content is in English.
 */
export function getDisplayContent(lesson: Lesson): string {
  return lesson.contentEn
}

/**
 * Get the first paragraph summary for previews.
 */
export function getFirstParagraph(content: string): string {
  const lines = content.split("\n").filter(l => l.trim() && !l.startsWith("#") && !l.startsWith("---"))
  return lines.slice(0, 2).join(" ").replace(/\*\*/g, "").slice(0, 200)
}
