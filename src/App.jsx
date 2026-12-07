import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects, steps, EMAIL } from './data.js'

const ease = [0.22, 1, 0.36, 1]
const Arrow = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 5h5v5M19 5l-8 8" /><path d="M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4" />
  </svg>
)

function Intro({ onDone }) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = sessionStorage.getItem('dory-intro') === '1'
    if (seen || reduce) { onDone(); return }
    document.documentElement.style.overflow = 'hidden'
    const t = setTimeout(() => { sessionStorage.setItem('dory-intro', '1'); document.documentElement.style.overflow = ''; onDone() }, 2100)
    return () => clearTimeout(t)
  }, [])
  return (
    <motion.div className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#050505] px-6 py-7 md:px-12"
      initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.6 } }}>
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.32em] text-[#8c867c]"><span>DORY</span><span>٢٠٢٦</span></div>
      <div className="mx-auto w-full max-w-[1000px]">
        <div className="overflow-hidden">
          <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease }}
            className="font-display text-[clamp(1.8rem,6vw,4.2rem)] font-extrabold leading-[1.15]">أربعة أنظمة</motion.div>
        </div>
        <div className="overflow-hidden">
          <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.26, ease }}
            className="font-display text-[clamp(1.8rem,6vw,4.2rem)] font-extrabold leading-[1.15] text-[#e0a34a]">كل واحدة شغالة على نت.</motion.div>
        </div>
      </div>
      <div><motion.div className="h-px bg-[#e0a34a]" initial={{ scaleX: 0, originX: 1 }} animate={{ scaleX: 1 }} transition={{ duration: 1.7, ease }} /></div>
    </motion.div>
  )
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'border-b border-[color:var(--line)] bg-[#050505]/80 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#e0a34a] font-display text-[13px] font-black text-[#050505]">D</span>
          <span className="font-mono text-[11px] tracking-[0.3em]">DORY</span>
        </a>
        <nav className="hidden items-center gap-8 text-[13px] text-[#8c867c] md:flex">
          <a href="#work" className="link-underline hover:text-[#f4efe6]">الشغل</a>
          <a href="#process" className="link-underline hover:text-[#f4efe6]">طريقة الشغل</a>
          <a href="#contact" className="link-underline hover:text-[#f4efe6]">التواصل</a>
        </nav>
        <a href={`mailto:${EMAIL}`} className="rounded-full border border-[color:var(--line)] px-4 py-2 text-[12px] transition-colors hover:border-[#e0a34a] hover:text-[#e0a34a]">تواصل معانا</a>
      </div>
    </header>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, -90])
  const rot = useTransform(scrollYProgress, [0, 1], [0, 8])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const [wide, setWide] = useState(false)
  useEffect(() => { setWide(window.matchMedia('(min-width: 1024px)').matches) }, [])
  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-24">
      <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'radial-gradient(70% 55% at 78% 22%, rgba(224,163,74,0.13), transparent 65%)' }} />
      <div className="mx-auto grid w-full max-w-[1240px] gap-12 px-5 md:px-10 lg:grid-cols-2 lg:items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }}
            className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.28em] text-[#8c867c]">
            <span className="h-1 w-1 rounded-full bg-[#e0a34a]" /> SHIPPED &amp; LIVE
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, delay: 0.18, ease }}
            className="mt-7 text-balance font-display text-[clamp(2.4rem,7.6vw,4.9rem)] font-extrabold leading-[1.1]">
            شغل حقيقي،<br />مش عرض تصميم.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.32, ease }}
            className="mt-6 max-w-[44ch] text-[15.5px] leading-8 text-[#8c867c]">
            بنبني مواقع وأنظمة لعيادات، متاجر، ومنصات تعليم — من أول الشكل لحد اللينك اللي العميل بيفتحه.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.42, ease }}
            className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="rounded-full bg-[#e0a34a] px-6 py-3.5 text-[13.5px] font-semibold text-[#050505] transition-transform hover:-translate-y-0.5">شوف الشغل</a>
            <a href={`mailto:${EMAIL}`} className="rounded-full border border-[color:var(--line)] px-6 py-3.5 text-[13.5px] transition-colors hover:border-[#f4efe6]">اتكلم معانا</a>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10.5px] tracking-[0.14em] text-[#8c867c]">
            <span>04 PROJECTS</span><span className="h-3 w-px bg-[color:var(--line)]" />
            <span>AR / EN</span><span className="h-3 w-px bg-[color:var(--line)]" /><span>MOBILE FIRST</span>
          </motion.div>
        </div>
        <motion.div style={{ y, scale, rotateX: wide ? rot : 0 }} className="scene3d">
          <motion.a href={projects[0].url} target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, rotateY: -18, rotateX: 10, y: 40 }} animate={{ opacity: 1, rotateY: -8, rotateX: 4, y: 0 }}
            transition={{ duration: 1.4, delay: 0.35, ease }} className="screen3d block">
            <img src={projects[0].img} alt="دوري — نظام إدارة عيادات" width="1356" height="847" />
          </motion.a>
        </motion.div>
      </div>
      <div className="mx-auto mt-14 flex w-full max-w-[1240px] items-center justify-between px-5 font-mono text-[10px] tracking-[0.24em] text-[#8c867c] md:px-10">
        <span>SCROLL</span><span className="mx-4 h-px flex-1 bg-[color:var(--line)]" /><span>٢٠٢٦</span>
      </div>
    </section>
  )
}

function Scene({ p, i }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [16, 0])
  const y = useTransform(scrollYProgress, [0, 1], [70, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.35, 1])
  const [wide, setWide] = useState(false)
  useEffect(() => { setWide(window.matchMedia('(min-width: 1024px)').matches) }, [])
  return (
    <section ref={ref} id={p.id} className="border-t border-[color:var(--line)] py-16 md:py-24">
      <div className={`mx-auto grid max-w-[1240px] gap-8 px-5 md:px-10 lg:grid-cols-2 lg:items-center lg:gap-16 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <motion.div style={{ y, opacity }}>
          <div className="flex items-center gap-3 font-mono text-[10.5px] tracking-[0.24em] text-[#8c867c]">
            <span className="text-[#e0a34a]">{p.no}</span><span className="h-px w-10 bg-[color:var(--line)]" />{p.kind}
          </div>
          <h2 className="mt-5 text-balance font-display text-[clamp(1.7rem,4.6vw,2.8rem)] font-extrabold leading-[1.2]">{p.name}</h2>
          <p className="mt-4 max-w-[44ch] text-[15px] leading-8 text-[#8c867c]">{p.line}</p>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="group mt-7 inline-flex items-center gap-2.5 text-[13px]">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-[color:var(--line)] transition-colors group-hover:border-[#e0a34a] group-hover:text-[#e0a34a]"><Arrow /></span>
            <span className="link-underline">افتح الموقع</span>
            <span className="font-mono text-[10px] text-[#8c867c]" dir="ltr">{p.domain}</span>
          </a>
        </motion.div>
        <div className="scene3d">
          <motion.a href={p.url} target="_blank" rel="noopener noreferrer" style={{ rotateX: wide ? rotateX : 0 }} className="screen3d block">
            <img src={p.img} alt={`لقطة من ${p.name}`} loading="lazy" width="1356" height="847" />
          </motion.a>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="border-t border-[color:var(--line)] py-16 md:py-24">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="flex items-baseline gap-3 font-mono text-[10.5px] tracking-[0.24em] text-[#8c867c]"><span className="text-[#e0a34a]">05</span>PROCESS</div>
        <h2 className="mt-4 text-balance font-display text-[clamp(1.6rem,4.4vw,2.6rem)] font-extrabold leading-[1.2]">نسمع. نرسم. نبني. نسلّم.</h2>
        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="border-t border-[color:var(--line)] pt-5">
              <span className="font-mono text-[10.5px] tracking-[0.2em] text-[#e0a34a]">{s.n}</span>
              <h3 className="mt-3 font-display text-[18px] font-bold">{s.t}</h3>
              <p className="mt-2 text-[13px] leading-7 text-[#8c867c]">{s.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="border-t border-[color:var(--line)] py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-10">
        <div className="font-mono text-[10.5px] tracking-[0.24em] text-[#8c867c]"><span className="text-[#e0a34a]">06</span> — التواصل</div>
        <h2 className="mt-5 max-w-[20ch] text-balance font-display text-[clamp(1.8rem,5.4vw,3.4rem)] font-extrabold leading-[1.18]">عندك مشروع؟ ابعت وصف قصير.</h2>
        <a href={`mailto:${EMAIL}`} dir="ltr"
          className="mt-8 inline-block border-b border-[#e0a34a] pb-2 font-display text-[clamp(1.05rem,3.4vw,2rem)] font-bold transition-colors hover:text-[#e0a34a]">
          {EMAIL}
        </a>
        <p className="mt-5 max-w-[46ch] text-[13.5px] leading-7 text-[#8c867c]">اكتب المشكلة والميزانية التقريبية، وهنرد على نفس الإيميل.</p>
      </div>
    </section>
  )
}

export default function App() {
  const [intro, setIntro] = useState(true)
  return (
    <>
      {intro && <Intro onDone={() => setIntro(false)} />}
      <div className="grain" />
      <div className="vignette" />
      <Header />
      <main>
        <Hero />
        <div id="work" className="mx-auto max-w-[1240px] px-5 pb-2 pt-16 md:px-10 md:pt-24">
          <div className="flex items-baseline gap-3 font-mono text-[10.5px] tracking-[0.24em] text-[#8c867c]"><span className="text-[#e0a34a]">01—04</span>SELECTED WORK</div>
          <h2 className="mt-4 max-w-[24ch] text-balance font-display text-[clamp(1.7rem,4.6vw,2.8rem)] font-extrabold leading-[1.2]">أربعة مشاريع على نت. افتح أي واحد من موبايلك.</h2>
        </div>
        {projects.map((p, i) => <Scene key={p.id} p={p} i={i} />)}
        <Process />
        <Contact />
      </main>
      <footer className="border-t border-[color:var(--line)] py-8">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-5 font-mono text-[10.5px] tracking-[0.2em] text-[#8c867c] md:flex-row md:px-10">
          <span>DORY — ٢٠٢٦</span><span>BUILT FROM SCRATCH</span>
        </div>
      </footer>
    </>
  )
}
