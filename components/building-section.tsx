import { building } from '@/constants/data'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import SectionHeading from './section-heading'

type Item = (typeof building)[number]

function LiveDot() {
  return (
    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
      <span className="live-ping bg-foreground/60 absolute inline-flex h-full w-full rounded-full" />
      <span className="bg-foreground relative inline-flex h-1.5 w-1.5 rounded-full" />
    </span>
  )
}

function BuildingCard({ item }: { item: Item }) {
  const link = 'link' in item ? item.link : undefined

  const inner = (
    <>
      <span className="font-geist-mono text-muted-foreground flex items-center gap-2 text-[10px] tracking-[0.16em] uppercase">
        <LiveDot />
        {item.status}
      </span>
      <span className="mt-4 flex items-baseline justify-between gap-3">
        <span className="text-foreground text-lg font-medium tracking-tight">
          {item.title}
        </span>
        {link && (
          <ArrowUpRight
            size={15}
            className="text-muted-foreground group-hover:text-foreground shrink-0 translate-y-0.5 opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
          />
        )}
      </span>
      <span className="text-muted-foreground mt-2 block text-[13px] leading-relaxed">
        {item.description}
      </span>
      <span className="font-geist-mono text-muted-foreground mt-4 block text-[11px] tracking-wide">
        {item.skills.join(' · ')}
      </span>
    </>
  )

  const cardClass =
    'group border-border/80 bg-background/40 flex flex-col rounded-2xl border p-5 backdrop-blur-md transition-[border-color,background-color,transform] duration-300'

  if (link) {
    return (
      <Link
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`${cardClass} hover:border-foreground/30 hover:bg-background/60 hover:-translate-y-0.5`}
      >
        {inner}
      </Link>
    )
  }

  return <div className={cardClass}>{inner}</div>
}

export default function BuildingSection() {
  return (
    <section>
      <SectionHeading index="01" title="Currently Building" />
      <div className="grid gap-3 sm:grid-cols-2">
        {building.map((item) => (
          <BuildingCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  )
}
