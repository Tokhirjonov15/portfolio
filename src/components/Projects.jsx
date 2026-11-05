import { motion } from 'framer-motion'
import qrIos from '../assets/qr/seoulgijibae-ios.svg'
import qrAndroid from '../assets/qr/seoulgijibae-android.svg'

// 대표 프로젝트(Seoul Gijibae)는 넓은 카드 — 한 일 · 스택 · 앱 다운로드 QR(iOS/Android).
// QR 은 스토어 주소로 미리 만든 정적 SVG (src/assets/qr) — 외부 QR 서비스·런타임 라이브러리 없음.
const featured = {
  name: 'Seoul Gijibae',
  url: 'https://www.seoulgijibae.com/',
  kicker: 'Live · Web + iOS + Android',
  description:
    'Medical tourism platform connecting international patients with verified Seoul clinics, beauty shops and travel services — in 7 languages, with real bookings and payments.',
  highlights: [
    'Patient app in 7 languages (incl. Arabic RTL), React + Capacitor, shipped to the App Store and Google Play, plus a Next.js SEO website with a 17,000-clinic directory.',
    'Type-safe API with tRPC and Drizzle ORM on PostgreSQL, running on AWS Lambda via SST. GitHub Actions runs migrations, then deploys.',
    'Eximbay payments end-to-end: reservation deposits, server-side verification and refunds. Prices are stored in KRW and shown in USD from live FX rates.',
    'Trust & safety: AI (Claude API) detects phone numbers and messenger IDs shared in clinic and shop chats, masks them and alerts admins on Telegram. Added direct-deal sanctions for clinics and user blocking.',
    'Community features: gender-separated stay-share and companion matching, 1:1 chats, plus AI moderation and auto-translation of posts and reviews.',
    'Three role-based admin dashboards (platform, clinic, partner) for bookings, settlements, sanctions and live chat monitoring.',
    'Test-first delivery: Vitest unit tests and Playwright end-to-end tests with a mocked tRPC layer.',
  ],
  stack: [
    'React', 'TypeScript', 'Vite', 'Capacitor', 'Next.js', 'tRPC', 'Drizzle ORM', 'PostgreSQL',
    'AWS Lambda', 'SST', 'Claude API', 'Eximbay', 'OneSignal', 'GA4', 'Playwright', 'Vitest',
  ],
  stores: [
    { label: 'App Store', platform: 'iOS', url: 'https://apps.apple.com/app/id6786538222', qr: qrIos },
    { label: 'Google Play', platform: 'Android', url: 'https://play.google.com/store/apps/details?id=com.meflow.seoulapp', qr: qrAndroid },
  ],
}

const projects = [
  {
    name: 'RentGo',
    url: 'http://rentgo.uz/',
    description:
      'Rental-focused web platform with a production-facing experience, built for users who need a fast and reliable property workflow.',
  },
  {
    name: 'BookMed',
    url: 'http://bookmed.uz/',
    description:
      'Medical booking website designed to streamline patient interaction, appointment flows, and service discovery in a clean digital experience.',
  },
]

const hostname = (url) => new URL(url).hostname.replace(/^www\./, '')

function SiteLink({ url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="project-link mono-heading inline-flex max-w-full items-center gap-2 rounded-full border border-[rgba(214,69,112,0.4)] bg-[rgba(214,69,112,0.1)] px-4 py-3 text-xs tracking-[0.14em] text-[var(--color-accent)] uppercase transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-text)] sm:text-sm"
    >
      {/* 전체 URL 은 모바일 카드보다 넓어진다 → 도메인만 표시 */}
      <span className="truncate">{hostname(url)}</span>
      <span aria-hidden>→</span>
    </a>
  )
}

function StoreQr({ label, platform, url, qr }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Download Seoul Gijibae on ${label} (${platform})`}
      className="group flex flex-col items-center gap-3 rounded-[22px] border border-[var(--color-border)] p-3 transition-colors duration-300 hover:border-[var(--color-accent)]"
    >
      {/* 종이빛 바탕 + 잉크색 모듈 — 어두운 화면에서도 스캔이 잘 되도록 밝은 타일 */}
      <img src={qr} alt={`QR code: Seoul Gijibae on ${label}`} width="132" height="132" className="h-[132px] w-[132px] rounded-[12px]" />
      <span className="text-center">
        <span className="mono-heading block text-[0.68rem] tracking-[0.2em] text-white/50 uppercase">{platform}</span>
        <span className="mt-1 block text-sm font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">{label}</span>
      </span>
    </a>
  )
}

function FeaturedProject() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.15 }}
      className="glass-panel rounded-[30px] p-7 md:col-span-2 md:p-10"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">{featured.kicker}</p>
          <h3 className="display-heading mt-4 text-3xl text-white md:text-4xl">{featured.name}</h3>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70 md:text-[0.98rem]">{featured.description}</p>

          <p className="mono-heading mt-8 text-[0.7rem] tracking-[0.24em] text-white/50 uppercase">What I built</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-white/64 md:text-[0.94rem]">
            {featured.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mono-heading mt-8 text-[0.7rem] tracking-[0.24em] text-white/50 uppercase">Stack</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {featured.stack.map((s) => (
              <span key={s} className="mono-heading rounded-full border border-white/10 px-3 py-1.5 text-[0.7rem] tracking-[0.1em] text-white/60 uppercase">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <SiteLink url={featured.url} />
          </div>
        </div>

        {/* 앱 다운로드 — 데스크톱에선 폰으로 스캔, 모바일에선 눌러서 스토어로 */}
        <aside className="lg:w-[312px]">
          <p className="mono-heading text-[0.7rem] tracking-[0.24em] text-white/50 uppercase">Get the app</p>
          <p className="mt-3 text-sm leading-6 text-white/56">Scan with your phone camera, or tap to open the store.</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {featured.stores.map((store) => (
              <StoreQr key={store.label} {...store} />
            ))}
          </div>
        </aside>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <motion.section
      id="projects"
      className="section-shell"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.1 }}
    >
      <p className="section-label">Projects</p>
      <div className="mb-12 max-w-3xl">
        <h2 className="section-title">Selected production work.</h2>
        <p className="section-copy mt-6">
          Products delivered and launched for real-world use — on the web and in the app stores.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FeaturedProject />

        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.3 }}
            className="glass-panel rounded-[30px] p-7 md:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">
                  Live Website
                </p>
                <h3 className="display-heading mt-4 text-2xl text-white">{project.name}</h3>
              </div>
              <span className="h-px w-16 bg-[var(--color-accent)]" />
            </div>

            <p className="mt-6 text-sm leading-7 text-white/64 md:text-[0.96rem]">
              {project.description}
            </p>

            <div className="mt-8">
              <SiteLink url={project.url} />
            </div>

            <p className="mt-4 text-sm leading-7 text-white/48">
              For more projects and details see my portfolio PDF file.
            </p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
