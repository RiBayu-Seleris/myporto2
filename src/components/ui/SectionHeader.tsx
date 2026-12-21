import type { ReactNode } from 'react'

export function SectionHeader({
  id,
  title,
  lead,
  children,
}: {
  id: string
  title: string
  lead?: string
  children?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
      {children}
    </div>
  )
}
