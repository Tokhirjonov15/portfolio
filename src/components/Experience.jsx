import { motion } from 'framer-motion'
import { useLang } from '../i18n'

const experiencesEn = [
  {
    title: 'Full Stack & DevOps Engineer',
    company: 'MeFlow Co., Ltd. (반듯한정형외과 서울대입구점), Seoul, South Korea',
    period: 'May 2026 – Now (퇴사 예정)',
    bullets: [
      'Building Seoul Gijibae, a medical tourism platform serving international patients in several languages — web (Next.js), a mobile app (React + Capacitor) live on the App Store and Google Play, and three role-based admin dashboards.',
      'Integrated Eximbay international payments end-to-end: reservation deposit model, tiered refunds, server-side verification, and multilingual push notifications via OneSignal.',
      'Run AWS serverless infrastructure (Lambda, API Gateway) deployed with SST, PostgreSQL on Supabase with Drizzle ORM and tRPC, and CI/CD through GitHub Actions and Vercel.',
      'Own SEO and analytics: a 17,000-clinic public directory with structured data and hreflang, plus GA4 event instrumentation across web and app.',
      'Built trust & safety tooling: AI (Claude API) detection and masking of contact details in patient–clinic chats with Telegram alerts, direct-deal sanctions for clinics, user blocking and gender-separated community features.',
      'Ship test-first: Vitest unit tests and Playwright end-to-end suites with a mocked tRPC layer guard every release.',
      'Work day-to-day in Korean with clinics, the payment provider, and regulatory requirements for foreign patient services.',
    ],
  },
  {
    title: 'FullStack and DevOps Engineer',
    company: 'Digital City IT Center, Andijan, Uzbekistan',
    period: 'Sep 2025 – Feb 2026',
    bullets: [
      'Developed and deployed web applications using React, Node.js, NestJS, and MongoDB, implementing GraphQL APIs with Apollo Client for data management.',
      'Implemented secure authentication with JWT and sessions.',
      'Built scalable backend services with NestJS, designed RESTful APIs using MVC architecture.',
      'Maintained production-ready monorepo structure; managed dependencies with npm, Yarn, nvm, and utilized GitHub for version control.',
    ],
  },
  {
    title: 'Backend and Frontend Developer',
    company: 'DataSite Technology, Tashkent, Uzbekistan',
    period: 'Feb 2023 – Aug 2025',
    bullets: [
      'Integrated GraphQL APIs and optimized backend performance using ExpressJS and Next.js.',
      'Enhanced user experience with interactive animations via Anime.js, Three.js, and Fiber.js; implemented multilingual support using React-i18next.',
      'Managed MongoDB databases and implemented secure authentication and authorization using JWT, BcryptJS, and session handling.',
      'Built a real-time object detection system using OpenCV and PyTorch, integrated into the web application via FastAPI.',
    ],
  },
]

const experiencesKo = [
  {
    title: '풀스택 & DevOps 엔지니어',
    company: '(주)미플로우 (반듯한정형외과 서울대입구점), 대한민국 서울',
    period: '2026년 5월 – 현재 (퇴사 예정)',
    bullets: [
      '여러 언어로 해외 환자에게 서비스하는 의료관광 플랫폼 서울기지배를 개발하고 있습니다 — 웹(Next.js), App Store와 Google Play에 출시된 모바일 앱(React + Capacitor), 역할별 관리자 대시보드 3종.',
      'Eximbay 해외 결제를 엔드투엔드로 연동했습니다: 예약 보증금 모델, 단계별 환불, 서버 측 검증, OneSignal 다국어 푸시 알림.',
      'SST로 배포하는 AWS 서버리스 인프라(Lambda, API Gateway), Supabase PostgreSQL + Drizzle ORM + tRPC, GitHub Actions와 Vercel 기반 CI/CD를 운영합니다.',
      'SEO와 분석을 담당합니다: 구조화 데이터와 hreflang을 적용한 17,000개 병원 공개 디렉터리, 웹·앱 전반의 GA4 이벤트 계측.',
      '신뢰·안전 도구를 구축했습니다: 환자–병원 채팅의 연락처를 AI(Claude API)로 감지·마스킹하고 텔레그램으로 알림, 병원 직거래 제재, 사용자 차단, 성별 분리 커뮤니티 기능.',
      '테스트 우선으로 출시합니다: Vitest 단위 테스트와 mock tRPC 계층을 사용한 Playwright E2E 테스트가 모든 릴리스를 검증합니다.',
      '병원, 결제사, 외국인 환자 서비스 관련 규제 요건에 대해 매일 한국어로 소통하며 일합니다.',
    ],
  },
  {
    title: '풀스택 & DevOps 엔지니어',
    company: 'Digital City IT Center, 우즈베키스탄 안디잔',
    period: '2025년 9월 – 2026년 2월',
    bullets: [
      'React, Node.js, NestJS, MongoDB로 웹 애플리케이션을 개발·배포하고, Apollo Client 기반 GraphQL API로 데이터를 관리했습니다.',
      'JWT와 세션 기반의 안전한 인증을 구현했습니다.',
      'NestJS로 확장 가능한 백엔드 서비스를 만들고, MVC 아키텍처로 RESTful API를 설계했습니다.',
      '운영 수준의 모노레포 구조를 유지하고, npm·Yarn·nvm으로 의존성을 관리하며 GitHub로 버전 관리를 했습니다.',
    ],
  },
  {
    title: '백엔드 & 프론트엔드 개발자',
    company: 'DataSite Technology, 우즈베키스탄 타슈켄트',
    period: '2023년 2월 – 2025년 8월',
    bullets: [
      'ExpressJS와 Next.js로 GraphQL API를 연동하고 백엔드 성능을 최적화했습니다.',
      'Anime.js, Three.js, Fiber.js로 인터랙티브 애니메이션을 구현해 사용자 경험을 높이고, React-i18next로 다국어를 지원했습니다.',
      'MongoDB 데이터베이스를 관리하고 JWT, BcryptJS, 세션으로 안전한 인증·인가를 구현했습니다.',
      'OpenCV와 PyTorch로 실시간 객체 탐지 시스템을 만들고 FastAPI로 웹 애플리케이션에 통합했습니다.',
    ],
  },
]

const content = {
  en: { label: 'Experience', title: 'Execution across product and infrastructure.', items: experiencesEn },
  ko: { label: '경력', title: '제품과 인프라를 아우르는 실행력.', items: experiencesKo },
}

export default function Experience() {
  const { t } = useLang()
  const c = t(content)

  return (
    <section id="experience" className="section-shell">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className="section-label">{c.label}</p>
        <h2 className="section-title">{c.title}</h2>
      </motion.div>

      <div className="relative mt-12 pl-8 md:pl-14">
        <div className="absolute bottom-0 left-0 top-1 w-px bg-[var(--color-border)]" />

        <div className="space-y-10">
          {c.items.map((experience, index) => (
            <motion.article
              key={experience.period}
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.24 }}
              className="glass-panel relative rounded-[28px] p-6 md:p-8"
            >
              <span className="absolute -left-[37px] top-8 h-4 w-4 rounded-full border border-[rgba(0,212,255,0.55)] bg-[var(--color-bg)] shadow-[0_0_24px_rgba(0,212,255,0.28)] md:-left-[61px]" />
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="display-heading text-xl text-white">{experience.title}</h3>
                  <p className="mt-2 text-white/68">{experience.company}</p>
                </div>
                <p className="mono-heading text-xs tracking-[0.22em] text-[var(--color-accent)] uppercase">
                  {experience.period}
                </p>
              </div>

              <ul className="mt-6 space-y-3 text-sm leading-7 text-white/64 md:text-[0.96rem]">
                {experience.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
