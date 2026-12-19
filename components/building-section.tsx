import { building } from '@/constants/data'
import SectionHeading from './section-heading'

function LiveDot() {
  return (
    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
      <span className="live-ping bg-foreground/50 absolute inline-flex h-full w-full rounded-full" />
      <span className="bg-foreground relative inline-flex h-1.5 w-1.5 rounded-full" />
    </span>
  )
}

export default function BuildingSection() {
  return (
    <section>
      <SectionHeading index="01" title="Currently Building" />
      <div className="space-y-14">
        {building.map((item) => (
          <article key={item.title}>
            <p className="font-geist-mono text-muted-foreground flex items-center gap-2.5 text-[11px] tracking-widest uppercase">
              <LiveDot />
              {item.status}
            </p>
            <h3 className="mt-2.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <span className="text-foreground text-lg font-medium tracking-tight">
                {item.title}
              </span>
              <span className="display text-muted-foreground text-base italic">
                {item.org}
              </span>
            </h3>
            <p className="text-muted-foreground mt-3 max-w-[60ch] text-sm leading-relaxed">
              {item.description}
            </p>
            <p className="font-geist-mono text-muted-foreground/80 mt-4 text-[11px] tracking-wide">
              {item.skills.join(' · ')}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
