import { Copy, Download, Mail, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { copyText } from '@/lib/clipboard'
import { useToast } from '@/components/ui/toast-store'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'

export function Contact() {
  const { t } = useTranslation()
  const toast = useToast((s) => s.show)
  const copy = async () =>
    toast(
      (await copyText(profile.email))
        ? t('actions.copied')
        : t('actions.copyFailed', { email: profile.email }),
    )
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grain relative overflow-hidden border-t border-line bg-[var(--contact-bg)] text-[var(--contact-ink)]"
    >
      <div className="aurora" aria-hidden />
      <div className="container-x relative z-10 py-24 lg:py-32">
        {profile.available && (
          <p className="inline-flex items-center gap-2 rounded-sm border border-current/30 px-3 py-1.5 text-sm">
            <span className="size-2 rounded-full bg-current" aria-hidden />
            {t('status.available')}
          </p>
        )}
        <h2 id="contact-title" className="mt-6 max-w-[18ch] text-3xl font-extrabold">
          {t('contact.title')}
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg opacity-90">{t('contact.lead')}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="btn bg-[var(--contact-btn-bg)] text-[var(--contact-btn-ink)] hover:opacity-90"
          >
            <Mail size={16} aria-hidden />
            {t('actions.sendEmail')}
          </a>
          <button type="button" onClick={copy} className="btn border-current/40 hover:border-current">
            <Copy size={16} aria-hidden />
            {t('actions.copyEmail')}
          </button>
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn border-current/40 hover:border-current"
          >
            <Download size={16} aria-hidden />
            {t('actions.downloadCv')}
          </a>
        </div>

        <dl className="mt-14 grid gap-6 border-t border-current/25 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="opacity-75">{t('contact.email')}</dt>
            <dd className="mt-1 font-semibold break-all">{profile.email}</dd>
          </div>
          <div>
            <dt className="opacity-75">LinkedIn</dt>
            <dd className="mt-1">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-2 font-semibold underline underline-offset-4"
              >
                <LinkedinIcon size={16} />
                {profile.linkedinHandle}
                <span className="sr-only">{t('a11y.external')}</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="opacity-75">GitHub</dt>
            <dd className="mt-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-2 font-semibold underline underline-offset-4"
              >
                <GithubIcon size={16} />
                {profile.githubHandle}
                <span className="sr-only">{t('a11y.external')}</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="opacity-75">{t('contact.location')}</dt>
            <dd className="mt-1 flex items-center gap-2 font-semibold">
              <MapPin size={16} aria-hidden />
              {profile.location}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
