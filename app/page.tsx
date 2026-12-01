'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

/* ============================================================
   MARUTHI FURNITURES — Editorial Landing Page
   Every photo falls back to the GitHub CDN if missing locally
   ============================================================ */

const PHONE = "919908267125"
const wa = (m: string) => "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(m)
const LOCAL = "/site/images"
const RAW = "https://raw.githubusercontent.com/saiarjunkoyalkar756-sudo/maruthi_furnitures/main/public/site/images"
const EASE = [0.22, 1, 0.36, 1] as const

/* image with CDN fallback — guarantees photos always render */
function fallback(name: string) {
  return (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.onerror = null
    e.currentTarget.src = RAW + "/" + name
  }
}

/* ---------- primitives ---------- */

function Line({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <span className={"block overflow-hidden " + className}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function Fade({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

function RevealImg({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={"overflow-hidden " + className}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

function Parallax({
  name, alt, className = "", strength = 50,
}: { name: string; alt: string; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength])
  return (
    <div ref={ref} className={"relative " + className}>
      <motion.img
        src={LOCAL + "/" + name}
        alt={alt}
        onError={fallback(name)}
        style={{ y, scale: 1.18 }}
        className="w-full h-full object-cover will-change-transform"
      />
    </div>
  )
}

function Photo({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return (
    <img
      src={LOCAL + "/" + name}
      alt={alt}
      onError={fallback(name)}
      loading="lazy"
      className={"object-cover " + className}
    />
  )
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      const t0 = performance.now()
      const step = (now: number) => {
        const p = Math.min((now - t0) / 1400, 1)
        setN(Math.floor(p * value))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
      obs.disconnect()
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [value])
  return <span ref={ref}>{n}{suffix}</span>
}

/* ---------- data ---------- */

const CATEGORIES = [
  { no: "01", name: "Mattresses", img: "mattresses.jpg", copy: "Orthopedic, rebonded and HD foam.", msg: "Please share your mattress range and prices." },
  { no: "02", name: "Steel Almirahs", img: "almirahs.jpg", copy: "18-gauge, powder-coated, mirror options.", msg: "Please share your steel almirah range and prices." },
  { no: "03", name: "Dressing Tables", img: "dressing.jpg", copy: "Polished steel vanities with mirrors.", msg: "Please share your dressing table range and prices." },
  { no: "04", name: "Air Coolers", img: "coolers.jpg", copy: "Copper motors built for Telangana summers.", msg: "Please share your air cooler range and prices." },
]

const GALLERY = [
  { name: "teak-cot.jpg", alt: "Seasoned teak cot" },
  { name: "eurotop-mattress.jpg", alt: "Eurotop mattress detail" },
  { name: "steel-almirah.jpg", alt: "Steel almirah interior" },
  { name: "teak-vanity.jpg", alt: "Vanity mirror detail" },
  { name: "tower-cooler.jpg", alt: "Tower cooler detail" },
  { name: "modular-lounge.jpg", alt: "Lounge seating detail" },
  { name: "mattresses.jpg", alt: "Mattress wall" },
  { name: "showroom-branded.jpg", alt: "Showroom floor" },
]

const MARQUEE = ["Orthopedic Mattresses", "Steel Almirahs", "Dressing Tables", "Air Coolers", "Sofa Cushions", "Custom Sizing"]

/* ---------- sections ---------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f()
    window.addEventListener("scroll", f, { passive: true })
    return () => window.removeEventListener("scroll", f)
  }, [])
  return (
    <header className={"fixed top-0 inset-x-0 z-50 transition-all duration-300 " + (scrolled ? "bg-cream/90 backdrop-blur-md border-b hairline" : "") }>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={LOCAL + "/maruthi-logo.png"} onError={fallback("maruthi-logo.png")} alt="Maruthi Furnitures" className="h-9 w-auto" />
          <span className="hidden sm:block font-serif text-xl leading-none">Maruthi</span>
        </a>
        <nav className="hidden lg:flex items-center gap-10 text-[13px] tracking-[0.18em] uppercase text-ink/70">
          <a className="hover:text-ink transition-colors" href="#collection">Collection</a>
          <a className="hover:text-ink transition-colors" href="#gallery">Gallery</a>
          <a className="hover:text-ink transition-colors" href="#visit">Showroom</a>
          <a className="hover:text-ink transition-colors" href="#contact">Contact</a>
        </nav>
        <div className="flex items-center gap-4">
          <a
            href={wa("Hello Maruthi Furnitures, please share your catalog.")}
            target="_blank"
            className="hidden sm:inline-flex items-center gap-2 text-[13px] font-medium bg-ink text-cream px-5 py-2.5 rounded-full hover:bg-bronze-dark transition-colors"
          >
            WhatsApp Catalog
          </a>
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 -mr-2" aria-label="Menu">
            <span className="block w-6 h-px bg-ink mb-1.5" />
            <span className="block w-6 h-px bg-ink" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-cream border-b hairline"
          >
            <div className="px-6 py-6 space-y-4">
              {[["Collection", "#collection"], ["Gallery", "#gallery"], ["Showroom", "#visit"], ["Contact", "#contact"]].map(([l, h]) => (
                <a key={l} href={h} onClick={() => setOpen(false)} className="block font-serif text-2xl text-ink/80">{l}</a>
              ))}
              <a href={wa("Hello Maruthi Furnitures, please share your catalog.")} target="_blank" className="inline-block bg-ink text-cream text-sm px-5 py-2.5 rounded-full">WhatsApp Catalog</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const txtY = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section id="top" ref={ref} className="relative pt-28 sm:pt-36 pb-16 sm:pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
        <motion.div style={{ y: txtY }} className="lg:col-span-6 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3 text-[11px] tracking-widest2 uppercase text-ink/50 mb-8"
          >
            <span>Est. 2010</span>
            <span className="w-8 h-px bg-bronze" />
            <span>Siddipet, Telangana</span>
          </motion.div>

          <h1 className="font-serif font-medium text-[15vw] sm:text-7xl lg:text-[5.2rem] xl:text-[6rem] leading-[0.98] tracking-tight text-balance">
            <Line>Comfort,</Line>
            <Line delay={0.12}><em className="text-bronze font-normal">crafted</em> for</Line>
            <Line delay={0.24}>generations</Line>
          </h1>

          <Fade delay={0.35} className="mt-8 max-w-md">
            <p className="text-[15px] sm:text-base leading-relaxed text-ink/60">
              Orthopedic mattresses, steel almirahs, dressing tables, air coolers and sofas —
              built in Siddipet for South Indian homes. Wholesale and retail, since 2010.
            </p>
          </Fade>

          <Fade delay={0.5} className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#visit"
              className="inline-flex items-center gap-3 bg-ink text-cream px-7 py-4 rounded-full text-sm font-medium hover:bg-bronze-dark transition-colors"
            >
              Visit the Showroom
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </a>
            <a
              href={wa("Hello Maruthi Furnitures, please share your catalog.")}
              target="_blank"
              className="group text-sm font-medium text-ink/70 hover:text-ink transition-colors"
            >
              Get the catalog on WhatsApp
              <span className="inline-block ml-1 transition-transform group-hover:translate-x-1">→</span>
            </a>
          </Fade>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-3 text-[12px] tracking-[0.15em] uppercase text-ink/45"
          >
            <span>15+ Years</span>
            <span>5000+ Homes</span>
            <span>Open All 7 Days</span>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-6 order-1 lg:order-2 relative">
          <RevealImg delay={0.15} className="aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]">
            <Parallax name="hero-suite.jpg" alt="Maruthi living suite" className="w-full h-full" strength={40} />
          </RevealImg>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
            className="absolute -bottom-6 left-4 sm:left-8 bg-cream border hairline pl-3 pr-5 py-3 shadow-card flex items-center gap-3"
          >
            <Photo name="eurotop-mattress.jpg" alt="Mattress detail" className="w-12 h-12 rounded-lg" />
            <div>
              <div className="text-[10px] tracking-widest2 uppercase text-bronze mb-0.5">Orthopedic Certified</div>
              <div className="font-serif text-base leading-tight">Doctor-approved sleep systems</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="absolute top-5 right-5 bg-cream/90 backdrop-blur px-4 py-2 text-[10px] tracking-[0.25em] uppercase text-ink/60"
          >
            4K Showroom
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <div className="border-y hairline bg-sand/60 py-4 overflow-hidden">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap will-change-transform"
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="font-serif italic text-xl sm:text-2xl text-ink/70 px-4">{t}</span>
            <span className="text-bronze px-4">—</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

function Collection() {
  return (
    <section id="collection" className="py-24 sm:py-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-16 sm:mb-24">
          <Fade className="lg:col-span-7">
            <div className="text-[11px] tracking-widest2 uppercase text-bronze mb-4">The Collection</div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-balance">
              Five rooms,<br />one promise of permanence.
            </h2>
          </Fade>
          <Fade delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="text-sm sm:text-[15px] leading-relaxed text-ink/55">
              Every series is specified like architecture — certified foam densities, 18-gauge
              cold-rolled steel and hand-finished polish. Explore each room below.
            </p>
          </Fade>
        </div>

        {/* 01 — sleep */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-24 sm:mb-32">
          <RevealImg className="lg:col-span-7 aspect-[4/3] sm:aspect-[16/11]">
            <Parallax name="eurotop-mattress.jpg" alt="Orthopedic eurotop mattress" className="w-full h-full" />
          </RevealImg>
          <Fade className="lg:col-span-4 lg:col-start-9">
            <div className="text-[11px] tracking-widest2 uppercase text-bronze mb-3">01 — Sleep Systems</div>
            <h3 className="font-serif text-3xl sm:text-4xl mb-4">Orthopedic Eurotop</h3>
            <p className="text-sm sm:text-[15px] text-ink/55 leading-relaxed mb-5">
              Rebonded and 32D jacquard cores engineered for neutral spinal alignment —
              single to king, 4 to 6 inch profiles.
            </p>
            <div className="text-[12px] tracking-[0.12em] uppercase text-ink/40 mb-6">72×36 · 75×36 · 75×72 King</div>
            <a href={wa("Please share the mattress range and prices.")} target="_blank" className="group inline-flex items-center gap-2 text-sm font-medium border-b border-ink/30 pb-1 hover:border-bronze hover:text-bronze-dark transition-colors">
              Explore the sleep series <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </Fade>
        </div>

        {/* 02 — storage */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-24 sm:mb-32">
          <Fade className="lg:col-span-4 lg:order-1 order-2">
            <div className="text-[11px] tracking-widest2 uppercase text-bronze mb-3">02 — Storage</div>
            <h3 className="font-serif text-3xl sm:text-4xl mb-4">Steel Almirahs</h3>
            <p className="text-sm sm:text-[15px] text-ink/55 leading-relaxed mb-5">
              Heavy 18-gauge cold-rolled wardrobes with multi-point locking,
              integrated safes and full mirror options.
            </p>
            <div className="text-[12px] tracking-[0.12em] uppercase text-ink/40 mb-6">P.C 48 · P.C 46 · Family 38</div>
            <a href={wa("Please share the steel almirah range and prices.")} target="_blank" className="group inline-flex items-center gap-2 text-sm font-medium border-b border-ink/30 pb-1 hover:border-bronze hover:text-bronze-dark transition-colors">
              Explore storage <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </Fade>
          <RevealImg className="lg:col-span-7 lg:col-start-6 lg:order-2 order-1 aspect-[4/3] sm:aspect-[16/11]">
            <Parallax name="steel-almirah.jpg" alt="Steel almirah wardrobe" className="w-full h-full" />
          </RevealImg>
        </div>

        {/* 03 + 04 pair */}
        <div className="grid sm:grid-cols-2 gap-8 lg:gap-12 mb-24 sm:mb-32">
          <div>
            <RevealImg className="aspect-[4/5]">
              <Parallax name="teak-vanity.jpg" alt="Dressing table vanity" className="w-full h-full" strength={40} />
            </RevealImg>
            <Fade className="mt-5 flex items-baseline justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-widest2 uppercase text-bronze mb-1">03 — Dressing</div>
                <div className="font-serif text-2xl">Polished Vanity Units</div>
              </div>
              <a href={wa("Please share the dressing table range and prices.")} target="_blank" className="text-sm text-bronze-dark hover:text-ink transition-colors whitespace-nowrap">Inquire →</a>
            </Fade>
          </div>
          <div className="sm:mt-16">
            <RevealImg delay={0.1} className="aspect-[4/5]">
              <Parallax name="tower-cooler.jpg" alt="Tower air cooler" className="w-full h-full" strength={40} />
            </RevealImg>
            <Fade delay={0.1} className="mt-5 flex items-baseline justify-between gap-4">
              <div>
                <div className="text-[11px] tracking-widest2 uppercase text-bronze mb-1">04 — Climate</div>
                <div className="font-serif text-2xl">Cool Xpert Towers</div>
              </div>
              <a href={wa("Please share the air cooler range and prices.")} target="_blank" className="text-sm text-bronze-dark hover:text-ink transition-colors whitespace-nowrap">Inquire →</a>
            </Fade>
          </div>
        </div>

        {/* 05 — living banner */}
        <RevealImg className="relative aspect-[16/9] sm:aspect-[21/9]">
          <Parallax name="modular-lounge.jpg" alt="Modular lounge seating" className="w-full h-full" strength={60} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
          <Fade className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 text-cream">
            <div className="text-[11px] tracking-widest2 uppercase text-bronze-light mb-2">05 — Living</div>
            <div className="font-serif text-3xl sm:text-4xl">Bespoke Modular Lounges</div>
            <a href={wa("Please share the sofa and cushion set range.")} target="_blank" className="mt-3 inline-block text-sm border-b border-cream/50 pb-0.5 hover:border-cream transition-colors">Configure your 3+1+1 →</a>
          </Fade>
        </RevealImg>
      </div>
    </section>
  )
}

function CategoryGrid() {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((c, i) => (
            <Fade key={c.no} delay={i * 0.08}>
              <a href={wa(c.msg)} target="_blank" className="group block">
                <div className="overflow-hidden aspect-[3/4] mb-4">
                  <Photo
                    name={c.img}
                    alt={c.name}
                    className="w-full h-full transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] tracking-widest2 text-ink/40">{c.no}</span>
                  <span className="font-serif text-xl sm:text-2xl group-hover:text-bronze-dark transition-colors">{c.name}</span>
                </div>
                <p className="text-[13px] text-ink/45 mt-1">{c.copy}</p>
              </a>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const row = [...GALLERY, ...GALLERY]
  return (
    <section id="gallery" className="py-24 sm:py-32 border-t hairline">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
        <Fade>
          <div className="text-[11px] tracking-widest2 uppercase text-bronze mb-4">The Gallery</div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">Inside the atelier</h2>
        </Fade>
        <Fade delay={0.1}>
          <p className="text-sm sm:text-[15px] text-ink/55 max-w-sm leading-relaxed">
            Grain, gauge and foam density — photographed on the showroom floor,
            exactly as you will find them.
          </p>
        </Fade>
      </div>
      <div className="overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="flex gap-4 sm:gap-6 w-max will-change-transform"
        >
          {row.map((g, i) => (
            <div key={i} className="w-[240px] sm:w-[320px] shrink-0 overflow-hidden">
              <Photo
                name={g.name}
                alt={g.alt}
                className="w-full aspect-[4/5] hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Story() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])

  return (
    <section id="story" ref={ref} className="relative">
      <div className="relative h-[70vh] sm:h-[85vh] overflow-hidden">
        <motion.img
          src={LOCAL + "/showroom-branded.jpg"}
          onError={fallback("showroom-branded.jpg")}
          alt="Maruthi showroom, Siddipet"
          style={{ y }}
          className="absolute inset-0 w-full h-[130%] object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 w-full">
            <Fade>
              <div className="text-[11px] tracking-widest2 uppercase text-bronze-light mb-5">The Story</div>
              <blockquote className="font-serif italic text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] text-cream max-w-3xl text-balance">
                “Fifteen years of trust, built one home at a time.”
              </blockquote>
              <p className="mt-6 max-w-xl text-sm sm:text-[15px] leading-relaxed text-cream/70">
                What began as a single counter on Bypass Road is now Siddipet's destination
                for sleep and steel — run by the same family, with the same refusal to
                compromise on gauge, density or grain.
              </p>
            </Fade>
          </div>
        </div>
      </div>

      <div className="border-b hairline bg-cream">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-12 grid grid-cols-3 divide-x divide-ink/10 text-center">
          {[
            { v: 15, s: "+", l: "Years in Siddipet" },
            { v: 5000, s: "+", l: "Homes furnished" },
            { v: 30, s: "+", l: "Products in range" },
          ].map((s, i) => (
            <Fade key={i} delay={i * 0.08} className="px-3">
              <div className="font-serif text-4xl sm:text-5xl"><Counter value={s.v} suffix={s.s} /></div>
              <div className="mt-2 text-[11px] tracking-[0.18em] uppercase text-ink/45">{s.l}</div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section id="visit" className="py-24 sm:py-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <RevealImg className="lg:col-span-6 aspect-[4/3]">
          <Parallax name="showroom.jpg" alt="Inside the Maruthi showroom" className="w-full h-full" strength={40} />
        </RevealImg>
        <div className="lg:col-span-5 lg:col-start-8">
          <Fade>
            <div className="text-[11px] tracking-widest2 uppercase text-bronze mb-4">The Showroom</div>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] mb-6 text-balance">
              Touch it. Test it. Then decide.
            </h2>
            <p className="text-sm sm:text-[15px] text-ink/55 leading-relaxed mb-8">
              Press every mattress, swing every almirah door and check every joint under
              showroom light. Our team walks you through sizes, foam densities and steel gauges
              without a single hard sell.
            </p>
          </Fade>
          <Fade delay={0.1}>
            <dl className="space-y-4 text-sm border-t hairline pt-8">
              {[
                ["Address", "Bypass Road, Mytri Vanam, Beside RS Metro Garden, Siddipet — 502103"],
                ["Hours", "Monday to Sunday, 9:30 AM – 9:30 PM"],
                ["Phone", "+91 9908267125"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[90px_1fr] gap-4">
                  <dt className="text-[11px] tracking-widest2 uppercase text-ink/40 pt-0.5">{k}</dt>
                  <dd className="text-ink/75">{v}</dd>
                </div>
              ))}
            </dl>
          </Fade>
          <Fade delay={0.2} className="mt-9 flex flex-wrap gap-4">
            <a
              href="https://maps.app.goo.gl/HXXPsA8vDLrzfBRb6?g_st=iw"
              target="_blank"
              className="inline-flex items-center gap-2 bg-ink text-cream px-6 py-3.5 rounded-full text-sm font-medium hover:bg-bronze-dark transition-colors"
            >
              Get directions
            </a>
            <a
              href={wa("Hello, I am planning a visit to the showroom.")}
              target="_blank"
              className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3.5 rounded-full text-sm font-medium hover:border-ink hover:bg-ink hover:text-cream transition-colors"
            >
              Schedule a visit
            </a>
          </Fade>
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section id="contact" className="bg-ink text-cream">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-12 gap-10 items-center">
        <Fade className="lg:col-span-8">
          <div className="text-[11px] tracking-widest2 uppercase text-bronze-light mb-5">Concierge</div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-balance">
            Bring your room's measurements.<br /><em className="text-bronze-light font-normal">We will do the rest.</em>
          </h2>
        </Fade>
        <Fade delay={0.12} className="lg:col-span-4">
          <p className="text-sm text-cream/60 leading-relaxed mb-7">
            Custom sizes, dealer pricing and credit for contractors — one WhatsApp
            message away. Replies within the hour, all seven days.
          </p>
          <a
            href={wa("Hello Maruthi Furnitures, I have an inquiry.")}
            target="_blank"
            className="inline-flex items-center justify-center gap-2 bg-cream text-ink px-8 py-4 rounded-full text-sm font-semibold hover:bg-bronze-light transition-colors w-full sm:w-auto"
          >
            WhatsApp the concierge
          </a>
        </Fade>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-cream border-t hairline">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="font-serif text-[16vw] sm:text-8xl lg:text-[9rem] leading-none tracking-tight text-ink/90 select-none">
          Maruthi
        </div>
        <div className="mt-10 grid sm:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="text-[11px] tracking-widest2 uppercase text-ink/40 mb-3">Visit</div>
            <p className="text-ink/60 leading-relaxed">Bypass Road, Mytri Vanam,<br />Beside RS Metro Garden, Siddipet 502103</p>
          </div>
          <div>
            <div className="text-[11px] tracking-widest2 uppercase text-ink/40 mb-3">Contact</div>
            <p className="text-ink/60 leading-relaxed">
              <a className="hover:text-ink" href="tel:+919908267125">+91 9908267125</a><br />
              maruthifurnitures001@gmail.com<br />
              UPI: paytm.s36d65m@pty
            </p>
          </div>
          <div>
            <div className="text-[11px] tracking-widest2 uppercase text-ink/40 mb-3">Explore</div>
            <ul className="space-y-1.5 text-ink/60">
              <li><a className="hover:text-ink" href="#collection">Collection</a></li>
              <li><a className="hover:text-ink" href="#gallery">Gallery</a></li>
              <li><a className="hover:text-ink" href="#visit">Showroom</a></li>
              <li><a className="hover:text-ink" href={wa("Hello")} target="_blank">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t hairline flex flex-col sm:flex-row justify-between gap-3 text-[11px] tracking-[0.15em] uppercase text-ink/35">
          <span>© 2026 Maruthi Furnitures &amp; Mattresses</span>
          <span>Siddipet · Est. 2010</span>
        </div>
      </div>
    </footer>
  )
}

/* ---------- page ---------- */

export default function MarketingHome() {
  return (
    <div className="bg-cream text-ink min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Collection />
        <CategoryGrid />
        <Gallery />
        <Story />
        <Visit />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
