// Inline SVG noise: hard black/white, fully opaque pixels (like a dissolve
// texture) so it reads as crisp grain. No external request.
const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='512' height='512'><filter id='n' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncR type='discrete' tableValues='0 1'/><feFuncG type='discrete' tableValues='0 1'/><feFuncB type='discrete' tableValues='0 1'/><feFuncA type='linear' slope='0' intercept='1'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`

const NOISE = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`

export default function GrainAnimation() {
  return (
    <div
      aria-hidden="true"
      className="grain pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      <div
        className="grain-layer absolute -inset-[100%] opacity-[0.05] dark:opacity-[0.02]"
        style={{ backgroundImage: NOISE }}
      />
    </div>
  )
}
