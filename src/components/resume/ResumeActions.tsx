import { Copy, Download, Printer, Share2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { copyText } from '@/lib/clipboard'
import { useToast } from '@/components/ui/toast-store'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'

export function ResumeActions() {
  const { t } = useTranslation()
  const toast = useToast((s) => s.show)
  const share = async () => {
    const url = window.location.href
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> }
    if (nav.share) {
      try {
        await nav.share({ title: profile.name, url })
        return
      } catch {
        /* user cancelled or not allowed: fall back to copy */
      }
    }
    toast((await copyText(url)) ? t('actions.shared') : url)
  }
  return (
    <div className="no-print flex flex-wrap gap-2">
      <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
        <Download size={16} aria-hidden />
        {t('actions.downloadCv')}
      </a>
      <button type="button" className="btn btn-secondary" onClick={() => window.print()}>
        <Printer size={16} aria-hidden />
        {t('actions.print')}
      </button>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={async () =>
          toast(
            (await copyText(profile.email))
              ? t('actions.copied')
              : t('actions.copyFailed', { email: profile.email }),
          )
        }
      >
        <Copy size={16} aria-hidden />
        {t('actions.copyEmail')}
      </button>
      <button type="button" className="btn btn-secondary" onClick={share}>
        <Share2 size={16} aria-hidden />
        {t('actions.share')}
      </button>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="icon-btn"
        aria-label={`LinkedIn ${t('a11y.external')}`}
      >
        <LinkedinIcon />
      </a>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="icon-btn"
        aria-label={`GitHub ${t('a11y.external')}`}
      >
        <GithubIcon />
      </a>
    </div>
  )
}
