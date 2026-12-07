import { motion } from 'framer-motion'
import { useLang } from '../i18n'
import qrIos from '../assets/qr/seoulgijibae-ios.svg'
import qrAndroid from '../assets/qr/seoulgijibae-android.svg'
import clinicBoard from '../assets/projects/clinic-flow-board.png'
import meflowSeoGeo from '../assets/projects/meflow-seo-geo.png'
import ga4Overview from '../assets/projects/ga4-overview.png'
import ga4Reports from '../assets/projects/ga4-reports.png'

// 대표 프로젝트는 넓은 카드 — Seoul Gijibae(앱 QR 포함)와 병원 운영 플랫폼(스크린샷 포함).
// QR 은 스토어 주소로 미리 만든 정적 SVG (src/assets/qr) — 외부 QR 서비스·런타임 라이브러리 없음.

const ui = {
  en: {
    label: 'Projects',
    title: 'Selected production work.',
    copy: 'Products delivered and launched for real-world use — on the web, in the app stores and inside a working clinic.',
    built: 'What I built',
    stack: 'Stack',
    getApp: 'Get the app',
    scanHint: 'Scan with your phone camera, or tap to open the store.',
    storeAria: (label, platform) => `Download Seoul Gijibae on ${label} (${platform})`,
    qrAlt: (label) => `QR code: Seoul Gijibae on ${label}`,
    morePdf: 'For more projects and details see my portfolio PDF file.',
    openFull: 'Open full-size screenshot',
    statusLabel: 'Payments:',
  },
  ko: {
    label: '프로젝트',
    title: '실제 운영 중인 작업들.',
    copy: '웹, 앱스토어, 그리고 실제 병원 현장에서 사용되도록 출시한 제품들입니다.',
    built: '구현 내용',
    stack: '기술 스택',
    getApp: '앱 다운로드',
    scanHint: '휴대폰 카메라로 스캔하거나, 눌러서 스토어로 이동하세요.',
    storeAria: (label, platform) => `${label}(${platform})에서 서울기지배 다운로드`,
    qrAlt: (label) => `QR 코드: ${label}의 서울기지배`,
    morePdf: '더 많은 프로젝트와 상세 내용은 포트폴리오 PDF를 참고해 주세요.',
    openFull: '스크린샷 원본 크기로 보기',
    statusLabel: '결제 현황:',
  },
}

const seoulGijibae = {
  url: 'https://www.seoulgijibae.com/',
  stack: [
    'React', 'TypeScript', 'Vite', 'Capacitor', 'Next.js', 'tRPC', 'Drizzle ORM', 'PostgreSQL',
    'AWS Lambda', 'SST', 'Claude API', 'Eximbay', 'OneSignal', 'GA4', 'Playwright', 'Vitest',
  ],
  stores: [
    { label: 'App Store', platform: 'iOS', url: 'https://apps.apple.com/app/id6786538222', qr: qrIos },
    { label: 'Google Play', platform: 'Android', url: 'https://play.google.com/store/apps/details?id=com.meflow.seoulapp', qr: qrAndroid },
  ],
  en: {
    name: 'Seoul Gijibae',
    kicker: 'Live · Web + iOS + Android',
    description:
      'Medical tourism platform connecting international patients with verified Seoul clinics, beauty shops and travel services — in several languages, with real bookings and payments.',
    highlights: [
      'Patient app in several languages (incl. Arabic RTL), React + Capacitor, shipped to the App Store and Google Play, plus a Next.js SEO website with a 17,000-clinic directory.',
      'Type-safe API with tRPC and Drizzle ORM on PostgreSQL, running on AWS Lambda via SST. GitHub Actions runs migrations, then deploys.',
      'Eximbay payments end-to-end: reservation deposits, server-side verification and refunds. Prices are stored in KRW and shown in USD from live FX rates.',
      'Trust & safety: AI (Claude API) detects phone numbers and messenger IDs shared in clinic and shop chats, masks them and alerts admins on Telegram. Added direct-deal sanctions for clinics and user blocking.',
      'Community features: gender-separated stay-share and companion matching, 1:1 chats, plus AI moderation and auto-translation of posts and reviews.',
      'Three role-based admin dashboards (platform, clinic, partner) for bookings, settlements, sanctions and live chat monitoring.',
      'Test-first delivery: Vitest unit tests and Playwright end-to-end tests with a mocked tRPC layer.',
    ],
  },
  ko: {
    name: '서울기지배 (Seoul Gijibae)',
    kicker: '운영 중 · 웹 + iOS + Android',
    description:
      '해외 환자를 검증된 서울의 병원, 뷰티숍, 여행 서비스와 연결하는 의료관광 플랫폼 — 여러 언어, 실제 예약과 결제.',
    highlights: [
      '여러 언어(아랍어 RTL 포함)를 지원하는 환자용 앱을 React + Capacitor로 개발해 App Store와 Google Play에 출시했고, 17,000개 병원 디렉터리를 갖춘 Next.js SEO 웹사이트도 구축했습니다.',
      'PostgreSQL 위에 tRPC와 Drizzle ORM으로 타입 안전한 API를 만들고, SST로 AWS Lambda에서 운영합니다. GitHub Actions가 마이그레이션을 실행한 뒤 배포합니다.',
      'Eximbay 결제를 엔드투엔드로 연동했습니다: 예약 보증금, 서버 측 검증, 환불. 가격은 원화로 저장하고 실시간 환율로 USD로 표시합니다.',
      '신뢰·안전: AI(Claude API)가 병원·숍 채팅에서 공유된 전화번호와 메신저 ID를 감지해 마스킹하고 텔레그램으로 관리자에게 알립니다. 병원 직거래 제재와 사용자 차단 기능도 추가했습니다.',
      '커뮤니티: 성별을 분리한 숙소 쉐어·동행 매칭, 1:1 채팅, AI 모더레이션과 게시글·리뷰 자동 번역.',
      '예약, 정산, 제재, 실시간 채팅 모니터링을 위한 역할별 관리자 대시보드 3종(플랫폼, 병원, 파트너).',
      '테스트 우선 개발: Vitest 단위 테스트와 mock tRPC 계층을 사용한 Playwright E2E 테스트.',
    ],
  },
}

// 서울기지배 보안·아키텍처 — seoulgijibae-xavfsizlik 문서에서 공개해도 되는 내용만 추림
// (미해결 항목, 숨은 테스트 로그인, 정확한 차단 임계값, 내부 파일 경로는 제외)
const security = {
  en: {
    name: 'Security & Architecture',
    kicker: 'Seoul Gijibae · Behind the app',
    description:
      'Serverless by design and defended at every layer — from the API gateway to the database and the payment flow.',
    flow: ['App · Web · Admin', 'API Gateway', 'Lambda (tRPC)', 'SQS → Worker', 'Supabase PostgreSQL'],
    groups: [
      {
        title: 'Serverless & traffic',
        items: [
          'API Gateway rate limiting and reserved Lambda concurrency keep cost and database connections bounded, even under attack.',
          'Long AI imports run on an SQS queue with a 15-minute worker; failed jobs are recorded, not retried, so AI is never paid for twice.',
          'Eight scheduled jobs run apart from user traffic; secrets live in SST Secrets, never in code.',
        ],
      },
      {
        title: 'Authentication & access',
        items: [
          'scrypt-hashed passwords, short-lived JWT access tokens with refresh tokens.',
          'Brute-force protection per account and per IP that never reveals whether an account exists; PKCE for Google and LINE login.',
          'Role-based API tiers and closed IDOR: the server trusts the token, never a client-sent user or clinic ID, and staff cannot raise their own role.',
        ],
      },
      {
        title: 'Data & privacy',
        items: [
          'Apps never touch the database directly; row-level security on tables and parameterized queries through Drizzle.',
          'Account deletion anonymizes personal data in one transaction and erases health answers, keeping only records the law requires.',
          'Clinic documents in private storage behind short-lived signed URLs; upload validation, HTML sanitizing and 18+ gating for community features.',
        ],
      },
      {
        title: 'Payment integrity',
        items: [
          'No card data stored — the server recalculates every amount (coupons, VAT, deposit) and rejects any mismatch.',
          'Three-way verification: the Eximbay response, a server-to-server re-query, and amount and order matched to the booking.',
          'Idempotent state changes stop double charges and double refunds; every attempt is logged and key events alert admins on Telegram.',
        ],
      },
    ],
    note: 'A security review after every major change.',
  },
  ko: {
    name: '보안 & 아키텍처',
    kicker: '서울기지배 · 앱의 뒤편',
    description: '처음부터 서버리스로 설계하고, API 게이트웨이부터 데이터베이스와 결제 흐름까지 모든 계층을 방어합니다.',
    flow: ['앱 · 웹 · 관리자', 'API Gateway', 'Lambda (tRPC)', 'SQS → 워커', 'Supabase PostgreSQL'],
    groups: [
      {
        title: '서버리스 & 트래픽',
        items: [
          'API Gateway 속도 제한과 Lambda 예약 동시성으로, 공격 상황에서도 비용과 DB 연결 수가 무한히 늘지 않습니다.',
          '오래 걸리는 AI 가져오기 작업은 SQS 큐와 15분 워커로 처리하고, 실패해도 재시도하지 않아 AI 비용이 두 번 나가지 않습니다.',
          '8개 예약 작업을 사용자 트래픽과 분리해 실행하고, 비밀 키는 코드가 아닌 SST Secret에 보관합니다.',
        ],
      },
      {
        title: '인증 & 접근 제어',
        items: [
          'scrypt 해시 비밀번호, 짧은 수명의 JWT 액세스 토큰과 리프레시 토큰.',
          '계정·IP 단위 무차별 대입 방어(계정 존재 여부 비노출), Google·LINE 로그인 PKCE 적용.',
          '역할 기반 API 등급과 IDOR 차단 — 서버는 클라이언트가 보낸 사용자·병원 ID가 아닌 토큰만 신뢰하며, 직원은 스스로 권한을 올릴 수 없습니다.',
        ],
      },
      {
        title: '데이터 & 개인정보',
        items: [
          '앱은 DB에 직접 접근하지 않으며, 테이블 RLS와 Drizzle의 파라미터화된 쿼리를 사용합니다.',
          '회원 탈퇴 시 하나의 트랜잭션으로 개인정보를 익명화하고 건강 관련 응답은 삭제하며, 법정 보관 기록만 남깁니다.',
          '병원 서류는 비공개 스토리지와 짧은 수명의 서명 URL로만 제공하고, 업로드 검증, HTML 정제, 커뮤니티 기능 만 18세 이상 제한을 적용했습니다.',
        ],
      },
      {
        title: '결제 무결성',
        items: [
          '카드 정보는 저장하지 않으며, 서버가 쿠폰·VAT·보증금까지 모든 금액을 다시 계산해 불일치를 거부합니다.',
          '3단계 검증: Eximbay 응답, 서버 간 재조회, 예약과 금액·주문번호 일치 확인.',
          '멱등한 상태 전환으로 이중 결제·이중 환불을 막고, 모든 시도를 기록하며 주요 이벤트는 텔레그램으로 관리자에게 알립니다.',
        ],
      },
    ],
    note: '큰 변경 뒤에는 반드시 보안 리뷰를 진행합니다.',
  },
}

const clinicPlatform = {
  image: clinicBoard,
  stack: [
    'JavaScript', 'Cloudflare Workers', 'Cloudflare D1', 'Firebase', 'Firestore', 'Firebase Auth',
    'Firebase Storage', 'PowerShell', 'WinForms', 'OpenAI API (RAG)', 'SQL Server (read-only)', 'HTML/CSS',
  ],
  en: {
    name: 'Clinic Operations Platform',
    kicker: 'In daily use · Orthopedic clinic · Real-time',
    description:
      'A real-time web platform that runs daily operations at a multi-floor orthopedic clinic. It is used by staff across reception, nursing, doctors and the 4th-floor therapy team.',
    imageAlt:
      'Patient-flow board: each treatment room is a column (x-ray, treatment rooms 1–3, holds) with a live waiting count, plus an alert for patients waiting over 10 minutes.',
    caption: 'Live patient-flow board — every room is a column, every patient a card that moves between them.',
    highlights: [
      'Built a live patient-flow board. Every checked-in patient appears as a card that moves room to room. All PCs and tablets see it in real time.',
      "Connected the board to the clinic's EMR (Bit) through Windows agents that read the database read-only. Patient cards, prescriptions and room routes are created automatically from EMR check-ins and orders, and an order deleted in the EMR is marked D/C on the board automatically.",
      "Built a prescription-approval workflow. A nurse's order change is sent to the room's doctor as a screenshot from a desktop capture bar (PowerShell/WinForms). Once the doctor confirms, the order is saved in the EMR automatically, after a pixel-exact check that nothing changed.",
      'Built a booking and statistics module for non-insured treatments (shockwave, cryo, manual therapy). It covers therapist schedules, first-visit detection, and monthly counts by code and therapist.',
      'Built a digital consent flow with on-screen signatures, a document-request tablet kiosk, waiting-room TV screens with masked names, and consultation audio recording.',
      'Built a RAG assistant for insurance billing rules on government (HIRA/MOHW) documents. It cites the source document and page for each answer. Tuning retrieval and adding a code index lifted accuracy on the test set to 11/11, with about 15-second answers.',
      'Built self-updating desktop agents with sha256-verified one-line installers, so a new clinic PC is set up in minutes.',
    ],
  },
  ko: {
    name: '병원 운영 플랫폼 (반듯한정형외과 서울대입구점 동선관리)',
    kicker: '매일 사용 중 · 정형외과 · 실시간',
    description:
      '여러 층으로 운영되는 정형외과의 일상 업무를 돌리는 실시간 웹 플랫폼입니다. 접수, 간호, 의사, 4층 치료팀 직원들이 매일 사용합니다.',
    imageAlt:
      '환자 동선 보드: 진료실마다 하나의 열(x-ray실, 진료실 1–3, 보류)과 실시간 대기 인원, 10분 이상 대기 환자 알림이 표시된 화면.',
    caption: '실시간 환자 동선 보드 — 진료실은 열, 환자는 진료실 사이를 이동하는 카드.',
    highlights: [
      '실시간 환자 동선 보드를 구축했습니다. 접수된 모든 환자가 카드로 표시되어 진료실에서 진료실로 이동하며, 모든 PC와 태블릿에 실시간으로 반영됩니다.',
      'Windows 에이전트가 병원 EMR(비트) 데이터베이스를 읽기 전용으로 조회해 보드와 연동합니다. EMR 접수·오더로부터 환자 카드, 처방, 진료실 동선이 자동 생성되고, EMR에서 삭제된 오더는 보드에서 자동으로 D/C 처리됩니다.',
      '처방 승인 워크플로를 구축했습니다. 간호사의 오더 변경이 데스크톱 캡처 바(PowerShell/WinForms)를 통해 스크린샷으로 해당 진료실 의사에게 전달되고, 의사가 확인하면 변경된 것이 없는지 픽셀 단위로 검증한 뒤 EMR에 자동 저장됩니다.',
      '비급여 치료(체외충격파, 냉동치료, 도수치료) 예약·통계 모듈을 구축했습니다. 치료사 스케줄, 초진 판별, 코드별·치료사별 월간 집계를 지원합니다.',
      '화면 서명 기반 전자 동의서, 서류 발급 태블릿 키오스크, 이름을 마스킹한 대기실 TV 화면, 상담 녹음 기능을 구축했습니다.',
      '정부(심평원/보건복지부) 문서 기반 보험 청구 기준 RAG 어시스턴트를 구축했습니다. 모든 답변에 출처 문서와 페이지를 표시하며, 검색 튜닝과 코드 인덱스 추가로 테스트셋 정확도 11/11, 응답 시간 약 15초를 달성했습니다.',
      'sha256으로 검증하는 원라인 설치 스크립트와 자동 업데이트 데스크톱 에이전트를 만들어, 새 병원 PC를 몇 분 만에 세팅할 수 있습니다.',
    ],
  },
}

const musafirMart = {
  url: 'https://musofirmart.com/',
  stack: [
    'React', 'TypeScript', 'Vite', 'Capacitor', 'Zustand', 'Tailwind CSS', 'tRPC', 'Supabase',
    'PostgreSQL', 'Supabase Edge Functions', 'Next.js', 'Toss Payments', 'Cloudflare', 'Vitest',
    'Playwright', 'pgTAP',
  ],
  en: {
    name: 'Musafir Mart',
    kicker: 'Personal project · Launching soon · Halal online mart',
    description:
      'Online store for Musafir Mart, a halal grocery in Chuncheon, Gangwon-do, that delivers halal products to foreign residents across Korea. The app is nearly finished.',
    status:
      'Toss Payments is integrated and working in test mode. Going live is waiting only on the merchant contract, which needs documents from the store.',
    highlights: [
      'Customer app in 4 languages (Uzbek, Russian, Korean, English): catalog, search, deals, cart, coupons, saved addresses, order tracking and push notifications.',
      'Toss Payments checkout (card, Toss Pay, Kakao Pay, virtual account), complete in test mode and ready to switch to live keys.',
      'Type-safe tRPC API running as a Supabase Edge Function, on Supabase PostgreSQL and Supabase Auth, with the schema managed through migrations.',
      'Admin panel (Next.js) for products, categories, orders, payments, customers, coupons, banners, notifications and an audit log.',
      'Deployed on Cloudflare. One React + Vite codebase serves the web and is packaged for iOS and Android with Capacitor.',
      'Strict test-first workflow: Vitest for API routers and edge functions, pgTAP database tests and Playwright end-to-end tests.',
    ],
  },
  ko: {
    name: '무사피르 마트 (Musafir Mart)',
    kicker: '개인 프로젝트 · 출시 예정 · 할랄 온라인 마트',
    description:
      '강원도 춘천의 할랄 식품점 무사피르 마트를 위한 온라인 마트로, 한국 전역의 외국인 주민에게 할랄 상품을 판매합니다. 개발이 거의 마무리되었습니다.',
    status:
      '토스페이먼츠 연동은 테스트 모드에서 완료되어 정상 동작합니다. 실서비스 전환은 마트 측 서류를 받아 가맹 계약을 체결하는 단계만 남았습니다.',
    highlights: [
      '4개 언어(우즈베크어, 러시아어, 한국어, 영어) 고객용 앱: 카탈로그, 검색, 특가, 장바구니, 쿠폰, 배송지 관리, 주문 조회, 푸시 알림.',
      '토스페이먼츠 결제(카드, 토스페이, 카카오페이, 가상계좌)를 테스트 모드에서 완성했으며, 라이브 키로 바로 전환할 수 있습니다.',
      'Supabase Edge Function 위에서 동작하는 타입 안전한 tRPC API, Supabase PostgreSQL과 Supabase Auth, 마이그레이션 기반 스키마 관리.',
      '상품, 카테고리, 주문, 결제, 고객, 쿠폰, 배너, 알림, 감사 로그를 관리하는 관리자 패널(Next.js).',
      'Cloudflare에 배포합니다. 하나의 React + Vite 코드베이스로 웹을 서비스하고, Capacitor로 iOS·Android 앱으로 패키징합니다.',
      '엄격한 테스트 우선 개발: API 라우터·엣지 함수용 Vitest, pgTAP DB 테스트, Playwright E2E 테스트.',
    ],
  },
}

// SEO & GEO 사례 — 구글에서 "미플로우" 검색 시 사이트링크 + AI 개요가 사이트를 출처로 인용
const meflowSeo = {
  url: 'https://meflowmarketing.com/',
  image: meflowSeoGeo,
  stack: ['SEO', 'GEO', 'Technical SEO', 'Structured data', 'hreflang', 'Google Search Console', 'GA4'],
  en: {
    name: 'MeFlow Marketing',
    kicker: 'SEO & GEO · Marketing website',
    description:
      'Website for MEFLOW, a Seoul medical-tourism marketing agency registered with the Ministry of Health and Welfare. Built to rank in Google and to be quoted by AI answer engines.',
    imageAlt:
      'Google search for 미플로우: service sitelinks from meflowmarketing.com and an AI Overview that describes MEFLOW and cites the site.',
    caption: 'Google search for "미플로우" — service sitelinks, and an AI Overview that cites the site as its source.',
    highlights: [
      'SEO: searching "미플로우" on Google shows the site with sitelinks for each service page.',
      "GEO: Google's AI Overview describes MEFLOW in the site's own words and links to it as the source.",
      'Service pages, titles and descriptions written so both search engines and LLMs can quote them directly.',
      'Same practice on Seoul Gijibae: a 17,000-clinic directory with structured data, hreflang and canonical pagination.',
    ],
  },
  ko: {
    name: '미플로우 마케팅 (MeFlow)',
    kicker: 'SEO & GEO · 마케팅 웹사이트',
    description:
      '보건복지부 등록 외국인환자 유치업체인 서울의 의료관광 마케팅 에이전시 미플로우의 웹사이트입니다. 구글 검색 상위 노출과 AI 답변 엔진 인용을 목표로 만들었습니다.',
    imageAlt:
      '구글에서 미플로우 검색: meflowmarketing.com 서비스 사이트링크와, 미플로우를 설명하며 사이트를 출처로 인용한 AI 개요.',
    caption: '구글 "미플로우" 검색 — 서비스별 사이트링크, 그리고 사이트를 출처로 인용한 AI 개요.',
    highlights: [
      'SEO: 구글에서 "미플로우"를 검색하면 서비스 페이지별 사이트링크와 함께 노출됩니다.',
      'GEO: 구글 AI 개요가 사이트의 문장 그대로 미플로우를 소개하고, 사이트를 출처로 연결합니다.',
      '검색 엔진과 LLM이 그대로 인용할 수 있도록 서비스 페이지, 제목, 설명을 구성했습니다.',
      '서울기지배에도 같은 방식 적용: 구조화 데이터, hreflang, canonical 페이지네이션을 갖춘 17,000개 병원 디렉터리.',
    ],
  },
}

// 애널리틱스 사례 — Firebase 에 연결된 GA4 속성(서울기지배 웹 + 앱)
const analytics = {
  images: [
    { src: ga4Overview, width: 1462, height: 935 },
    { src: ga4Reports, width: 1509, height: 942 },
  ],
  stack: ['Google Analytics 4', 'Firebase Analytics', 'Event tracking', 'Key events', 'Google Search Console'],
  en: {
    name: 'Product Analytics',
    kicker: 'Analytics · GA4 + Firebase · Seoul Gijibae',
    description:
      'A GA4 property linked to Firebase that measures Seoul Gijibae on the web and in the iOS and Android app — from the first visit to a paid booking.',
    imageAlts: [
      'GA4 home: 73 key events, 13K active users, 65K events and 13K sessions over the last 30 days.',
      'GA4 reports: active users by country, sessions by channel including Organic Search and AI Assistant, and views by page.',
    ],
    captions: ['30-day overview — key events, active users, events and sessions.', 'Users by country, sessions by channel, views by page.'],
    highlights: [
      'One GA4 property, linked to Firebase, collects events from the web app and the native iOS/Android app.',
      'A 34-event tracking plan covering search, clinic views and the booking and deposit steps; 73 key events in the last 30 days (+40%).',
      'About 13K active users, 13K sessions and 65K events in 30 days, broken down by country, channel and page.',
      'Channel reports separate Organic Search, Referral and AI Assistant traffic — AI-assistant sessions up 667%.',
    ],
  },
  ko: {
    name: '프로덕트 애널리틱스',
    kicker: '애널리틱스 · GA4 + Firebase · 서울기지배',
    description:
      'Firebase와 연결된 GA4 속성으로 서울기지배의 웹과 iOS·Android 앱을 측정합니다 — 첫 방문부터 결제된 예약까지.',
    imageAlts: [
      'GA4 홈: 최근 30일 주요 이벤트 73, 활성 사용자 1.3만, 이벤트 6.5만, 세션 1.3만.',
      'GA4 보고서: 국가별 활성 사용자, 자연 검색·AI 어시스턴트를 포함한 채널별 세션, 페이지별 조회수.',
    ],
    captions: ['30일 개요 — 주요 이벤트, 활성 사용자, 이벤트, 세션.', '국가별 사용자, 채널별 세션, 페이지별 조회수.'],
    highlights: [
      'Firebase와 연결된 하나의 GA4 속성이 웹과 네이티브 iOS·Android 앱의 이벤트를 함께 수집합니다.',
      '검색, 병원 조회, 예약·보증금 단계를 담은 34개 이벤트 추적 계획 — 최근 30일 주요 이벤트 73건(+40%).',
      '30일 동안 활성 사용자 약 1.3만, 세션 1.3만, 이벤트 6.5만을 국가·채널·페이지별로 분석합니다.',
      '채널 보고서에서 자연 검색, 추천, AI 어시스턴트 유입을 구분 — AI 어시스턴트 세션 667% 증가.',
    ],
  },
}

const projects = [
  {
    url: 'http://rentgo.uz/',
    en: {
      kicker: 'Personal project · Live website',
      name: 'RentGo',
      description:
        'Rental-focused web platform with a production-facing experience, built for users who need a fast and reliable property workflow.',
    },
    ko: {
      kicker: '개인 프로젝트 · 운영 중인 웹사이트',
      name: 'RentGo',
      description:
        '빠르고 안정적인 매물 관리 흐름이 필요한 사용자를 위해 만든, 실서비스 수준의 렌탈 웹 플랫폼.',
    },
  },
  {
    url: 'http://bookmed.uz/',
    en: {
      kicker: 'Personal project · Live website',
      name: 'BookMed',
      description:
        'Medical booking website designed to streamline patient interaction, appointment flows, and service discovery in a clean digital experience.',
    },
    ko: {
      kicker: '개인 프로젝트 · 운영 중인 웹사이트',
      name: 'BookMed',
      description:
        '환자 응대, 예약 흐름, 진료 서비스 탐색을 깔끔한 디지털 경험으로 정리한 의료 예약 웹사이트.',
    },
  },
]

const hostname = (url) => new URL(url).hostname.replace(/^www\./, '')

const cardMotion = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut' },
  viewport: { once: true, amount: 0.1 },
}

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

function StoreQr({ label, platform, url, qr, c }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={c.storeAria(label, platform)}
      className="group flex flex-col items-center gap-3 rounded-[22px] border border-[var(--color-border)] p-3 transition-colors duration-300 hover:border-[var(--color-accent)]"
    >
      {/* 종이빛 바탕 + 잉크색 모듈 — 어두운 화면에서도 스캔이 잘 되도록 밝은 타일 */}
      <img src={qr} alt={c.qrAlt(label)} width="132" height="132" className="h-[132px] w-[132px] rounded-[12px]" />
      <span className="text-center">
        <span className="mono-heading block text-[0.68rem] tracking-[0.2em] text-white/50 uppercase">{platform}</span>
        <span className="mt-1 block text-sm font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">{label}</span>
      </span>
    </a>
  )
}

function Highlights({ title, items }) {
  return (
    <>
      <p className="mono-heading mt-8 text-[0.7rem] tracking-[0.24em] text-white/50 uppercase">{title}</p>
      <ul className="mt-4 space-y-3 text-sm leading-7 text-white/64 md:text-[0.94rem]">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

function StackChips({ title, stack }) {
  return (
    <>
      <p className="mono-heading mt-8 text-[0.7rem] tracking-[0.24em] text-white/50 uppercase">{title}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {stack.map((s) => (
          <span key={s} className="mono-heading rounded-full border border-white/10 px-3 py-1.5 text-[0.7rem] tracking-[0.1em] text-white/60 uppercase">
            {s}
          </span>
        ))}
      </div>
    </>
  )
}

function SeoulGijibaeCard({ c }) {
  const { t } = useLang()
  const p = t(seoulGijibae)

  return (
    <motion.article {...cardMotion} className="glass-panel rounded-[30px] p-7 md:p-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">{p.kicker}</p>
          <h3 className="display-heading mt-4 text-3xl text-white md:text-4xl">{p.name}</h3>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70 md:text-[0.98rem]">{p.description}</p>

          <Highlights title={c.built} items={p.highlights} />
          <StackChips title={c.stack} stack={seoulGijibae.stack} />

          <div className="mt-8">
            <SiteLink url={seoulGijibae.url} />
          </div>
        </div>

        {/* 앱 다운로드 — 데스크톱에선 폰으로 스캔, 모바일에선 눌러서 스토어로 */}
        <aside className="lg:w-[312px]">
          <p className="mono-heading text-[0.7rem] tracking-[0.24em] text-white/50 uppercase">{c.getApp}</p>
          <p className="mt-3 text-sm leading-6 text-white/56">{c.scanHint}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {seoulGijibae.stores.map((store) => (
              <StoreQr key={store.label} {...store} c={c} />
            ))}
          </div>
        </aside>
      </div>
    </motion.article>
  )
}

function SecurityCard() {
  const { t } = useLang()
  const p = t(security)

  return (
    <motion.article {...cardMotion} className="glass-panel rounded-[30px] p-7 md:p-10">
      <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">{p.kicker}</p>
      <h3 className="display-heading mt-4 text-3xl text-white md:text-4xl">{p.name}</h3>
      <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70 md:text-[0.98rem]">{p.description}</p>

      {/* 요청 흐름 — 클라이언트에서 DB 까지 */}
      <ol className="mt-7 flex flex-wrap items-center gap-2">
        {p.flow.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            <span className="mono-heading rounded-full border border-[var(--color-border)] bg-white/[0.03] px-3 py-1.5 text-[0.7rem] tracking-[0.08em] text-white/75">
              {step}
            </span>
            {index < p.flow.length - 1 && <span aria-hidden className="text-[var(--color-accent)]">→</span>}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {p.groups.map((group) => (
          <section key={group.title} className="rounded-[22px] border border-[var(--color-border)] bg-white/[0.02] p-5">
            <h4 className="mono-heading text-[0.72rem] tracking-[0.2em] text-[var(--color-accent)] uppercase">{group.title}</h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-6 text-white/66">
              {group.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-6 text-sm leading-6 text-white/56">{p.note}</p>
    </motion.article>
  )
}

function ClinicPlatformCard({ c }) {
  const { t } = useLang()
  const p = t(clinicPlatform)

  return (
    <motion.article {...cardMotion} className="glass-panel rounded-[30px] p-7 md:p-10">
      <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">{p.kicker}</p>
      <h3 className="display-heading mt-4 text-3xl text-white md:text-4xl">{p.name}</h3>
      <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70 md:text-[0.98rem]">{p.description}</p>

      {/* 실제 화면 캡처(브라우저 주소창 포함). 누르면 원본 크기로 열림 */}
      <figure className="mt-8">
        <a
          href={clinicPlatform.image}
          target="_blank"
          rel="noreferrer"
          aria-label={c.openFull}
          className="block overflow-hidden rounded-[18px] border border-[var(--color-border)] bg-[#0e1014] transition-colors duration-300 hover:border-[var(--color-accent)]"
        >
          <img
            src={clinicPlatform.image}
            alt={p.imageAlt}
            width="1915"
            height="912"
            loading="lazy"
            className="block h-auto w-full"
          />
        </a>
        <figcaption className="mt-3 text-sm leading-6 text-white/56">{p.caption}</figcaption>
      </figure>

      <Highlights title={c.built} items={p.highlights} />
      <StackChips title={c.stack} stack={clinicPlatform.stack} />
    </motion.article>
  )
}

function SeoGeoCard({ c }) {
  const { t } = useLang()
  const p = t(meflowSeo)

  return (
    <motion.article {...cardMotion} className="glass-panel rounded-[30px] p-7 md:p-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
        <div className="min-w-0">
          <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">{p.kicker}</p>
          <h3 className="display-heading mt-4 text-3xl text-white md:text-4xl">{p.name}</h3>
          <p className="mt-5 text-sm leading-7 text-white/70 md:text-[0.98rem]">{p.description}</p>
          <Highlights title={c.built} items={p.highlights} />
          <StackChips title={c.stack} stack={meflowSeo.stack} />
          <div className="mt-8">
            <SiteLink url={meflowSeo.url} />
          </div>
        </div>

        {/* 실제 구글 검색 결과 캡처 — 누르면 원본 크기 */}
        <figure className="min-w-0">
          <a
            href={meflowSeo.image}
            target="_blank"
            rel="noreferrer"
            aria-label={c.openFull}
            className="block overflow-hidden rounded-[18px] border border-[var(--color-border)] transition-colors duration-300 hover:border-[var(--color-accent)]"
          >
            <img src={meflowSeo.image} alt={p.imageAlt} width="880" height="719" loading="lazy" className="block h-auto w-full" />
          </a>
          <figcaption className="mt-3 text-sm leading-6 text-white/56">{p.caption}</figcaption>
        </figure>
      </div>
    </motion.article>
  )
}

function AnalyticsCard({ c }) {
  const { t } = useLang()
  const p = t(analytics)

  return (
    <motion.article {...cardMotion} className="glass-panel rounded-[30px] p-7 md:p-10">
      <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">{p.kicker}</p>
      <h3 className="display-heading mt-4 text-3xl text-white md:text-4xl">{p.name}</h3>
      <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70 md:text-[0.98rem]">{p.description}</p>

      {/* GA4 화면 캡처 두 장 — 누르면 원본 크기 */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {analytics.images.map((image, index) => (
          <figure key={image.src} className="min-w-0">
            <a
              href={image.src}
              target="_blank"
              rel="noreferrer"
              aria-label={c.openFull}
              className="block overflow-hidden rounded-[18px] border border-[var(--color-border)] transition-colors duration-300 hover:border-[var(--color-accent)]"
            >
              <img src={image.src} alt={p.imageAlts[index]} width={image.width} height={image.height} loading="lazy" className="block h-auto w-full" />
            </a>
            <figcaption className="mt-3 text-sm leading-6 text-white/56">{p.captions[index]}</figcaption>
          </figure>
        ))}
      </div>

      <Highlights title={c.built} items={p.highlights} />
      <StackChips title={c.stack} stack={analytics.stack} />
    </motion.article>
  )
}

function MusafirMartCard({ c }) {
  const { t } = useLang()
  const p = t(musafirMart)

  return (
    <motion.article {...cardMotion} className="glass-panel rounded-[30px] p-7 md:p-10">
      <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">{p.kicker}</p>
      <h3 className="display-heading mt-4 text-3xl text-white md:text-4xl">{p.name}</h3>
      <p className="mt-5 max-w-3xl text-sm leading-7 text-white/70 md:text-[0.98rem]">{p.description}</p>

      {/* 결제 진행 상태 — 테스트 완료 / 실계약 대기 */}
      <div className="mt-6 flex max-w-3xl gap-3 rounded-[18px] border border-[rgba(214,69,112,0.3)] bg-[rgba(214,69,112,0.06)] px-5 py-4">
        <span aria-hidden className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]" />
        <p className="text-sm leading-7 text-white/72">
          <span className="font-semibold text-[var(--color-text)]">{c.statusLabel}</span> {p.status}
        </p>
      </div>

      <Highlights title={c.built} items={p.highlights} />
      <StackChips title={c.stack} stack={musafirMart.stack} />

      <div className="mt-8">
        <SiteLink url={musafirMart.url} />
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const { t } = useLang()
  const c = t(ui)

  return (
    <motion.section
      id="projects"
      className="section-shell"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.05 }}
    >
      <p className="section-label">{c.label}</p>
      <div className="mb-12 max-w-3xl">
        <h2 className="section-title">{c.title}</h2>
        <p className="section-copy mt-6">{c.copy}</p>
      </div>

      <div className="grid gap-6">
        <SeoulGijibaeCard c={c} />
        <SecurityCard />
        <ClinicPlatformCard c={c} />
        <MusafirMartCard c={c} />
        <SeoGeoCard c={c} />
        <AnalyticsCard c={c} />

        {/* 작은 카드 2장 */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const p = t(project)
            return (
              <motion.article
                key={project.url}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
                viewport={{ once: true, amount: 0.3 }}
                className="glass-panel flex flex-col rounded-[30px] p-7 md:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="mono-heading text-xs tracking-[0.28em] text-[var(--color-accent)] uppercase">
                      {p.kicker}
                    </p>
                    <h3 className="display-heading mt-4 text-2xl text-white">{p.name}</h3>
                  </div>
                  <span className="mt-2 h-px w-16 shrink-0 bg-[var(--color-accent)]" />
                </div>

                <p className="mt-6 flex-1 text-sm leading-7 text-white/64 md:text-[0.96rem]">{p.description}</p>

                <div className="mt-8">
                  <SiteLink url={project.url} />
                </div>
              </motion.article>
            )
          })}
        </div>

        <p className="text-sm leading-7 text-white/48">{c.morePdf}</p>
      </div>
    </motion.section>
  )
}
