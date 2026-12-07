import { motion } from 'framer-motion'
import profilePhoto from '../../uploads/profphoto.jpg'
import { useLang } from '../i18n'

// 인쇄물(CV/포트폴리오 PDF) 표지의 화면 버전 — 캔버스 파티클과 타이프라이터 대신
// 세리프 표제 + 잉크 괘선 + 진홍 키커. 배경은 은은한 잉크 그라데이션 하나뿐.

const content = {
  en: {
    kicker: 'Mobile · Full Stack & DevOps Engineer · Seoul',
    name: ['Saidbek', '(Alex)'],
    alt: 'Portrait of Saidbek (Alex)',
    intro:
      'I build products end to end — web, mobile apps on the App Store and Google Play — then run them in production. Currently operating a medical-tourism platform in Seoul: multiple languages, real payments, real patients.',
    cv: 'Download CV',
    cvFile: 'Alex-Tokhirjonov-Resume.pdf',
    pdfFile: 'Alex-Tokhirjonov-Portfolio.pdf',
    pdf: 'Portfolio PDF',
    scroll: 'Scroll',
  },
  ko: {
    kicker: '모바일 · 풀스택 & DevOps 엔지니어 · 서울',
    name: ['사이드벡', '(알렉스)'],
    alt: '사이드벡(알렉스) 프로필 사진',
    intro:
      '웹부터 App Store·Google Play에 출시한 모바일 앱까지 제품을 처음부터 끝까지 만들고, 운영 환경에서 직접 운영합니다. 현재 서울에서 다국어, 실제 결제, 실제 환자를 다루는 의료관광 플랫폼을 운영하고 있습니다.',
    cv: '이력서 다운로드',
    cvFile: 'Alex-Tokhirjonov-Resume-KO.pdf',
    pdfFile: 'Alex-Tokhirjonov-Portfolio-KO.pdf',
    pdf: '포트폴리오 PDF',
    scroll: '스크롤',
  },
}

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
}

export default function Hero() {
  const { t } = useLang()
  const c = t(content)

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="section-shell flex min-h-screen items-center pt-24 before:hidden after:hidden">
        <div className="grid w-full items-center gap-12 text-center md:grid-cols-[minmax(300px,380px)_1fr] md:gap-16 md:text-left">
          <motion.div
            custom={0}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="flex justify-center md:justify-start"
          >
            <div className="glass-panel overflow-hidden rounded-[28px] p-2.5">
              <img
                src={profilePhoto}
                alt={c.alt}
                className="h-[320px] w-[260px] rounded-[22px] object-cover sm:h-[380px] sm:w-[300px]"
              />
            </div>
          </motion.div>

          <div>
            <motion.p
              custom={0.12}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mono-heading text-[0.72rem] uppercase tracking-[0.34em] text-[var(--color-accent)]"
            >
              {c.kicker}
            </motion.p>

            <motion.h1
              custom={0.22}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="display-heading mt-5 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"
            >
              {c.name[0]}
              <br />
              {c.name[1]}
            </motion.h1>

            {/* 인쇄물 표지의 잉크 괘선 */}
            <motion.span
              custom={0.32}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mx-auto mt-8 block h-[3px] w-24 bg-[var(--color-text)] md:mx-0"
            />

            <motion.p
              custom={0.42}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[var(--color-muted)] md:mx-0"
            >
              {c.intro}
            </motion.p>

            <motion.div
              custom={0.52}
              variants={reveal}
              initial="hidden"
              animate="visible"
              className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start"
            >
              <a
                href={`${import.meta.env.BASE_URL}${c.cvFile}`}
                download
                className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[#13161b] transition hover:opacity-85"
              >
                {c.cv}
              </a>
              <a
                href={`${import.meta.env.BASE_URL}${c.pdfFile}`}
                download
                className="rounded-full border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] transition hover:border-[var(--color-accent)]"
              >
                {c.pdf}
              </a>
            </motion.div>
          </div>
        </div>

        <motion.button
          custom={0.66}
          variants={reveal}
          initial="hidden"
          animate="visible"
          type="button"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.68rem] uppercase tracking-[0.28em] text-[var(--color-muted)] md:flex"
        >
          {c.scroll}
          <span className="scroll-chevron" />
        </motion.button>
      </div>
    </section>
  )
}
