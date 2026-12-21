import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { useLang } from '@/hooks/useLang'
import { scrollToId } from '@/lib/scroll'

interface Props {
  id: string
  children: ReactNode
  className?: string
  onNavigate?: () => void
  'aria-current'?: 'true' | undefined
}

/** Link to a section of the home page that works from any route. */
export function SectionLink({ id, children, className, onNavigate, ...rest }: Props) {
  const { to, basePath } = useLang()
  const { pathname } = useLocation()
  const onHome = basePath === '/'
  if (onHome)
    return (
      <a
        href={`#${id}`}
        className={className}
        aria-current={rest['aria-current']}
        onClick={(e) => {
          e.preventDefault()
          onNavigate?.()
          scrollToId(id)
        }}
      >
        {children}
      </a>
    )
  return (
    <Link
      to={{ pathname: to('/'), hash: id }}
      className={className}
      onClick={onNavigate}
      state={{ from: pathname }}
    >
      {children}
    </Link>
  )
}
