import { Route, Routes } from 'react-router-dom'
import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Hero from './components/Hero'
import AmbientInk from './components/AmbientInk'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

const sections = [
  { id: 'hero', label: { en: 'Home', ko: '홈' } },
  { id: 'about', label: { en: 'About', ko: '소개' } },
  { id: 'skills', label: { en: 'Skills', ko: '기술' } },
  { id: 'projects', label: { en: 'Projects', ko: '프로젝트' } },
  { id: 'experience', label: { en: 'Experience', ko: '경력' } },
  { id: 'education', label: { en: 'Education', ko: '학력' } },
  { id: 'contact', label: { en: 'Contact', ko: '연락처' } },
]

function SinglePagePortfolio() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--color-bg)] text-[var(--color-text)]">
      <AmbientInk />
      <div className="noise-overlay" />
      <Navbar sections={sections} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<SinglePagePortfolio />} />
    </Routes>
  )
}
