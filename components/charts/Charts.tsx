'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

/* ============================================================
   Pixel-perfect SVG charts — measured width, no stroke distortion
   ============================================================ */

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setW(el.clientWidth)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return { ref, w }
}

function fmt(v: number) {
  if (v >= 1000) {
    const k = v / 1000
    return (k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)) + 'k'
  }
  return String(Math.round(v))
}

function smoothPath(pts: [number, number][]) {
  if (pts.length < 2) return ''
  let d = `M ${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d
}

/* ---------- Sparkline ---------- */
export function Sparkline({
  data, color = '#10b981', width = 92, height = 32,
}: { data: number[]; color?: string; width?: number; height?: number }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * width,
    height - 3 - ((v - min) / (max - min || 1)) * (height - 6),
  ] as [number, number])
  const last = pts[pts.length - 1]
  return (
    <svg width={width} height={height} className="overflow-visible shrink-0">
      <polyline
        points={pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}
        fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx={last[0]} cy={last[1]} r="2.5" fill={color} stroke="#fff" strokeWidth="1.5" />
    </svg>
  )
}

/* ---------- Area chart ---------- */
export function AreaChart({
  data, color = '#10b981', height = 250, labels, valueSuffix = 'k',
}: { data: number[]; color?: string; height?: number; labels?: string[]; valueSuffix?: string }) {
  const { ref, w } = useWidth<HTMLDivElement>()
  const max = Math.max(...data)
  const min = Math.min(...data)
  const padL = 38
  const padR = 14
  const padT = 14
  const padB = 8
  const iw = Math.max(w - padL - padR, 20)
  const ih = height - padT - padB
  const pts: [number, number][] = data.map((v, i) => [
    padL + (i / (data.length - 1)) * iw,
    padT + ih - ((v - min) / (max - min || 1)) * ih,
  ])
  const line = smoothPath(pts)
  const area = `${line} L ${padL + iw},${height} L ${padL},${height} Z`
  const last = pts[pts.length - 1]

  return (
    <div ref={ref} style={{ height }} className="w-full min-w-0">
      {w > 0 && (
        <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`}>
          <defs>
            <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.22" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* grid + y labels */}
          {[0, 1, 2, 3].map(i => {
            const y = padT + (i / 3) * ih
            const val = max - (i / 3) * (max - min)
            return (
              <g key={i}>
                <line x1={padL} x2={padL + iw} y1={y} y2={y} stroke="#EEF2F6" strokeWidth="1" />
                <text x={padL - 8} y={y + 3} textAnchor="end" fontSize="10" fill="#94a3b8">{fmt(val)}{valueSuffix}</text>
              </g>
            )
          })}

          <motion.path
            d={area}
            fill="url(#areaFill)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
          <motion.path
            d={line}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />

          {/* live dot */}
          <motion.circle
            cx={last[0]} cy={last[1]} r="4.5" fill={color} stroke="#fff" strokeWidth="2.5"
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
            transition={{ delay: 1.4, type: 'spring' }}
            style={{ transformOrigin: `${last[0]}px ${last[1]}px` }}
          />
          <motion.circle
            cx={last[0]} cy={last[1]} r="5" fill={color} opacity="0.35"
            animate={{ r: [5, 13], opacity: [0.35, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: 1.6 }}
          />
        </svg>
      )}
      {labels && (
        <div className="flex justify-between mt-2 pr-1" style={{ paddingLeft: padL - 14 }}>
          {labels.map(l => (
            <span key={l} className="text-[10px] font-medium text-slate-400">{l}</span>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------- Donut ---------- */
export function DonutChart({
  segments, size = 180, thickness = 22, centerLabel, centerValue,
}: {
  segments: { label: string; value: number; color: string }[]
  size?: number; thickness?: number; centerLabel?: string; centerValue?: string
}) {
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  let acc = 0
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F1F5F9" strokeWidth={thickness} />
          {segments.map((s, i) => {
            const len = (s.value / 100) * c
            const offset = -acc
            acc += len
            return (
              <motion.circle
                key={s.label}
                cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color}
                strokeWidth={thickness} strokeLinecap="round"
                strokeDashoffset={offset}
                initial={{ strokeDasharray: `0 ${c}` }}
                whileInView={{ strokeDasharray: `${Math.max(len - 2, 0)} ${c}` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: 'easeOut' }}
              />
            )
          })}
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <div className="text-xl font-bold text-slate-900">{centerValue}</div>
        <div className="text-[10px] uppercase tracking-widest text-slate-400 mt-0.5">{centerLabel}</div>
      </div>
    </div>
  )
}

/* ---------- Bars ---------- */
export function BarChart({
  data, maxPx = 120, activeIndex,
}: { data: { label: string; value: number }[]; maxPx?: number; activeIndex?: number }) {
  const max = Math.max(...data.map(d => d.value))
  return (
    <div className="flex items-end gap-2 sm:gap-3 pt-2">
      {data.map((d, i) => {
        const h = Math.max(8, (d.value / max) * maxPx)
        const active = activeIndex === undefined ? i === data.length - 2 : i === activeIndex
        return (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-2 min-w-0">
            <div className="text-[10px] font-semibold text-slate-500">{d.value}</div>
            <motion.div
              className={`w-full max-w-[36px] rounded-t-lg rounded-b-sm ${active ? 'bg-emerald-500' : 'bg-emerald-200/70 hover:bg-emerald-300 transition-colors'}`}
              initial={{ height: 0 }}
              whileInView={{ height: h }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className={`text-[10px] font-medium ${active ? 'text-emerald-600' : 'text-slate-400'}`}>{d.label}</span>
          </div>
        )
      })}
    </div>
  )
}
