import type { SVGProps } from 'react'
import { LOGO_PATH } from '@/lib/brand'

/** Personal mark: a block with soft bell-shaped notches top and bottom. */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d={LOGO_PATH} />
    </svg>
  )
}
