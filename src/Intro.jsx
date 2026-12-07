import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Intro() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem('dory-intro') === '1'
    } catch (e) {}
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (seen || reduce) return
    setOpen(true)
    document.documentElement.style.overflow = 'hidden'
    const t = setTimeout(done, 2200)
    return () => {
      clearTimeout(t)
      document.documentElement.style.overflow = ''
    }
  }, [])

  function done() {
    try {
      sessionStorage.setItem('dory-intro', '1')
    } catch (e) {}
    document.documentElement.style.overflow = ''
    setOpen(false)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro"
          onClick={done}
          className="fixed inset-0 z-[90] flex cursor-pointer select-none flex-col justify-between bg-black px-6 py-6 text-[#f3f0e7] md:px-12 md:py-9"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -28, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.32em]">DORY</span>
            <span className="text-[11px] text-[#f3f0e7]/50">استوديو برمجيات</span>
          </div>

          <div className="mx-auto w-full max-w-[900px]">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '115%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.2rem,7.2vw,5.2rem)] font-extrabold leading-[1.15]"
              >
                بنبني أنظمة
              </motion.div>
            </div>
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '115%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.2rem,7.2vw,5.2rem)] font-extrabold leading-[1.15] text-[#c7f24b]"
              >
                بتشتغل.
              </motion.div>
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#f3f0e7]/45">
              <span>LOADING</span>
              <span>٢٠٢٦</span>
            </div>
            <div className="h-[2px] w-full bg-[#f3f0e7]/15">
              <motion.div
                className="h-full bg-[#c7f24b]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.75, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
