import { education, extras } from '@/constants/data'

export default function EducationSection() {
  const edu = education[0]
  const extra = extras[0]
  return (
    <section
      aria-label="Education and community"
      className="grid grid-cols-12 gap-x-4 gap-y-10 px-5 md:px-8"
    >
      <div className="col-span-12 md:col-span-5 md:col-start-4">
        <h2 className="text-muted-foreground text-sm">Education</h2>
        <p className="mt-3 text-2xl leading-tight font-medium tracking-[-0.02em] md:text-3xl">
          {edu.degree.replace('BTech - ', 'B.Tech in ')}
        </p>
        <p className="text-muted-foreground mt-2">
          {edu.institution}, {edu.location}. {edu.year.replace(' - ', ' to ')}
        </p>
      </div>
      <div className="col-span-12 md:col-span-4">
        <h2 className="text-muted-foreground text-sm">Community</h2>
        <p className="mt-3 text-2xl leading-tight font-medium tracking-[-0.02em] md:text-3xl">
          {extra.role}, {extra.organization.replace(' (GDSC)', '')}
        </p>
        <p className="text-muted-foreground mt-2">{extra.institution}</p>
      </div>
    </section>
  )
}
