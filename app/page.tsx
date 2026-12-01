'use client'

import { useState } from 'react'
import Link from 'next/link'

/* ============================================================
   MARUTHI FURNITURES — MARKETING LANDING PAGE
   Modern, responsive, Next.js integrated (no CDN)
   ============================================================ */

const PHONE = '919908267125'
const WA_BASE = `https://wa.me/${PHONE}?text=`

const PRODUCTS = [
  { name: 'Orthopedic Rebonded Eurotop Mattress', category: 'mattress', desc: 'Doctor-approved 7-zone spinal alignment with luxury Eurotop quilt.', sizes: '72×36, 75×36, 75×72 King', tag: 'Doctor Certified' },
  { name: '32D High-Density Foam Mattress', category: 'mattress', desc: 'Premium 32-density foam with jacquard fabric. Breathable & durable.', sizes: '72×36, 75×36, 72×48', tag: 'Best Seller' },
  { name: '28D Comfort Foam Mattress', category: 'mattress', desc: 'Balanced comfort and support. Satin or jacquard cover options.', sizes: '72×36, 75×36', tag: 'Value Pick' },
  { name: 'P.C 48 Steel Almirah (With Mirror)', category: 'almirah', desc: '18-gauge cold-rolled steel with multi-point lock and integrated mirror.', sizes: '48" Height', tag: 'Heavy Duty' },
  { name: 'P.C 46 Steel Almirah (Without Mirror)', category: 'almirah', desc: 'Robust powder-coated wardrobe with spacious shelves and locking.', sizes: '46" Height', tag: 'Popular' },
  { name: 'Family Steel Almirah (Light 38)', category: 'almirah', desc: 'Lightweight family wardrobe with elegant finish and smooth hinges.', sizes: '38" Height', tag: 'Family Choice' },
  { name: '2½ Feet Polish Double Door Dressing', category: 'dressing', desc: 'Full-length mirror, concealed shelves, and high-gloss wood finish.', sizes: '2 & 2½ Feet', tag: 'Premium' },
  { name: '2 Feet Self Polish Dressing Table', category: 'dressing', desc: 'Compact vanity with crystal mirror and storage compartments.', sizes: '2 Feet', tag: 'Compact' },
  { name: 'Cool Xpert Tower Air Cooler', category: 'cooling', desc: 'Heavy-duty copper motor, honeycomb pads, and aerodynamic airflow.', sizes: 'Tower & Top Models', tag: 'Summer Essential' },
  { name: 'Everest Air Cooler', category: 'cooling', desc: 'Efficient cooling with powerful fan and large water capacity.', sizes: 'Standard', tag: 'Economy' },
  { name: 'Sofa Cushion Set (3+1+1)', category: 'sofa', desc: 'High-resilience 40-density foam cushions with imported fabric covers.', sizes: '75×36, 75×48', tag: 'Custom Upholstery' },
  { name: 'E/P Foam Mattress (4 inch)', category: 'mattress', desc: 'Economical 4-inch foam mattress for guest rooms and temporary use.', sizes: '75×36', tag: 'Budget' },
]

const CATEGORIES = [
  { key: 'all', label: 'All Products' },
  { key: 'mattress', label: 'Mattresses' },
  { key: 'almirah', label: 'Steel Almirahs' },
  { key: 'dressing', label: 'Dressing Tables' },
  { key: 'cooling', label: 'Air Coolers' },
  { key: 'sofa', label: 'Sofa Cushions' },
]

const FEATURES = [
  { icon: '🛡️', title: '10-Year Warranty', desc: 'Anti-termite guarantee on all teak wood and structural steel products.' },
  { icon: '🚚', title: 'Free Local Delivery', desc: 'White-glove delivery and setup across Siddipet and nearby mandals.' },
  { icon: '💳', title: 'UPI & Card Accepted', desc: 'Pay via PhonePe, Google Pay, Paytm, card, or cash. Easy EMI available.' },
  { icon: '🔧', title: 'Custom Sizing', desc: 'Bespoke dimensions available for mattresses, cots, and sofas.' },
  { icon: '📋', title: 'GST Invoice', desc: 'Proper billing with GST invoice for all purchases. Credit available.' },
  { icon: '🏪', title: '15+ Years Trusted', desc: 'Serving Siddipet since 2010 with 5000+ satisfied customers.' },
]

export default function MarketingHome() {
  const [activeCat, setActiveCat] = useState('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const filteredProducts = activeCat === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCat)

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* ====== TOP BAR ====== */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-2 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-medium tracking-wide">📍 Bypass Road, Beside RS Metro Garden, Siddipet</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-slate-400">🕘 Mon–Sun: 9:30 AM – 9:30 PM</span>
            <a href={`tel:+${PHONE}`} className="text-white font-semibold hover:text-green-400 transition-colors">📞 +91 9908267125</a>
          </div>
        </div>
      </div>

      {/* ====== NAVBAR ====== */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center text-white font-bold text-lg shadow-md">
                M
              </div>
              <div>
                <div className="font-bold text-base text-slate-900 leading-none">MARUTHI FURNITURES</div>
                <div className="text-[10px] text-slate-500 mt-0.5 font-medium tracking-wide">& MATTRESSES • SIDDIPET</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-7">
              <a href="#products" className="text-sm font-medium text-slate-600 hover:text-amber-700 transition-colors">Products</a>
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-amber-700 transition-colors">Why Choose Us</a>
              <a href="#visit" className="text-sm font-medium text-slate-600 hover:text-amber-700 transition-colors">Visit Showroom</a>
              <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-amber-700 transition-colors">Contact</a>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <a
                href={`${WA_BASE}${encodeURIComponent('Hello Maruthi Furnitures, I would like to inquire about your products.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md"
              >
                <span>💬 WhatsApp Us</span>
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <a href="#products" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">Products</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">Why Choose Us</a>
            <a href="#visit" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">Visit Showroom</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 py-2">Contact</a>
            <a
              href={`${WA_BASE}${encodeURIComponent('Hello Maruthi Furnitures, I would like to inquire about your products.')}`}
              target="_blank"
              className="block bg-green-600 text-white text-sm font-semibold px-4 py-3 rounded-lg text-center"
            >💬 WhatsApp Us</a>
          </div>
        )}
      </nav>

      {/* ====== HERO ====== */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 text-white overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 0)', backgroundSize: '32px 32px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold tracking-wide">SERVING SIDDIPET SINCE 2010</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Quality Furniture &<br />
                <span className="text-amber-400">Orthopedic Mattresses</span><br />
                for Every Home
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-lg leading-relaxed">
                Siddipet's trusted destination for steel almirahs, dressing tables,
                premium mattresses, air coolers, and sofa cushions. Wholesale & retail.
                Custom sizing available.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl"
                >
                  Browse Products
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                </a>
                <a
                  href={`${WA_BASE}${encodeURIComponent('Hello Maruthi Furnitures, please share your product catalog and prices.')}`}
                  target="_blank"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl"
                >
                  💬 Get Catalog on WhatsApp
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-amber-400">15+</div>
                  <div className="text-xs text-slate-400 mt-1">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-amber-400">5000+</div>
                  <div className="text-xs text-slate-400 mt-1">Happy Customers</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-amber-400">30+</div>
                  <div className="text-xs text-slate-400 mt-1">Product Models</div>
                </div>
              </div>
            </div>

            {/* Right: Product Highlights Card */}
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="text-sm font-semibold text-amber-400 mb-4 tracking-wide">FEATURED CATEGORIES</div>
                <div className="space-y-3">
                  {[
                    { name: 'Steel Almirahs', desc: '18-gauge cold-rolled, multi-point lock', icon: '🗄️' },
                    { name: 'Orthopedic Mattresses', desc: 'Doctor-approved spinal alignment', icon: '🛏️' },
                    { name: 'Dressing Tables', desc: 'Mirror, shelves, premium polish', icon: '🪞' },
                    { name: 'Air Coolers', desc: 'Copper motor, honeycomb pads', icon: '❄️' },
                    { name: 'Sofa Cushions', desc: '40-density foam, custom fabric', icon: '🛋️' },
                  ].map(item => (
                    <div key={item.name} className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
                      <div className="w-12 h-12 rounded-xl bg-amber-600/30 flex items-center justify-center text-2xl shrink-0">{item.icon}</div>
                      <div>
                        <div className="font-semibold text-sm text-white">{item.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== PRODUCTS SECTION ====== */}
      <section id="products" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="text-sm font-bold text-amber-700 tracking-widest uppercase mb-2">Our Collection</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Products We Offer</h2>
            <p className="text-slate-500 mt-3 max-w-2xl mx-auto">
              From premium mattresses to heavy-duty steel wardrobes. All products available
              in wholesale and retail with custom sizing options.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
            {CATEGORIES.map(cat => (
              <button
                key={cat.key}
                onClick={() => setActiveCat(cat.key)}
                className={`px-4 sm:px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCat === cat.key
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div
                key={product.name}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-amber-300 group"
              >
                {/* Product Visual Placeholder */}
                <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative overflow-hidden">
                  <div className="text-6xl opacity-20 group-hover:scale-110 transition-transform duration-500">
                    {product.category === 'mattress' ? '🛏️' : product.category === 'almirah' ? '🗄️' : product.category === 'dressing' ? '🪞' : product.category === 'cooling' ? '❄️' : '🛋️'}
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="inline-block bg-amber-600 text-white text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full shadow-sm">
                      {product.tag}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <h3 className="font-bold text-base text-slate-900 leading-snug">{product.name}</h3>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">{product.desc}</p>
                  <div className="mt-3 text-xs text-slate-400 font-medium">
                    📐 Sizes: {product.sizes}
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">Wholesale & Retail</span>
                    <a
                      href={`${WA_BASE}${encodeURIComponent(`Hello Maruthi Furnitures, I'm interested in: ${product.name}. Please share pricing and details.`)}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-600 hover:text-green-700 transition-colors"
                    >
                      💬 Inquire
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Wholesale Banner */}
          <div className="mt-12 bg-slate-900 rounded-2xl p-8 sm:p-10 text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-white">Are You a Dealer or Interior Contractor?</h3>
            <p className="text-slate-400 mt-2 max-w-xl mx-auto">
              We offer special wholesale pricing on bulk orders. Contact us for dealer rates
              and credit facilities.
            </p>
            <a
              href={`${WA_BASE}${encodeURIComponent('Hello Maruthi Furnitures, I am a dealer/contractor. Please share wholesale pricing and credit terms.')}`}
              target="_blank"
              className="mt-5 inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg"
            >
              💬 Get Wholesale Pricing
            </a>
          </div>
        </div>
      </section>

      {/* ====== FEATURES / WHY CHOOSE US ====== */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <div className="text-sm font-bold text-amber-700 tracking-widest uppercase mb-2">Why Choose Us</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">The Maruthi Advantage</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-3xl shadow-sm mb-4">{f.icon}</div>
                <h3 className="font-bold text-base text-slate-900">{f.title}</h3>
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== VISIT SHOWROOM ====== */}
      <section id="visit" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="text-sm font-bold text-amber-400 tracking-widest uppercase">Visit Our Showroom</div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Experience the Quality<br />Firsthand
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Walk into our flagship showroom in Siddipet to test mattress firmness,
                examine steel almirah build quality, and explore 100+ furniture pieces on display.
                Our team is ready to help you find the perfect fit for your home.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl shrink-0">📍</div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Address</div>
                    <div className="text-sm text-white font-medium mt-0.5">Bypass Road, Mytri Vanam, Beside RS Metro Garden, Siddipet – 502103</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl shrink-0">🕘</div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Hours</div>
                    <div className="text-sm text-white font-medium mt-0.5">Monday – Sunday: 9:30 AM to 9:30 PM</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl shrink-0">📞</div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold uppercase tracking-wide">Phone</div>
                    <a href="tel:+919908267125" className="text-sm text-amber-400 font-semibold mt-0.5 hover:text-amber-300">+91 9908267125</a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <a
                  href="https://maps.app.goo.gl/HXXPsA8vDLrzfBRb6?g_st=iw"
                  target="_blank"
                  className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg"
                >
                  📍 Get Directions
                </a>
                <a
                  href={`${WA_BASE}${encodeURIComponent('Hello Maruthi Furnitures, I am planning a visit to your showroom.')}`}
                  target="_blank"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all"
                >
                  💬 Schedule Visit
                </a>
              </div>
            </div>

            {/* Map Embed */}
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 h-96 lg:h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.2!2d78.8!3d17.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDA2JzAwLjAiTiA3OMKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====== CONTACT CTA ====== */}
      <section id="contact" className="py-16 bg-gradient-to-r from-amber-600 to-amber-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Ready to Find Your Perfect Furniture?</h2>
          <p className="text-amber-100 mt-3 text-lg">
            Get in touch with us today. Quick responses on WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`${WA_BASE}${encodeURIComponent('Hello Maruthi Furnitures, I have an inquiry about your products.')}`}
              target="_blank"
              className="inline-flex items-center gap-2 bg-white text-amber-700 font-bold px-8 py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              💬 Chat on WhatsApp
            </a>
            <a
              href="tel:+919908267125"
              className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl hover:scale-105"
            >
              📞 Call Now
            </a>
          </div>
        </div>
      </section>

      {/* ====== FOOTER ====== */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center text-white font-bold text-lg">M</div>
                <div>
                  <div className="font-bold text-white text-base">MARUTHI FURNITURES</div>
                  <div className="text-[10px] text-slate-500">& MATTRESSES • SIDDIPET</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed max-w-md">
                Siddipet's premier furniture and mattress showroom. Quality steel almirahs,
                orthopedic mattresses, dressing tables, air coolers, and sofa cushions.
                Wholesale & retail since 2010.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider mb-4">Quick Links</div>
              <ul className="space-y-2 text-sm">
                <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Why Choose Us</a></li>
                <li><a href="#visit" className="hover:text-white transition-colors">Visit Showroom</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <div className="text-xs font-bold text-white uppercase tracking-wider mb-4">Contact</div>
              <div className="space-y-2 text-sm">
                <div>📞 <a href="tel:+919908267125" className="hover:text-white transition-colors">+91 9908267125</a></div>
                <div>✉️ maruthifurnitures001@gmail.com</div>
                <div>UPI: paytm.s36d65m@pty</div>
                <div className="pt-2">
                  <a href={`https://wa.me/${PHONE}`} target="_blank" className="inline-flex items-center gap-2 text-sm font-semibold text-green-400 hover:text-green-300">
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div>© 2026 Maruthi Furnitures & Mattresses. All Rights Reserved.</div>
            <div className="flex items-center gap-5">
              <a href={`https://wa.me/${PHONE}`} target="_blank" className="hover:text-white transition-colors">WhatsApp</a>
              <a href="tel:+919908267125" className="hover:text-white transition-colors">+91 9908267125</a>
              <a href="#" className="hover:text-white transition-colors">Back to Top ↑</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`${WA_BASE}${encodeURIComponent('Hello Maruthi Furnitures, I have an inquiry.')}`}
        target="_blank"
        className="fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-all flex items-center gap-2"
      >
        <span className="text-2xl">💬</span>
        <span className="hidden sm:inline font-semibold text-sm pr-2">WhatsApp Us</span>
      </a>
    </div>
  )
}