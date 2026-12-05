import { user } from '@/constants/data'

const links = [
  { label: 'GitHub', href: user.github },
  { label: 'LinkedIn', href: user.linkedin },
  { label: 'Call', href: `tel:${user.phone}` },
]

/**
 * Footer that is revealed from underneath the page: the outer box clips,
 * the inner panel is fixed to the viewport bottom.
 */
export default function ContactSection() {
  return (
    <div
      id="contact"
      data-surface="cobalt"
      className="relative h-[100svh] min-h-[600px]"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
    >
      <footer
        className="bg-cobalt text-paper fixed bottom-0 flex h-[100svh] min-h-[600px] w-full flex-col justify-between px-5 pt-24 pb-5 md:px-8 md:pb-6"
      >
        <div className="grid grid-cols-12 gap-x-4 gap-y-6">
          <h2 className="col-span-12 text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] md:col-span-7">
            Got a product that needs shipping? I’m open to full-time roles
            and contract work.
          </h2>
          <p className="text-paper/70 col-span-12 max-w-[34ch] md:col-span-3 md:col-start-10">
            Email is the fastest way to reach me. I usually reply within a day.
          </p>
        </div>

        <div>
          <a
            href={`mailto:${user.email}`}
            className="group display block text-[clamp(3.5rem,17vw,17rem)] leading-[0.8] font-black"
          >
            <span className="relative inline-block">
              Say hello
              <span className="bg-lilac absolute -bottom-[0.06em] left-0 h-[0.06em] w-full origin-left scale-x-0 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
            </span>
          </a>
          <a
            href={`mailto:${user.email}`}
            className="text-lilac mt-4 inline-block text-lg underline decoration-1 underline-offset-4 md:text-xl"
          >
            {user.email}
          </a>

          <div className="border-paper/25 mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-sm">
            <ul className="flex gap-6">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="hover:text-lilac transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-paper/70">
              © {new Date().getFullYear()} {user.name}
            </p>
            <a href="#top" className="hover:text-lilac transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
