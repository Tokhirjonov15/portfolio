/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'

// 언어 전환 — 외부 라이브러리 없이 context 하나. 각 컴포넌트가 { en, ko } 콘텐츠를 들고
// useLang().t(content) 로 현재 언어 쪽을 고른다. 선택은 localStorage 에 기억.

export const LANGS = [
  { code: 'en', label: 'EN' },
  { code: 'ko', label: '한국어' },
]

const STORAGE_KEY = 'portfolio-lang'
const LangContext = createContext({ lang: 'en', setLang: () => {}, t: (c) => c.en })

function initialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'ko') return saved
  } catch {
    // storage 차단 환경 — 아래 브라우저 언어로 폴백
  }
  return navigator.language?.toLowerCase().startsWith('ko') ? 'ko' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'ko'
        ? '사이드벡 (알렉스) — 모바일 · 풀스택 & DevOps 엔지니어'
        : 'Saidbek (Alex) — Mobile, Full Stack & DevOps Engineer'
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // 무시
    }
  }, [lang])

  const t = (content) => content[lang] ?? content.en

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
