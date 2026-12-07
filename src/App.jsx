import { useEffect, useState } from 'react'
import { motion, useScroll, useReducedMotion } from 'framer-motion'
import Intro from './Intro.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { projects, marquee, steps, services, EMAIL } from './data.js'
import { iconMap, Arrow, ArrowDown, Copy, Check } from './icons.jsx'

const ease = [0.22, 1, 0.36, 1]

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('dory-theme') || 'dark'
    } catch (e) {
      return 'dark'
    }
  })
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    try {
      localStorage.setItem('dory-theme', theme)
    } catch (e) {}
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function Header({ theme, toggle }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'border-b border-line bg-paper/92 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 md:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-lime font-display text-[15px] font-black text-black">
            D
          </span>
          <span className="leading-none">
            <span className="block font-mono text-[12.5px] tracking-[0.24em]">DORY</span>
            <span className="mt-1 block text-[10.5px] text-muted">استوديو برمجيات</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[13.5px] text-muted md:flex">
          <a href="#work" className="link-underline transition-colors hover:text-ink">الشغل</a>
          <a href="#process" className="link-underline transition-colors hover:text-ink">طريقة الشغل</a>
          <a href="#services" className="link-underline transition-colors hover:text-ink">بنعمل إيه</a>
          <a href="#contact" className="link-underline transition-colors hover:text-ink">التواصل</a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-muted">{theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}</span>
            <ThemeToggle theme={theme} toggle={toggle} />
          </div>
          <a
            href="#contact"
            className="hidden rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-paper transition-transform hover:-translate-y-0.5 sm:block"
          >
            تواصل معانا
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-28 md:pb-24 md:pt-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_70%_0%,rgba(199,242,75,0.14),transparent_62%)]" />
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 md:px-8 lg:grid-cols-[1.32fr_0.68fr] lg:items-center lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="flex items-center gap-2.5 text-[12px] text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            استوديو برمجيات — بنبني من الصفر
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease }}
            className="mt-6 font-display text-[clamp(2.5rem,8.2vw,5.1rem)] font-extrabold leading-[1.08] tracking-[-0.01em]"
          >
            بنبني أنظمة
            <br />
            <span className="relative inline-block">
              <span className="absolute inset-x-0 -bottom-[0.06em] -z-10 h-[0.12em] rounded-full bg-lime" />
              بتشتغل
            </span>{' '}
            كل يوم.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease }}
            className="mt-6 max-w-[47ch] text-[15.5px] leading-8 text-muted md:text-[16.5px]"
          >
            مواقع، متاجر، منصات تعليم وأنظمة إدارة. من أول الشكل لحد البيانات واللينك اللي بيشتغل على
            موبايل عميلك — كله بنعمله إحنا.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-[14px] font-semibold text-black transition-transform hover:-translate-y-0.5"
            >
              شوف الشغل
              <span className="transition-transform group-hover:translate-y-0.5">
                <ArrowDown />
              </span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-[14px] transition-colors hover:border-ink"
            >
              اتكلم معانا
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted"
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              ٤ مشاريع شغالة على نت
            </span>
            <span className="h-3 w-px bg-line" />
            <span>عربي وإنجليزي</span>
            <span className="h-3 w-px bg-line" />
            <span>موبايل أولًا</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
          className="rounded-2xl border border-line bg-card p-5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] tracking-[0.2em] text-muted">فهرس الشغل</span>
            <span className="font-mono text-[10.5px] text-muted">04</span>
          </div>
          <div className="mt-1">
            {projects.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="group flex items-center justify-between border-t border-line py-3.5 first:border-t-0"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[10.5px] text-muted">{p.no}</span>
                  <span className="text-[14.5px] font-medium">{p.name}</span>
                </span>
                <span className="text-muted transition-transform group-hover:-translate-x-0.5 group-hover:text-ink">
                  <Arrow />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-line bg-paper/60 px-4 py-3.5">
            <p className="text-[12px] leading-6 text-muted">
              بنشتغل على React و Firebase، وبنختبر على موبايل حقيقي قبل أي تسليم.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-muted/80" dir="ltr">
              <span>React</span>
              <span>Firebase</span>
              <span>Tailwind</span>
              <span>Vite</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  const items = [...marquee, ...marquee, ...marquee, ...marquee]
  return (
    <div className="overflow-hidden border-y border-line py-3.5">
      <div className="marquee-track" dir="ltr">
        {items.map((w, i) => (
          <span key={i} className="flex items-center whitespace-nowrap text-[13.5px] text-muted">
            <span className="px-6">{w}</span>
            <span className="text-lime">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Project({ p, index }) {
  return (
    <Reveal className="scroll-mt-24" delay={0.05}>
      <article id={p.id} className="grid gap-8 border-t border-line pt-10 md:pt-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.18em] text-muted">{p.no}</span>
            <span className="h-px w-8 bg-line" />
            <span className="text-[12px] text-muted">{p.category}</span>
          </div>
          <h3 className="mt-4 font-display text-[clamp(1.65rem,4.4vw,2.5rem)] font-extrabold leading-tight">
            {p.name}
          </h3>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-8 text-muted">{p.desc}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1 text-[11.5px] text-muted">
                {t}
              </span>
            ))}
          </div>

          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-2.5 text-[13.5px] font-medium"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-black">
              <Arrow />
            </span>
            <span className="link-underline">افتح الموقع</span>
            <span className="font-mono text-[10.5px] text-muted" dir="ltr">
              {p.domain}
            </span>
          </a>
        </div>

        <a href={p.url} target="_blank" rel="noopener noreferrer" className="browser block">
          <div className="browser-bar">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span className="mx-auto truncate font-mono text-[10.5px] text-muted" dir="ltr">
              {p.domain}
            </span>
          </div>
          <img src={p.img} alt={`لقطة من موقع ${p.name}`} loading={index === 0 ? 'eager' : 'lazy'} width="1356" height="847" />
        </a>
      </article>
    </Reveal>
  )
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1180px] px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[11px] tracking-[0.2em] text-muted">01</span>
          <span className="text-[12px] text-muted">الشغل</span>
        </div>
        <h2 className="mt-4 max-w-[26ch] text-balance font-display text-[clamp(1.8rem,5.2vw,3.2rem)] font-extrabold leading-[1.2]">
          أربع حاجات شغالة على نت
        </h2>
        <p className="mt-4 max-w-[52ch] text-[15px] leading-8 text-muted">
          مش موك أب ولا صور تصميم. كل واحد فيهم لينك تفتحه من موبايلك دلوقتي وتشوفه بعينك.
        </p>
      </Reveal>

      <div className="mt-12 space-y-14 md:mt-16 md:space-y-20">
        {projects.map((p, i) => (
          <Project key={p.id} p={p} index={i} />
        ))}
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="border-y border-line bg-card/40">
      <div className="mx-auto max-w-[1180px] px-5 py-16 md:px-8 md:py-24">
        <Reveal>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[11px] tracking-[0.2em] text-muted">02</span>
            <span className="text-[12px] text-muted">طريقة الشغل</span>
          </div>
          <h2 className="mt-4 max-w-[24ch] text-balance font-display text-[clamp(1.7rem,4.8vw,2.9rem)] font-extrabold leading-[1.2]">
            أربع خطوات، من غير لف ودوران
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.08}>
              <div className="border-t border-line pt-5">
                <span className="font-mono text-[11px] tracking-[0.18em] text-lime">{s.no}</span>
                <h3 className="mt-3 font-display text-[19px] font-bold">{s.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-7 text-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1180px] px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[11px] tracking-[0.2em] text-muted">03</span>
          <span className="text-[12px] text-muted">بنعمل إيه</span>
        </div>
        <h2 className="mt-4 max-w-[26ch] text-balance font-display text-[clamp(1.7rem,4.8vw,2.9rem)] font-extrabold leading-[1.2]">
          أي حاجة ليها شاشة وقاعدة بيانات
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon]
          return (
            <Reveal key={s.title} delay={i * 0.05} className="bg-paper">
              <div className="h-full p-6 transition-colors hover:bg-card">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-line text-lime">
                  <Icon />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[13px] leading-7 text-muted">{s.body}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch (e) {}
  }
  return (
    <section id="contact" className="px-3 pb-4 pt-6 md:px-6 md:pb-6">
      <Reveal className="mx-auto max-w-[1240px]">
        <div className="overflow-hidden rounded-[26px] bg-lime text-black">
          <div className="px-6 py-14 md:px-14 md:py-20">
            <div className="font-mono text-[11px] tracking-[0.2em] text-black/55">04 — التواصل</div>
            <h2 className="mt-4 max-w-[22ch] text-balance font-display text-[clamp(1.7rem,5.2vw,3.2rem)] font-extrabold leading-[1.2]">
              عندك عيادة، سنتر، أو فكرة متجر؟
            </h2>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-8 text-black/70">
              ابعت وصف قصير للحاجة اللي عايز تعملها، وقول لنا الميزانية التقريبية. هترد عليك على نفس
              الإيميل.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-6 py-3.5 text-[14px] font-semibold text-lime transition-transform hover:-translate-y-0.5"
                dir="ltr"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-black/25 px-5 py-3.5 text-[13px] font-medium transition-colors hover:border-black/60"
              >
                {copied ? <Check /> : <Copy />}
                {copied ? 'اتنسخ' : 'انسخ الإيميل'}
              </button>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/15 pt-6 text-[12px] text-black/60">
              <span>شغل من الصفر</span>
              <span className="h-3 w-px bg-black/20" />
              <span>كود ملكك</span>
              <span className="h-3 w-px bg-black/20" />
              <span>رد على الإيميل</span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-4 px-5 py-8 text-[11.5px] text-muted md:flex-row md:px-8">
      <span className="font-mono tracking-[0.2em]">DORY — ٢٠٢٦</span>
      <a href={`mailto:${EMAIL}`} className="link-underline hover:text-ink" dir="ltr">
        {EMAIL}
      </a>
    </footer>
  )
}

function Progress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-right bg-lime"
    />
  )
}

export default function App() {
  const [theme, toggle] = useTheme()
  return (
    <>
      <Intro />
      <Progress />
      <div className="grain" />
      <Header theme={theme} toggle={toggle} />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Process />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
