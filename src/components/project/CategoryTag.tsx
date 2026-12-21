import { useTranslation } from 'react-i18next'
import type { ProjectCategory } from '@/data/types'

export function CategoryTag({ category }: { category: ProjectCategory }) {
  const { t } = useTranslation()
  const cls =
    category === 'professional' ? 'tag tag-blue' : category === 'collaborative' ? 'tag tag-dashed' : 'tag'
  return <span className={cls}>{t(`projects.${category}`)}</span>
}
