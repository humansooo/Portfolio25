import type { SVGProps } from 'react'

/** Personal mark: a block with soft bell-shaped notches top and bottom. */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M0 0H138C160 0 172 12 184 32L206 70C219 92 233 102 256 102C279 102 293 92 306 70L328 32C340 12 352 0 374 0H512V512H374C352 512 340 500 328 480L306 442C293 420 279 410 256 410C233 410 219 420 206 442L184 480C172 500 160 512 138 512H0Z" />
    </svg>
  )
}
