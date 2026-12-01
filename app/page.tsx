'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import ParticleCanvas from '@/components/ParticleCanvas'
import TiltCard from '@/components/TiltCard'

/* ============================================================
   MARUTHI FURNITURES — 3D Animated Landing Page
   Framer Motion + Canvas Particles + Glassmorphism + 3D Tilt
   ============================================================ */

const PHONE = '919908267125'
const WA = (msg: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'mattress', label: 'Mattresses' },
  { key: 'almirah', label: 'Almirahs' },
  { key: 'dressing', label: 'Dressing' },
  { key: 'cooling', label: 'Coolers' },
  { key: 'sofa', label: 'Sofa' },
]

const PRODUCTS = [
  { name: 'Rebonded Eurotop Mattress', cat: 'mattress', desc: 'Doctor-approved 7-zone spinal alignment', sizes: '72x36, 75x36, King', tag: 'Certified', icon: 'bed' },
  { name: '32D Foam Mattress', cat: 'mattress', desc: 'Premium 32-density jacquard fabric', sizes: '72x36, 75x36, 72x48', tag: 'Best Seller', icon: 'bed' },
  { name: '28D Comfort Mattress', cat: 'mattress', desc: 'Balanced comfort, satin or jacquard', sizes: '72x36, 75x36', tag: 'Value', icon: 'bed' },
  { name: 'P.C 48 Steel Almirah', cat: 'almirah', desc: '18-gauge steel, multi-point lock, mirror', sizes: '48 in Height', tag: 'Heavy Duty', icon: 'cabinet' },
  { name: 'P.C 46 Steel Almirah', cat: 'almirah', desc: 'Powder-coated, spacious shelves', sizes: '46 in Height', tag: 'Popular', icon: 'cabinet' },
  { name: 'Family Steel Almirah', cat: 'almirah', desc: 'Lightweight, elegant finish', sizes: '38 in Height', tag: 'Family', icon: 'cabinet' },
  { name: '2.5ft Double Door Vanity', cat: 'dressing', desc: 'Full mirror, concealed shelves, gloss finish', sizes: '2 & 2.5 Feet', tag: 'Premium', icon: 'mirror' },
  { name: '2ft Dressing Table', cat: 'dressing', desc: 'Compact vanity, crystal mirror, storage', sizes: '2 Feet', tag: 'Compact', icon: 'mirror' },
  { name: 'Cool Xpert Tower Cooler', cat: 'cooling', desc: 'Copper motor, honeycomb pads, powerful airflow', sizes: 'Tower & Top', tag: 'Summer', icon: 'snowflake' },
  { name: 'Everest Air Cooler', cat: 'cooling', desc: 'Efficient cooling, large capacity', sizes: 'Standard', tag: 'Economy', icon: 'snowflake' },
  { name: 'Sofa Cushion Set (3+1+1)', cat: 'sofa', desc: '40-density foam, imported fabric covers', sizes: '75x36, 75x48', tag: 'Custom', icon: 'sofa' },
  { name: 'E/P Foam Mattress 4in', cat: 'mattress', desc: 'Economical, guest room use', sizes: '75x36', tag: 'Budget', icon: 'bed' },
]

const FEATURE_ICONS: Record<string, string> = {
  bed: 'M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 18h18M3 18v2M21 18v2M7 9V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3',
  cabinet: 'M4 4h16v16H4zM4 12h16M8 4v16M8 8h.01M8 16h.01',
  mirror: 'M12 3a7 7 0 0 0-7 7c0 3.5 2 6.5 5 8v3h4v-3c3-1.5 5-4.5 5-8a7 7 0 0 0-7-7z',
  snowflake: 'M12 2v20M2 12h20M5 5l14 14M19 5L5 19M9 7l3-2 3 2M9 17l3 2 3-2M7 9l-2 3 2 3M17 9l2 3-2 3',
  sofa: 'M3 12V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4M3 12a2 2 0 0 0-2 2v4a1 1 0 0 0 1 1h1v-3h18v3h1a1 1 0 0 0 1-1v-4a2 2 0 0 0-2-2M5 18v2M19 18v2M7 8h10v4H7z',
}

function ProductIcon({ name, className }: { name: string; className?: string }) {
  const path = FEATURE_ICONS[name] || FEATURE_ICONS.bed
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  )
}

const FEATURES = [
  { icon: 'shield', title: '10-Year Warranty', desc: 'Anti-termite guarantee on teak & steel products' },
  { icon: 'truck', title: 'Free Delivery', desc: 'White-glove setup across Siddipet mandals' },
  { icon: 'card', title: 'UPI & Card', desc: 'PhonePe, GPay, Paytm, card, cash, EMI options' },
  { icon: 'tool', title: 'Custom Sizing', desc: 'Bespoke dimensions for mattresses & sofas' },
  { icon: 'doc', title: 'GST Invoice', desc: 'Proper billing with GST, credit available' },
  { icon: 'shop', title: '15+ Years', desc: 'Trusted since 2010, 5000+ customers' },
]

const FEATURE_SVG: Record<string, string> = {
  shield: 'M12 3l8 3v6c0 4.5-3 7.5-8 9-5-1.5-8-4.5-8-9V6l8-3z',
  truck: 'M3 7h11v8H3zM14 10h4l3 3v2h-7zM7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  tool: 'M14 7a3 3 0 1 0-4 4l-7 7 2 2 7-7a3 3 0 0 0 4-4l-2-2z',
  doc: 'M6 2h8l4 4v16H6zM14 2v4h4M8 12h8M8 16h6M8 8h4',
  shop: 'M4 9h16v11H4zM4 9l1-5h14l1 5M9 14h6v6H9z',
}

function FeatureIcon({ name, className }: { name: string; className?: string }) {
  const path = FEATURE_SVG[name] || FEATURE_SVG.shield
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={path} />
    </svg>
  )
}

const FLOATING_CARDS = [
  { icon: 'bed', label: 'Mattresses', sub: 'Orthopedic', depth: 60, top: '15%', left: '8%', delay: 0 },
  { icon: 'cabinet', label: 'Almirahs', sub: '18-Gauge Steel', depth: 40, top: '60%', left: '5%', delay: 0.5 },
  { icon: 'mirror', label: 'Dressing', sub: 'Premium Finish', depth: 80, top: '20%', left: '82%', delay: 1 },
  { icon: 'snowflake', label: 'Coolers', sub: 'Copper Motor', depth: 50, top: '65%', left: '85%', delay: 1.5 },
]

/* === ANIMATION VARIANTS === */
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}
const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'backOut' } },
}

/* === ANIMATED COUNTER === */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const duration = 1500
        const startTime = performance.now()
        const step = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1)
          setCount(Math.floor(progress * value))
          if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-4xl sm:text-5xl font-bold gradient-text-gold">
      {count}{suffix}
    </div>
  )
}

/* === MAIN PAGE === */
export default function MarketingHome() {
  const [activeCat, setActiveCat] = useState('all')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -200])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.92])

  const smoothMouseX = useSpring(mousePos.x, { stiffness: 50, damping: 20 })
  const smoothMouseY = useSpring(mousePos.y, { stiffness: 50, damping: 20 })

  const heroRotateX = useTransform(smoothMouseY, [-1, 1], [5, -5])
  const heroRotateY = useTransform(smoothMouseX, [-1, 1], [-5, 5])
  const heroTranslateX = useTransform(smoothMouseX, [-1, 1], [-30, 30])
  const heroTranslateY = useTransform(smoothMouseY, [-1, 1], [-20, 20])

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      setMousePos({ x, y })
    }
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('mousemove', handleMouse)
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const filteredProducts = activeCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat)

  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* BACKGROUND LAYERS */}
      <ParticleCanvas className="fixed inset-0 z-0 pointer-events-none" />
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[15%] w-[500px] h-[500px] bg-gold-600/15 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-gold-800/15 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[50%] left-[50%] w-[600px] h-[600px] bg-amber-500/8 rounded-full blur-[140px]" />
      </div>

      {/* NAVBAR */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-dark shadow-lg' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3 cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center text-white font-bold text-lg shadow-glow-gold">M</div>
              <div className="hidden sm:block">
                <div className="font-bold text-sm tracking-wide">MARUTHI FURNITURES</div>
                <div className="text-[9px] text-gold-400 tracking-widest">MATTRESSES | SIDDIPET</div>
              </div>
            </motion.div>

            <div className="hidden lg:flex items-center gap-7">
              {[
                { label: 'Products', href: '#products' },
                { label: 'Why Us', href: '#features' },
                { label: 'Showroom', href: '#visit' },
                { label: 'Contact', href: '#contact' },
              ].map(item => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ y: -2 }}
                  className="text-sm font-medium text-white/70 hover:text-gold-400 transition-colors"
                >{item.label}</motion.a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <motion.a
                href={WA('Hello Maruthi Furnitures, I have an inquiry.')}
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-green-500/20 transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.4c1.4.8 3 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm5.3 14.1c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.3.4-.3.3c-.1.1-.2.3-.1.4.2.4.7 1.2 1.4 1.8 1 .9 1.8 1.1 2 1.2.2.1.3.1.4-.1l.5-.6c.2-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.3.1.1.1.6-.1 1.1z"/></svg>
                WhatsApp
              </motion.a>
              <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-lg hover:bg-white/10">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden glass-dark border-t border-white/10 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-3">
                {[{ label: 'Products', href: '#products' }, { label: 'Why Us', href: '#features' }, { label: 'Showroom', href: '#visit' }, { label: 'Contact', href: '#contact' }].map(item => (
                  <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block text-sm font-medium text-white/70 py-2">{item.label}</a>
                ))}
                <a href={WA('Hello Maruthi Furnitures, I have an inquiry.')} target="_blank" className="block bg-green-600 text-white text-sm font-semibold px-4 py-3 rounded-xl text-center">WhatsApp</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* HERO 3D */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center z-10">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full"
        >
          <div style={{ perspective: '1200px' }}>
            <motion.div
              style={{ rotateX: heroRotateX, rotateY: heroRotateY, x: heroTranslateX, y: heroTranslateY, transformStyle: 'preserve-3d' }}
              className="relative"
            >
              {FLOATING_CARDS.map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + card.delay, duration: 0.8, ease: 'backOut' }}
                  className="absolute hidden lg:block glass-card p-4 shadow-2xl"
                  style={{ top: card.top, left: card.left, transform: `translateZ(${card.depth}px)`, transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: card.delay }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/30 to-gold-700/20 flex items-center justify-center">
                      <ProductIcon name={card.icon} className="w-6 h-6 text-gold-300" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{card.label}</div>
                      <div className="text-[10px] text-gold-400">{card.sub}</div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}

              <div className="text-center py-20" style={{ transform: 'translateZ(80px)', transformStyle: 'preserve-3d' }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full mb-6"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs font-semibold tracking-wide text-white/80">SERVING SIDDIPET SINCE 2010</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight"
                  style={{ fontFamily: 'var(--font-display, Syne, system-ui, sans-serif)' }}
                >
                  <span className="text-white">Furniture</span>
                  <br />
                  <span className="gradient-text-shimmer">& Mattresses</span>
                  <br />
                  <span className="text-white/80 text-3xl sm:text-5xl lg:text-6xl">Built to Last</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-base sm:text-lg text-white/60 max-w-xl mx-auto mt-6"
                >
                  Steel almirahs, orthopedic mattresses, dressing tables, air coolers & sofas.
                  Wholesale & retail. Custom sizing available.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex flex-wrap items-center justify-center gap-4 mt-8"
                >
                  <motion.a
                    href="#products"
                    whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(217,119,6,0.5)' }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-700 text-white font-semibold px-8 py-4 rounded-2xl shadow-glow-gold-lg transition-all"
                  >
                    Browse Products
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                  </motion.a>
                  <motion.a
                    href={WA('Hello, please share your product catalog and prices.')}
                    target="_blank"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 glass border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl hover:border-green-400/50 transition-all"
                  >
                    Get Catalog
                  </motion.a>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-[10px] text-white/40 tracking-widest uppercase">Scroll</span>
              <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="relative z-10 py-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto px-4 grid grid-cols-3 gap-4 sm:gap-8"
        >
          {[
            { value: 15, suffix: '+', label: 'Years Experience' },
            { value: 5000, suffix: '+', label: 'Happy Customers' },
            { value: 30, suffix: '+', label: 'Product Models' },
          ].map((stat, i) => (
            <motion.div key={i} variants={scaleIn} className="text-center glass-card p-6">
              <Counter value={stat.value} suffix={stat.suffix} />
              <div className="text-xs text-white/50 mt-2 tracking-wide">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="text-sm font-bold text-gold-400 tracking-widest uppercase mb-2">Collection</motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl font-bold" style={{ fontFamily: 'var(--font-display, Syne, sans-serif)' }}>Products We Offer</motion.h2>
            <motion.p variants={fadeUp} className="text-white/50 mt-3 max-w-xl mx-auto">Premium furniture & mattresses. Wholesale & retail with custom sizing.</motion.p>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {CATEGORIES.map(cat => (
              <motion.button
                key={cat.key}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCat(cat.key)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${activeCat === cat.key ? 'bg-gradient-to-r from-gold-500 to-gold-700 text-white shadow-glow-gold' : 'glass text-white/60 hover:text-white border border-white/10'}`}
              >{cat.label}</motion.button>
            ))}
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product, i) => (
              <motion.div key={product.name + i} variants={fadeUp}>
                <TiltCard className="glass-card p-6 h-full hover:border-gold-500/30 transition-colors">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-800/10 flex items-center justify-center mb-4">
                    <ProductIcon name={product.icon} className="w-8 h-8 text-gold-300" />
                  </div>
                  <span className="inline-block bg-gold-500/20 text-gold-300 text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full mb-3">{product.tag}</span>
                  <h3 className="font-bold text-base text-white leading-snug">{product.name}</h3>
                  <p className="text-sm text-white/50 mt-2">{product.desc}</p>
                  <div className="text-xs text-white/40 mt-2">Sizes: {product.sizes}</div>
                  <a
                    href={WA(`Hello, I am interested in: ${product.name}. Please share details.`)}
                    target="_blank"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green-400 hover:text-green-300 transition-colors"
                  >
                    Inquire
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </a>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 glass-card p-8 sm:p-10 text-center"
          >
            <h3 className="text-xl sm:text-2xl font-bold">Dealer or Interior Contractor?</h3>
            <p className="text-white/50 mt-2 max-w-xl mx-auto">Special wholesale pricing on bulk orders. Contact us for dealer rates and credit facilities.</p>
            <motion.a
              href={WA('I am a dealer/contractor. Please share wholesale pricing.')}
              target="_blank"
              whileHover={{ scale: 1.05 }}
              className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-700 text-white font-semibold px-6 py-3 rounded-xl shadow-glow-gold"
            >Get Wholesale Pricing</motion.a>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <div className="text-sm font-bold text-gold-400 tracking-widest uppercase mb-2">Why Choose Us</div>
              <h2 className="text-4xl sm:text-5xl font-bold" style={{ fontFamily: 'var(--font-display, Syne, sans-serif)' }}>The Maruthi Advantage</h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  className="glass-card p-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-500/20 to-gold-800/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <FeatureIcon name={f.icon} className="w-7 h-7 text-gold-300" />
                  </div>
                  <h3 className="font-bold text-base text-white">{f.title}</h3>
                  <p className="text-sm text-white/50 mt-2">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SHOWROOM */}
      <section id="visit" className="relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="text-sm font-bold text-gold-400 tracking-widest uppercase">Visit Showroom</div>
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-display, Syne, sans-serif)' }}>Experience Quality Firsthand</h2>
              <p className="text-white/50">Walk into our flagship showroom. Test mattress firmness, examine steel build quality, explore 100+ pieces on display.</p>

              <div className="space-y-3">
                {[
                  { label: 'Address', value: 'Bypass Road, Mytri Vanam, Beside RS Metro Garden, Siddipet - 502103' },
                  { label: 'Hours', value: 'Mon-Sun: 9:30 AM to 9:30 PM' },
                  { label: 'Phone', value: '+91 9908267125', link: 'tel:+919908267125' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={i === 0 ? 'M12 21s-6-5.5-6-11a6 6 0 1 1 12 0c0 5.5-6 11-6 11z M12 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2z' : i === 1 ? 'M12 8v4l2 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z' : 'M3 5a2 2 0 0 1 2-2h2l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v2a2 2 0 0 1-2 2A16 16 0 0 1 3 5z'} /></svg>
                    </div>
                    <div>
                      <div className="text-[10px] text-white/40 uppercase tracking-wide font-bold">{item.label}</div>
                      {item.link ? (
                        <a href={item.link} className="text-sm text-gold-400 font-semibold hover:text-gold-300">{item.value}</a>
                      ) : (
                        <div className="text-sm text-white/80 font-medium">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <motion.a
                  href="https://maps.app.goo.gl/HXXPsA8vDLrzfBRb6?g_st=iw"
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500 to-gold-700 text-white font-semibold px-6 py-3 rounded-xl shadow-glow-gold"
                >Directions</motion.a>
                <motion.a
                  href={WA('I am planning a visit to your showroom.')}
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 glass border border-white/20 text-white font-semibold px-6 py-3 rounded-xl"
                >Schedule Visit</motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card overflow-hidden h-96 lg:min-h-[500px]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.2!2d78.8!3d17.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDA2JzAwLjAiTiA3OMKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative z-10 py-24">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative glass-card p-10 sm:p-14 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold-600/20 via-transparent to-gold-800/20 animate-gradient-shift" style={{ backgroundSize: '200% 200%' }} />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-display, Syne, sans-serif)' }}>Ready to Find Your Perfect Furniture?</h2>
              <p className="text-white/60 mt-3 text-lg">Get in touch today. Quick responses on WhatsApp.</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <motion.a
                  href={WA('Hello, I have an inquiry about your products.')}
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-green-500/30"
                >WhatsApp</motion.a>
                <motion.a
                  href="tel:+919908267125"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold px-8 py-4 rounded-2xl"
                >Call Now</motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 glass-dark border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/5">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center text-white font-bold text-lg">M</div>
                <div>
                  <div className="font-bold text-white text-sm">MARUTHI FURNITURES</div>
                  <div className="text-[9px] text-gold-400">MATTRESSES | SIDDIPET</div>
                </div>
              </div>
              <p className="text-sm text-white/40 max-w-md leading-relaxed">Siddipet premier furniture showroom. Steel almirahs, orthopedic mattresses, dressing tables, air coolers, sofa cushions. Wholesale & retail since 2010.</p>
            </div>
            <div>
              <div className="text-xs font-bold text-white/60 uppercase tracking-wider mb-4">Links</div>
              <ul className="space-y-2 text-sm">
                <li><a href="#products" className="text-white/40 hover:text-gold-400 transition-colors">Products</a></li>
                <li><a href="#features" className="text-white/40 hover:text-gold-400 transition-colors">Why Us</a></li>
                <li><a href="#visit" className="text-white/40 hover:text-gold-400 transition-colors">Showroom</a></li>
                <li><a href="#contact" className="text-white/40 hover:text-gold-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-bold text-white/60 uppercase tracking-wider mb-4">Contact</div>
              <div className="space-y-2 text-sm text-white/40">
                <div><a href="tel:+919908267125" className="hover:text-gold-400">+91 9908267125</a></div>
                <div>maruthifurnitures001@gmail.com</div>
                <div>UPI: paytm.s36d65m@pty</div>
                <div className="pt-2"><a href={WA('Hello')} target="_blank" className="text-green-400 font-semibold hover:text-green-300">WhatsApp</a></div>
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
            <div>(c) 2026 Maruthi Furnitures & Mattresses. All Rights Reserved.</div>
            <a href="#" className="hover:text-gold-400">Back to Top</a>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <motion.a
        href={WA('Hello, I have an inquiry.')}
        target="_blank"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        className="fixed bottom-6 right-6 z-50"
      >
        <motion.div
          animate={{ boxShadow: ['0 0 0 0 rgba(34,197,94,0.5)', '0 0 0 15px rgba(34,197,94,0)', '0 0 0 0 rgba(34,197,94,0)'] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="bg-green-600 hover:bg-green-500 text-white rounded-full p-4 shadow-2xl flex items-center gap-2"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.4c1.4.8 3 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm5.3 14.1c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.6c.1.1.1.3 0 .4l-.3.4-.3.3c-.1.1-.2.3-.1.4.2.4.7 1.2 1.4 1.8 1 .9 1.8 1.1 2 1.2.2.1.3.1.4-.1l.5-.6c.2-.2.3-.2.5-.1l1.5.7c.2.1.4.2.4.3.1.1.1.6-.1 1.1z"/></svg>
          <span className="hidden sm:inline font-semibold text-sm pr-2">WhatsApp Us</span>
        </motion.div>
      </motion.a>
    </div>
  )
}
