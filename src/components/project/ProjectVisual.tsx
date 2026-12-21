import type { VisualKind } from '@/data/types'

/**
 * Code-drawn illustrations, one per project type. They stand in for screenshots,
 * which are not published until each company approves them.
 */
const S = { fill: 'none', stroke: 'var(--line-strong)', strokeWidth: 2 } as const
const B = 'var(--blue)'
const SIG = 'var(--signal)'
const SURF = 'var(--surface)'
const SOFT = 'var(--blue-soft)'

function Bars({ x, y, w = [120, 90, 60], gap = 14 }: { x: number; y: number; w?: number[]; gap?: number }) {
  return (
    <g fill="var(--line-strong)">
      {w.map((wi, i) => (
        <rect key={i} x={x} y={y + i * gap} width={wi} height={6} rx={3} opacity={i === 0 ? 0.9 : 0.55} />
      ))}
    </g>
  )
}

const content: Record<VisualKind, React.ReactNode> = {
  road: (
    <g>
      <path d="M150 360 L290 120 M490 360 L350 120" {...S} />
      <path d="M320 350 V130" stroke={B} strokeWidth={3} strokeDasharray="14 14" />
      {[150, 200, 250, 300].map((y, i) => (
        <circle
          key={y}
          cx={i % 2 ? 412 - (y - 120) * 0.25 : 228 + (y - 120) * 0.25}
          cy={y}
          r={6}
          fill={i === 3 ? SIG : SURF}
          stroke={B}
          strokeWidth={2}
        />
      ))}
      <g transform="translate(270 268)">
        <rect width={100} height={44} rx={14} fill={B} />
        <rect x={18} y={-16} width={60} height={24} rx={8} fill={SOFT} stroke={B} strokeWidth={2} />
        <circle cx={24} cy={46} r={9} fill="var(--ink)" />
        <circle cx={76} cy={46} r={9} fill="var(--ink)" />
      </g>
      <path
        d="M250 250 h-14 v14 M390 250 h14 v14 M250 330 h-14 v-14 M390 330 h14 v-14"
        stroke={SIG}
        strokeWidth={3}
        fill="none"
      />
    </g>
  ),
  claim: (
    <g>
      <rect
        x={240}
        y={86}
        width={160}
        height={290}
        rx={22}
        fill={SURF}
        stroke="var(--line-strong)"
        strokeWidth={2}
      />
      <rect x={258} y={118} width={124} height={96} rx={10} fill={SOFT} />
      <path
        d="M268 132 v-12 h12 M372 120 h12 v12 M268 202 v12 h12 M384 202 v12 h-12"
        stroke={B}
        strokeWidth={3}
        fill="none"
      />
      <rect x={292} y={152} width={56} height={26} rx={8} fill={B} />
      <circle cx={322} cy={160} r={5} fill={SIG} />
      <Bars x={258} y={234} w={[110, 80, 96]} gap={18} />
      <rect x={258} y={300} width={124} height={34} rx={8} fill={B} />
    </g>
  ),
  chart: (
    <g>
      <Bars x={80} y={110} w={[220, 170]} gap={20} />
      <Bars x={80} y={170} w={[200, 180, 140]} gap={14} />
      <rect x={80} y={230} width={110} height={34} rx={8} fill={B} />
      <g transform="translate(360 110)">
        <rect width={210} height={210} rx={12} fill={SURF} stroke="var(--line-strong)" strokeWidth={2} />
        {[70, 120, 90, 150, 110].map((h, i) => (
          <rect
            key={i}
            x={24 + i * 36}
            y={180 - h}
            width={22}
            height={h}
            rx={4}
            fill={i === 3 ? SIG : B}
            opacity={i === 3 ? 1 : 0.85}
          />
        ))}
      </g>
    </g>
  ),
  migration: (
    <g>
      <g transform="translate(70 110)">
        <rect
          width={200}
          height={210}
          rx={10}
          fill={SURF}
          stroke="var(--line-strong)"
          strokeWidth={2}
          strokeDasharray="6 6"
        />
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={16} y={18 + i * 30} width={168} height={18} rx={3} fill="var(--line)" />
        ))}
      </g>
      <path d="M296 215 H344" stroke={B} strokeWidth={3} />
      <path d="M336 205 L348 215 L336 225" stroke={B} strokeWidth={3} fill="none" />
      <g transform="translate(370 110)">
        <rect width={200} height={210} rx={12} fill={SURF} stroke={B} strokeWidth={2} />
        <rect x={0} y={0} width={46} height={210} rx={12} fill={SOFT} />
        <rect x={62} y={20} width={120} height={56} rx={8} fill={B} />
        <rect x={62} y={88} width={56} height={46} rx={8} fill={SOFT} stroke={B} strokeWidth={2} />
        <rect x={126} y={88} width={56} height={46} rx={8} fill={SOFT} stroke={B} strokeWidth={2} />
        <Bars x={62} y={152} w={[110, 80]} />
      </g>
    </g>
  ),
  flow: (
    <g>
      {[
        [110, 200],
        [250, 200],
        [390, 130],
        [390, 270],
        [530, 200],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x! - 50}
          y={y! - 28}
          width={100}
          height={56}
          rx={10}
          fill={i === 2 ? B : SURF}
          stroke={B}
          strokeWidth={2}
        />
      ))}
      <path
        d="M160 200 H200 M300 200 H322 V140 H340 M322 200 V260 H340 M440 130 H458 V190 H480 M440 270 H458 V210 H480"
        stroke="var(--line-strong)"
        strokeWidth={2}
        fill="none"
      />
    </g>
  ),
  motion: (
    <g fill="none" strokeWidth={3}>
      <path
        d="M60 220 C120 220 140 140 190 140 S260 300 310 300 S380 150 430 150 S520 240 580 220"
        stroke={B}
      />
      <path
        d="M60 250 C130 250 150 200 200 200 S270 270 320 270 S390 210 440 210 S520 260 580 250"
        stroke={SIG}
        opacity={0.8}
      />
      <path d="M60 280 H580" stroke="var(--line)" strokeDasharray="4 8" />
    </g>
  ),
  gov: (
    <g>
      <rect x={70} y={100} width={130} height={240} rx={10} fill={SOFT} />
      <Bars x={86} y={126} w={[90, 70, 80, 60]} gap={26} />
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={i} transform={`translate(220 ${110 + i * 46})`}>
          <rect
            width={350}
            height={34}
            rx={6}
            fill={i === 0 ? B : SURF}
            stroke="var(--line-strong)"
            strokeWidth={i === 0 ? 0 : 1.5}
          />
          {i > 0 && <rect x={14} y={14} width={140} height={6} rx={3} fill="var(--line-strong)" />}
        </g>
      ))}
    </g>
  ),
  app: (
    <g>
      {[170, 330].map((x, i) => (
        <g key={x} transform={`translate(${x} 96)`}>
          <rect
            width={140}
            height={250}
            rx={20}
            fill={SURF}
            stroke={i ? B : 'var(--line-strong)'}
            strokeWidth={2}
          />
          <rect x={16} y={30} width={108} height={70} rx={10} fill={i ? B : SOFT} />
          <Bars x={16} y={118} w={[100, 70, 86]} gap={16} />
          <rect x={16} y={200} width={108} height={30} rx={8} fill={i ? SIG : SOFT} />
        </g>
      ))}
    </g>
  ),
  process: (
    <g>
      <rect
        x={60}
        y={110}
        width={520}
        height={90}
        rx={6}
        fill="none"
        stroke="var(--line-strong)"
        strokeWidth={1.5}
      />
      <rect
        x={60}
        y={200}
        width={520}
        height={90}
        rx={6}
        fill="none"
        stroke="var(--line-strong)"
        strokeWidth={1.5}
      />
      <circle cx={100} cy={155} r={12} fill="none" stroke={B} strokeWidth={2.5} />
      <rect x={140} y={135} width={90} height={40} rx={8} fill={SURF} stroke={B} strokeWidth={2} />
      <path d="M300 135 L320 155 L300 175 L280 155 Z" fill={SOFT} stroke={B} strokeWidth={2} />
      <rect x={360} y={135} width={90} height={40} rx={8} fill={B} />
      <rect x={360} y={225} width={90} height={40} rx={8} fill={SURF} stroke={B} strokeWidth={2} />
      <circle cx={530} cy={155} r={12} fill={SIG} />
      <path
        d="M115 155 H137 M233 155 H277 M323 155 H357 M300 178 V245 H357 M453 155 H515"
        stroke="var(--line-strong)"
        strokeWidth={2}
        fill="none"
      />
    </g>
  ),
  command: (
    <g>
      {Array.from({ length: 3 }).map((_, r) =>
        Array.from({ length: 4 }).map((__, c) => (
          <rect
            key={`${r}${c}`}
            x={80 + c * 125}
            y={100 + r * 80}
            width={110}
            height={66}
            rx={8}
            fill={r === 0 && c === 1 ? B : SURF}
            stroke="var(--line-strong)"
            strokeWidth={1.5}
          />
        )),
      )}
      <circle cx={455} cy={213} r={8} fill={SIG} />
    </g>
  ),
}

export function ProjectVisual({ kind, className = '' }: { kind: VisualKind; className?: string }) {
  return (
    <svg viewBox="0 0 640 400" className={`block h-auto w-full ${className}`} aria-hidden focusable="false">
      <rect
        x={1}
        y={1}
        width={638}
        height={398}
        rx={14}
        fill="var(--paper)"
        stroke="var(--line)"
        strokeWidth={2}
      />
      <path d="M1 44 H639" stroke="var(--line)" strokeWidth={2} />
      <circle cx={24} cy={23} r={5} fill="var(--line-strong)" />
      <circle cx={42} cy={23} r={5} fill="var(--line-strong)" />
      <circle cx={60} cy={23} r={5} fill="var(--line-strong)" />
      <rect x={210} y={15} width={220} height={16} rx={8} fill="var(--surface-2)" />
      {content[kind]}
    </svg>
  )
}
