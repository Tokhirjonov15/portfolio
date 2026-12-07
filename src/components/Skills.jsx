import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLang } from '../i18n'

const skillGroups = [
  {
    title: { en: 'Front-End', ko: '프론트엔드' },
    skills: [
      'HTML', 'CSS', 'SASS', 'JavaScript', 'TypeScript', 'EJS', 'ReactJS',
      'Next.js', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Zod',
      'React Native', 'Redux', 'JQuery', 'Axios', 'Socket.io-Client',
      'Sweetalert2', 'Sonner', 'Animejs', 'React-Router-Dom', 'Swiper',
      'Motion-framer', 'Typed.js', 'Three.js', 'TUI Editor', 'TVie',
    ],
  },
  {
    title: { en: 'Back-End', ko: '백엔드' },
    skills: [
      'NodeJS', 'ExpressJS', 'NestJS', 'tRPC', 'Python', 'FastAPI', 'MongoDB',
      'Mongoose', 'PostgreSQL', 'Drizzle ORM', 'Prisma', 'MySQL', 'SQL Server', 'Supabase',
      'Express-Session', 'JWT', 'Bcryptjs', 'Multer',
      'Socket.io', 'Cookie Parser', 'Dotenv', 'Form-Data',
    ],
  },
  {
    title: { en: 'Cloud & Product', ko: '클라우드 & 프로덕트' },
    skills: [
      'AWS Lambda', 'API Gateway', 'SST', 'Vercel', 'Cloudflare Workers + D1', 'Firebase (Firestore, Auth, Storage)', 'Google Cloud', 'Capacitor',
      'App Store Connect / TestFlight', 'Google Play Console',
      'Eximbay Payments', 'Toss Payments', 'OneSignal Push',
      'i18n (multi-language, RTL)', 'OAuth (Google/Apple/LINE)',
      'Telegram Bot API', 'Google Apps Script', 'WordPress (Polylang)',
    ],
  },
  {
    title: { en: 'SEO, GEO & Analytics', ko: 'SEO, GEO & 분석' },
    skills: [
      'SEO', 'GEO (Generative Engine Optimization)', 'Technical SEO', 'Structured data (JSON-LD)',
      'hreflang', 'Sitemaps & canonical URLs', 'Google Search Console', 'Google Analytics 4',
      'Firebase Analytics', 'Event tracking plans',
    ],
  },
  {
    title: { en: 'AI / ML', ko: 'AI / ML' },
    skills: [
      'PyTorch', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn',
      'Hugging Face', 'Sentence-Transformers', 'PEFT (LoRA)', 'LLaMA / TinyLlama',
      'Tokenizers', 'Qdrant', 'RAG', 'Google Colab', 'Kaggle', 'MobileNet',
      'Claude API (moderation, translation)', 'OpenAI API (File Search / RAG)',
    ],
  },
  {
    title: { en: 'Quality', ko: '품질' },
    skills: ['Test-Driven Development', 'Vitest', 'Playwright (E2E)', 'Mocked API layers', 'Type checking (tsc)', 'WCAG accessibility'],
  },
  {
    title: { en: 'Patterns', ko: '패턴' },
    skills: ['MVC', 'Middleware', 'Dependency Injection', 'Decorators'],
  },
  {
    title: { en: 'DevOps', ko: 'DevOps' },
    skills: ['Linux (Ubuntu)', 'Nginx', 'DNS', 'Firewall', 'Docker', 'PM2', 'GitHub Actions', 'GitHub Pages', 'Render', 'pnpm Monorepo', 'DB Migrations (Drizzle Kit)', 'PowerShell / Windows automation'],
  },
  {
    title: { en: 'Tools', ko: '도구' },
    skills: ['VSCode', 'Postman', 'Yarn', 'NVM', 'NPM', 'Z Shell', 'FileZilla', 'GitHub', 'MongoDB Compass', 'Figma'],
  },
]

const content = {
  en: {
    label: 'Skills',
    title: 'Stack breadth, production discipline.',
    copy: 'A working toolkit shaped by full-stack and mobile delivery, applied AI, and the realities of operating software after launch.',
  },
  ko: {
    label: '기술',
    title: '넓은 스택, 운영의 규율.',
    copy: '풀스택·모바일 개발, 실전 AI, 그리고 출시 이후 소프트웨어를 운영하며 다듬어진 실무 도구들입니다.',
  },
}

const sectionMotion = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
  viewport: { once: true, amount: 0.15 },
}

function SkillCard({ title, skills }) {
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)')

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const rotateX = ((y / rect.height) - 0.5) * -7
    const rotateY = ((x / rect.width) - 0.5) * 8
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`)
  }

  const resetTransform = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)')
  }

  return (
    <div
      className="glass-panel rounded-[28px] p-6 transition-transform duration-300 ease-out"
      style={{ transform }}
      onMouseMove={handleMove}
      onMouseLeave={resetTransform}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className="mono-heading text-lg tracking-[0.16em] text-white uppercase">{title}</h3>
        <span className="h-px flex-1 bg-[var(--color-border)]" />
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="mono-heading rounded-full border border-white/8 px-3 py-2 text-[0.73rem] tracking-[0.12em] text-white/60 uppercase transition-colors duration-300 hover:border-[rgba(0,212,255,0.28)] hover:text-[var(--color-accent)]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const { t } = useLang()
  const c = t(content)

  return (
    <motion.section id="skills" className="section-shell" {...sectionMotion}>
      <p className="section-label">{c.label}</p>
      <div className="mb-12 max-w-3xl">
        <h2 className="section-title">{c.title}</h2>
        <p className="section-copy mt-6">
          {c.copy}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group) => (
          <SkillCard key={group.title.en} title={t(group.title)} skills={group.skills} />
        ))}
      </div>
    </motion.section>
  )
}
