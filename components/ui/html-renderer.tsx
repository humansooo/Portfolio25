'use client'

import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface HtmlRendererProps {
  content: string
  className?: string
}

const MAX_HEIGHT = 120 // ~4 lines of text

function processHtml(content: string) {
  return content
    .replace(/<br\s*\/?>/g, '<br />')
    .replace(/<ul>/g, "<ul class='mt-2 space-y-1.5'>")
    .replace(
      /<li>/g,
      '<li class=\'relative pl-5 text-sm before:absolute before:left-0 before:content-["—"] before:opacity-40\'>',
    )
    .replace(/<b>/g, "<b class='font-bold'>")
}

export function HtmlRenderer({ content, className }: HtmlRendererProps) {
  const [expanded, setExpanded] = useState(false)
  const [fullHeight, setFullHeight] = useState<number | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const containsHtml = content.includes('<')

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const measure = () => setFullHeight(el.scrollHeight)
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [content])

  const collapsible = fullHeight !== null && fullHeight > MAX_HEIGHT
  const collapsed = collapsible && !expanded

  return (
    <div className={cn(className)}>
      <div className="relative">
        <div
          ref={contentRef}
          className="overflow-hidden transition-[max-height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            maxHeight: !collapsible
              ? 'none'
              : collapsed
                ? `${MAX_HEIGHT}px`
                : `${fullHeight}px`,
            whiteSpace: containsHtml ? undefined : 'pre-wrap',
          }}
          {...(containsHtml
            ? { dangerouslySetInnerHTML: { __html: processHtml(content) } }
            : { children: content })}
        />
        <div
          aria-hidden="true"
          className={cn(
            'from-background pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent transition-opacity duration-300',
            collapsed ? 'opacity-100' : 'opacity-0',
          )}
        />
      </div>
      {collapsible && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="font-geist-mono text-muted-foreground hover:text-foreground mt-3 cursor-pointer text-[11px] tracking-widest uppercase transition-colors duration-300"
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  )
}
