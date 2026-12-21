import { ACCENT, BLUE, EDGES, FLOW, INTERFACE } from './layout'

/**
 * Lightweight 2D version of the hero: used for prerender, phones, reduced motion, Recruiter mode and no-WebGL.
 * With `assembled` toggling from false to true it plays the same flow-to-interface change with CSS transforms only.
 */
export function FlowFallback({
  assembled = true,
  animate = false,
}: {
  assembled?: boolean
  animate?: boolean
}) {
  const rects = assembled ? INTERFACE : FLOW
  return (
    <svg viewBox="-3.6 -2.3 7.2 4.6" aria-hidden className="h-full w-full overflow-visible">
      <g
        style={{
          transform: assembled ? 'rotate(-4deg) skewX(-6deg)' : 'none',
          transition: animate ? 'transform 1.4s cubic-bezier(.65,0,.35,1)' : undefined,
        }}
      >
        <g style={{ opacity: assembled ? 0 : 1, transition: animate ? 'opacity .6s ease' : undefined }}>
          {EDGES.map(([a, b], i) => {
            const A = FLOW[a]!
            const B = FLOW[b]!
            return (
              <line
                key={i}
                x1={A[0] + A[2] / 2 + 0.08}
                y1={-A[1]}
                x2={B[0] - B[2] / 2 - 0.08}
                y2={-B[1]}
                stroke="var(--blue)"
                strokeWidth={0.02}
              />
            )
          })}
        </g>
        {rects.map(([x, y, w, h], i) => (
          <rect
            key={i}
            x={-0.5}
            y={-0.5}
            width={1}
            height={1}
            rx={0.05}
            vectorEffect="non-scaling-stroke"
            fill={i === ACCENT ? 'var(--signal)' : i === BLUE ? 'var(--blue)' : 'var(--surface)'}
            fillOpacity={assembled ? (i === ACCENT || i === BLUE ? 1 : 0.85) : 0.15}
            stroke="var(--blue)"
            strokeWidth={1.2}
            style={{
              transform: `translate(${x}px, ${-y}px) scale(${w}, ${h})`,
              transition: animate
                ? `transform 1.4s cubic-bezier(.65,0,.35,1) ${i * 60}ms, fill-opacity 1s ease ${300 + i * 60}ms`
                : undefined,
            }}
          />
        ))}
      </g>
    </svg>
  )
}
