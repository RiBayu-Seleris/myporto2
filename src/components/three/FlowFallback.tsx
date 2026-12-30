import { useId } from 'react'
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
  const glass = `glass-${useId().replace(/:/g, '')}`
  const edge = (a: number, b: number) => {
    const A = FLOW[a]!
    const B = FLOW[b]!
    return [A[0] + A[2] / 2 + 0.08, -A[1], B[0] - B[2] / 2 - 0.08, -B[1]] as const
  }
  return (
    <svg viewBox="-3.6 -2.3 7.2 4.6" aria-hidden className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--surface)" stopOpacity="1" />
          <stop offset="1" stopColor="var(--surface)" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <g
        style={{
          transform: assembled ? 'rotate(-4deg) skewX(-6deg)' : 'none',
          transition: animate ? 'transform 1.4s cubic-bezier(.65,0,.35,1)' : undefined,
        }}
      >
        <g style={{ opacity: assembled ? 0 : 1, transition: animate ? 'opacity .6s ease' : undefined }}>
          {EDGES.map(([a, b], i) => {
            const [x1, y1, x2, y2] = edge(a, b)
            return (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--blue)" strokeWidth={0.02} />
                {/* Data dots travelling along each connector while the diagram is a flow (motion allowed only). */}
                {animate && !assembled && (
                  <circle r={0.045} fill={i % 3 === 2 ? 'var(--signal)' : 'var(--blue)'}>
                    <animateMotion
                      dur="1.4s"
                      begin={`${(i % 4) * 0.22}s`}
                      repeatCount="indefinite"
                      path={`M${x1} ${y1} L${x2} ${y2}`}
                    />
                  </circle>
                )}
              </g>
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
            fill={i === ACCENT ? 'var(--signal)' : i === BLUE ? 'var(--blue)' : `url(#${glass})`}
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
