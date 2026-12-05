import { skills } from '@/constants/data'
import SectionHeading from './section-heading'

const groups: { label: string; items: string[] }[] = [
  { label: 'Frontend and mobile', items: skills.frontend },
  { label: 'Backend', items: skills.backend },
  { label: 'Data and cloud', items: skills.databaseAndCloud },
  { label: 'Languages', items: skills.languages },
  { label: 'Tooling and DevOps', items: skills.devops },
]

export default function SkillsSection() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="scroll-mt-20">
      <SectionHeading id="stack-title" title="Stack" />
      <dl className="mt-10 md:mt-14">
        {groups.map((g) => (
          <div
            key={g.label}
            className="border-border grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-t px-5 py-5 last:border-b md:px-8"
          >
            <dt className="text-muted-foreground col-span-12 text-sm md:col-span-3">
              {g.label}
            </dt>
            <dd className="col-span-12 text-[clamp(1.375rem,2.6vw,2.5rem)] leading-tight font-medium tracking-[-0.03em] md:col-span-9">
              {g.items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
