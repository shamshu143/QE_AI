"use client"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"

export function Markdown({ content }: { content: string }) {
  return (
    <div suppressHydrationWarning className="prose prose-zinc dark:prose-invert max-w-none
      prose-headings:scroll-mt-20
      prose-h1:text-3xl prose-h1:font-black prose-h1:tracking-tight prose-h1:mt-8 prose-h1:mb-4
      prose-h2:text-2xl prose-h2:font-bold prose-h2:tracking-tight prose-h2:mt-8 prose-h2:mb-3 prose-h2:pb-2 prose-h2:border-b prose-h2:border-border
      prose-h3:text-xl prose-h3:font-bold prose-h3:mt-6 prose-h3:mb-2
      prose-h4:text-lg prose-h4:font-semibold prose-h4:mt-4 prose-h4:mb-2
      prose-p:text-[15px] prose-p:leading-relaxed prose-p:text-foreground/90
      prose-li:text-[15px] prose-li:leading-relaxed
      prose-strong:font-bold prose-strong:text-foreground
      prose-code:text-violet-600 dark:prose-code:text-violet-300 prose-code:font-mono prose-code:text-[0.85em] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:bg-violet-500/10
      prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-border prose-pre:rounded-xl prose-pre:p-4 prose-pre:overflow-x-auto
      prose-blockquote:border-l-violet-500 prose-blockquote:bg-violet-500/5 prose-blockquote:rounded-r-xl prose-blockquote:py-3 prose-blockquote:px-5
      prose-a:text-violet-600 dark:prose-a:text-violet-400 prose-a:no-underline hover:prose-a:underline
      prose-hr:border-border prose-hr:my-8
      prose-table:text-sm
      prose-th:bg-muted prose-th:font-semibold prose-th:px-4 prose-th:py-2
      prose-td:px-4 prose-td:py-2
      max-w-none
    ">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
        {content}
      </ReactMarkdown>
    </div>
  )
}
