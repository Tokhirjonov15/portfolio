import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../i18n'

const content = {
  en: {
    label: 'Contact',
    title: 'Available for full-time opportunities',
    cv: 'Download CV (PDF)',
    cvFile: 'Alex-Tokhirjonov-Resume.pdf',
    pdfFile: 'Alex-Tokhirjonov-Portfolio.pdf',
    pdf: 'Portfolio (PDF)',
    visa: 'E-7 특정활동 Visa (이미 직장인이니까 비자 문제 없음) · Noryangjin-dong, Dongjak-gu, Seoul',
    github: 'My Github Account',
    copied: 'Copied!',
  },
  ko: {
    label: '연락처',
    title: '정규직 채용 기회를 찾고 있습니다',
    cv: '이력서 다운로드 (PDF)',
    cvFile: 'Alex-Tokhirjonov-Resume-KO.pdf',
    pdfFile: 'Alex-Tokhirjonov-Portfolio-KO.pdf',
    pdf: '포트폴리오 (PDF)',
    visa: 'E-7 특정활동 비자 (이미 직장인이니까 비자 문제 없음) · 서울 동작구 노량진동',
    github: 'GitHub 계정',
    copied: '복사되었습니다!',
  },
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const { t } = useLang()
  const c = t(content)

  useEffect(() => {
    if (!copied) return undefined

    const timeout = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timeout)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('mntokhirjonov@gmail.com')
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <motion.section
      id="contact"
      className="section-shell pb-28 text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <p className="section-label">{c.label}</p>
      <h2 className="section-title">{c.title}</h2>
      <p className="mt-5 flex flex-wrap justify-center gap-4">
        <a
          href={`${import.meta.env.BASE_URL}${c.cvFile}`}
          download
          className="text-sm text-[var(--color-accent)] underline underline-offset-4"
        >
          {c.cv}
        </a>
        <a
          href={`${import.meta.env.BASE_URL}${c.pdfFile}`}
          download
          className="text-sm text-[var(--color-accent)] underline underline-offset-4"
        >
          {c.pdf}
        </a>
      </p>

      <div className="glass-panel relative mx-auto mt-10 flex max-w-3xl flex-col items-center gap-5 rounded-[32px] px-6 py-10">
        <button
          type="button"
          onClick={copyEmail}
          className="contact-link mono-heading text-lg text-white transition-colors duration-300 hover:text-[var(--color-accent)]"
        >
          mntokhirjonov@gmail.com
        </button>

        <a href="tel:01020767640" className="contact-link text-white/70 transition-colors duration-300 hover:text-white">
          01020767640
        </a>

        <span className="mono-heading rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs tracking-[0.18em] text-white/78 uppercase">
          {c.visa}
        </span>

        <a
          href="https://github.com/Tokhirjonov15"
          target="_blank"
          rel="noreferrer"
          className="project-link mono-heading inline-flex items-center rounded-full border border-[rgba(214,69,112,0.4)] bg-[rgba(214,69,112,0.1)] px-4 py-3 text-sm tracking-[0.18em] text-[var(--color-accent)] uppercase transition-all duration-300 hover:border-[var(--color-accent)] hover:text-white"
        >
          {c.github}
        </a>

        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="absolute right-5 top-5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-strong)] px-3 py-2 text-xs text-[var(--color-accent)]"
            >
              {c.copied}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
