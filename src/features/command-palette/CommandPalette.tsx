import { Command } from 'cmdk'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { BriefcaseBusiness, Copy, Download, FileText, Folder, Hash, Languages, Moon } from 'lucide-react'
import { projects } from '@/data/projects'
import { profile } from '@/data/profile'
import { L, withLang } from '@/lib/content'
import { copyText } from '@/lib/clipboard'
import { scrollToId } from '@/lib/scroll'
import { useLang } from '@/hooks/useLang'
import { usePrefs } from '@/features/preferences/store'
import { switchTheme, useEffectiveTheme } from '@/features/theme/theme'
import { NAV_SECTIONS } from '@/components/layout/nav'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { useToast } from '@/components/ui/toast-store'
import { useCommandPalette } from './store'

const item =
  'flex min-h-11 cursor-pointer items-center gap-3 rounded-sm px-3 text-sm aria-selected:bg-blue-soft aria-selected:text-ink data-[selected=true]:bg-blue-soft'
const group =
  'px-1 pt-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-steel'

export default function CommandPalette() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { lang, basePath, to } = useLang()
  const open = useCommandPalette((s) => s.open)
  const setOpen = useCommandPalette((s) => s.setOpen)
  const theme = useEffectiveTheme()
  const mode = usePrefs((s) => s.mode)
  const setMode = usePrefs((s) => s.setMode)
  const toast = useToast((s) => s.show)

  const run = (fn: () => void) => () => {
    setOpen(false)
    // let the dialog close and restore focus before navigating
    window.setTimeout(fn, 10)
  }
  const goSection = (id: string) => {
    if (basePath === '/') scrollToId(id)
    else navigate({ pathname: to('/'), hash: id })
  }
  const external = (href: string) => window.open(href, '_blank', 'noopener,noreferrer')

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label={t('actions.commandPalette')}
      overlayClassName="fixed inset-0 z-[60] bg-ink/30 backdrop-blur-sm"
      contentClassName="glass fixed left-1/2 top-[12vh] z-[70] w-[min(640px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden rounded-lg"
    >
      <Command.Input
        placeholder={t('palette.placeholder')}
        className="h-14 w-full border-b border-line bg-transparent px-4 text-base outline-none placeholder:text-steel"
      />
      <Command.List className="max-h-[60vh] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-sm text-steel">
          {t('palette.empty')}
        </Command.Empty>
        <Command.Group heading={t('palette.sections')} className={group}>
          {NAV_SECTIONS.map((id) => (
            <Command.Item
              key={id}
              value={`section ${t(`nav.${id}`)}`}
              onSelect={run(() => goSection(id))}
              className={item}
            >
              <Hash size={16} aria-hidden className="text-steel" />
              {t(`nav.${id}`)}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading={t('palette.projects')} className={group}>
          {projects.map((p) => (
            <Command.Item
              key={p.slug}
              value={`project ${L(p.name, lang)} ${p.stack.join(' ')}`}
              onSelect={run(() => navigate(withLang(`/projects/${p.slug}`, lang)))}
              className={item}
            >
              <Folder size={16} aria-hidden className="text-steel" />
              {L(p.name, lang)}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading={t('palette.actions')} className={group}>
          <Command.Item value="resume" onSelect={run(() => navigate(to('/resume')))} className={item}>
            <FileText size={16} aria-hidden className="text-steel" />
            {t('actions.openResume')}
          </Command.Item>
          <Command.Item value="download cv" onSelect={run(() => external(profile.cvUrl))} className={item}>
            <Download size={16} aria-hidden className="text-steel" />
            {t('actions.downloadCv')}
          </Command.Item>
          <Command.Item
            value="copy email"
            onSelect={run(async () =>
              toast(
                (await copyText(profile.email))
                  ? t('actions.copied')
                  : t('actions.copyFailed', { email: profile.email }),
              ),
            )}
            className={item}
          >
            <Copy size={16} aria-hidden className="text-steel" />
            {t('actions.copyEmail')}
          </Command.Item>
          <Command.Item
            value="theme"
            onSelect={run(() => switchTheme(theme === 'dark' ? 'light' : 'dark'))}
            className={item}
          >
            <Moon size={16} aria-hidden className="text-steel" />
            {theme === 'dark' ? t('prefs.toLight') : t('prefs.toDark')}
          </Command.Item>
          <Command.Item
            value="language bahasa"
            onSelect={run(() => navigate(withLang(basePath, lang === 'id' ? 'en' : 'id')))}
            className={item}
          >
            <Languages size={16} aria-hidden className="text-steel" />
            {t('prefs.switchLanguage')}
          </Command.Item>
          <Command.Item
            value="mode recruiter experience"
            onSelect={run(() => setMode(mode === 'recruiter' ? 'experience' : 'recruiter'))}
            className={item}
          >
            <BriefcaseBusiness size={16} aria-hidden className="text-steel" />
            {mode === 'recruiter' ? t('prefs.toExperience') : t('prefs.toRecruiter')}
          </Command.Item>
        </Command.Group>
        <Command.Group heading={t('palette.links')} className={group}>
          <Command.Item value="github" onSelect={run(() => external(profile.github))} className={item}>
            <GithubIcon size={16} className="text-steel" />
            {t('actions.openGithub')}
          </Command.Item>
          <Command.Item value="linkedin" onSelect={run(() => external(profile.linkedin))} className={item}>
            <LinkedinIcon size={16} className="text-steel" />
            {t('actions.openLinkedin')}
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  )
}
