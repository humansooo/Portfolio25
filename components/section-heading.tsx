export default function SectionHeading({
  title,
  count,
  id,
}: {
  title: string
  count?: number
  id?: string
}) {
  return (
    <h2
      id={id}
      className="display flex items-start gap-[0.08em] px-5 text-[clamp(4.5rem,15vw,15rem)] font-black md:px-8"
    >
      {title}
      {count !== undefined && (
        <span className="text-cobalt dark:text-lilac font-sans text-[clamp(1rem,1.6vw,1.5rem)] leading-none font-medium tracking-normal normal-case tabular-nums">
          ({count})
        </span>
      )}
    </h2>
  )
}
