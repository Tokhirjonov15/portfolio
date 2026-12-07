import { motion } from 'framer-motion'
import { useLang } from '../i18n'

const content = {
  en: {
    label: 'About',
    paragraphs: [
      'Mobile, Full Stack & DevOps Engineer based in Seoul. I build scalable web systems and mobile apps, deploy them with precision, and integrate AI that actually works in production.',
      "I've lived in Korea for 7 years — I studied here, work here in Korean every day with clinics, partners and regulators, and know the local market from the inside.",
    ],
    languagesTitle: 'Languages',
    badges: [
      { label: 'Korean', level: 'C1' },
      { label: 'English', level: 'C1' },
      { label: 'Uzbek', level: 'Native' },
    ],
  },
  ko: {
    label: '소개',
    paragraphs: [
      '서울에서 일하는 모바일 · 풀스택 & DevOps 엔지니어입니다. 확장 가능한 웹 시스템과 모바일 앱을 만들고, 정확하게 배포하며, 운영 환경에서 실제로 동작하는 AI를 통합합니다.',
      '한국에서 7년째 살고 있습니다. 한국에서 공부했고, 지금도 병원·파트너사·규제 기관과 매일 한국어로 일하며 현지 시장을 안에서부터 이해하고 있습니다.',
    ],
    languagesTitle: '언어',
    badges: [
      { label: '한국어', level: 'C1' },
      { label: '영어', level: 'C1' },
      { label: '우즈베크어', level: '모국어' },
    ],
  },
}

const sectionMotion = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
  viewport: { once: true, amount: 0.3 },
}

export default function About() {
  const { t } = useLang()
  const c = t(content)

  return (
    <motion.section id="about" className="section-shell" {...sectionMotion}>
      <p className="section-label">{c.label}</p>
      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr] lg:items-start">
        <div className="space-y-6">
          {c.paragraphs.map((paragraph) => (
            <p key={paragraph} className="section-copy">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="glass-panel rounded-[28px] p-6">
          <p className="mono-heading text-xs tracking-[0.28em] text-white/48 uppercase">
            {c.languagesTitle}
          </p>
          <div className="mt-5 grid gap-3">
            {c.badges.map((badge) => (
              <div
                key={badge.label}
                className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-3"
              >
                <span className="text-sm text-white/78">{badge.label}</span>
                <span className="mono-heading rounded-full border border-[var(--color-border)] px-3 py-1 text-xs tracking-[0.18em] text-[var(--color-accent)] uppercase">
                  {badge.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
