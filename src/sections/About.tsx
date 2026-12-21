import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { about, profile } from '@/data/profile'
import { L } from '@/lib/content'
import { useLang } from '@/hooks/useLang'
import { useMotionAllowed } from '@/hooks/useMotionAllowed'
import { asset } from '@/lib/asset'

export function About() {
  const { t } = useTranslation()
  const { lang } = useLang()
  const motion = useMotionAllowed()
  const quote = useRef<HTMLParagraphElement>(null)
  const media = useRef<HTMLDivElement>(null)

  // One scroll-linked text reveal and a slight parallax on the avatar. Text is fully visible without JS.
  useEffect(() => {
    if (!motion || !quote.current) return
    let revert = () => {}
    let cancelled = false
    void import('@/lib/gsap').then(({ getGsap }) => {
      if (cancelled || !quote.current) return
      const { gsap, SplitText } = getGsap()
      const ctx = gsap.context(() => {
        // Words move from the secondary text colour to full ink: readable (AA) at every step.
        const split = SplitText.create(quote.current!, { type: 'words', aria: 'none' })
        gsap.fromTo(
          split.words,
          { color: 'var(--steel)' },
          {
            color: 'var(--ink)',
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: { trigger: quote.current, start: 'top 85%', end: 'top 45%', scrub: true },
          },
        )
        if (media.current)
          gsap.fromTo(
            media.current,
            { yPercent: 6 },
            { yPercent: -6, ease: 'none', scrollTrigger: { trigger: media.current, scrub: true } },
          )
      })
      revert = () => ctx.revert()
    })
    return () => {
      cancelled = true
      revert()
    }
  }, [motion, lang])

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div ref={media} className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div className="grid-bg absolute -inset-4 -z-10 rounded-lg border border-line" aria-hidden />
          <img
            src={asset(profile.avatar)}
            alt={t('about.avatarAlt')}
            width={512}
            height={512}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full rounded-full border border-line object-cover"
          />
        </div>
        <div>
          <h2 id="about-title" className="text-sm font-semibold text-blue">
            {t('about.title')}
          </h2>
          <p ref={quote} className="mt-4 max-w-[22ch] text-2xl font-bold">
            {L(about.pullQuote, lang)}
          </p>
          <div className="mt-8 grid max-w-[62ch] gap-4 text-steel">
            {about.paragraphs[lang].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <h3 className="mt-12 text-lg">{t('about.valuesTitle')}</h3>
          <ul className="mt-5 grid gap-6 sm:grid-cols-3">
            {about.values.map((v) => (
              <li key={v.title.en} className="border-t-2 border-blue pt-4">
                <p className="font-semibold">{L(v.title, lang)}</p>
                <p className="mt-2 text-sm text-steel">{L(v.text, lang)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
