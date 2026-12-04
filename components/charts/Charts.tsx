'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

/* ============================================================
   Fintech-grade SVG charts — multi-series, measured width,
   animated draw-in, no stroke distortion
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
  data, color = '#4f46e5', width = 92, height = 32,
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

/* ---------- Multi-series Area Chart (Income vs Expenses) ---------- */
export function AreaChart({
  series, height = 280, labels,
}: {
  series: { data: number[]; color: string; label?: string }[]
  height?: number; labels?: string[]
}) {
  const { ref, w } = useWidth<HTMLDivElement>()
  const all = series.flatMap(s => s.data)
  const max = Math.max(...all)
  const min = Math.min(...all)
  const padL = 40
  const padR = 16
  const padT = 16
  const padB = 10
  const iw = Math.max(w - padL - padR, 20)
  const ih = height - padT - padB

  const gridY = [0, 1, 2, 3].map(i => ({
    y: padT + (i / 3) * ih,
    val: max - (i / 3) * (max - min),
  }))

  return (
    <div ref={ref} style={{ height }} className="w-full min-w-0">
      {w > 0 && (
        <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`}>
          <defs>
            {series.map((s, i) => (
              <linearGradient key={i} id={`ag${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={s.color} stopOpacity="0.20" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>

          {gridY.map((g, i) => (
            <g key={i}>
              <line x1={padL} x2={padL + iw} y1={g.y} y2={g.y} stroke="#EEF0F4" strokeWidth="1" />
              <text x={padL - 8} y={g.y + 3} textAnchor="end" fontSize="10" fill="#98A2B3">{fmt(g.val)}</text>
            </g>
          ))}

          {series.map((s, i) => {
            const pts: [number, number][] = s.data.map((v, j) => [
              padL + (j / (s.data.length - 1)) * iw,
              padT + ih - ((v - min) / (max - min || 1)) * ih,
            ])
            const line = smoothPath(pts)
            const area = `${line} L ${padL + iw},${height} L ${padL},${height} Z`
            const last = pts[pts.length - 1]
            return (
              <g key={i}>
                <motion.path
                  d={area}
                  fill={`url(#ag${i})`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.15 }}
                />
                <motion.path
                  d={line}
                  fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: 'easeInOut', delay: i * 0.15 }}
                />
                <motion.circle
                  cx={last[0]} cy={last[1]} r="4.5" fill={s.color} stroke="#fff" strokeWidth="2.5"
                  initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                  transition={{ delay: 1.4 + i * 0.15, type: 'spring' }}
                  style={{ transformOrigin: `${last[0]}px ${last[1]}px` }}
                />
              </g>
            )
          })}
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
  segments, size = 190, thickness = 24, centerLabel, centerValue,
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

/* ---------- Grouped bars (Money Flow: income vs expense) ---------- */
export function GroupedBarChart({
  labels, series, height = 130,
}: {
  labels: string[]
  series: { color: string; values: number[] }[]
  height?: number
}) {
  const all = series.flatMap(s => s.values)
  const max = Math.max(...all)
  return (
    <div className="flex items-end gap-2 sm:gap-4 pt-3">
      {labels.map((label, li) => (
        <div key={label} className="flex-1 flex flex-col items-center gap-2 min-w-0">
          <div className="flex items-end gap-[3px] w-full justify-center" style={{ height }}>
            {series.map((s, si) => {
              const h = Math.max(6, (s.values[li] / max) * height)
              return (
                <motion.div
                  key={si}
                  className="w-[10px] sm:w-[14px] rounded-md"
                  style={{ backgroundColor: s.color }}
                  initial={{ height: 0 }}
                  whileInView={{ height: h }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: li * 0.05 + si * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
              )
            })}
          </div>
          <span className="text-[10px] font-medium text-slate-400">{label}</span>
        </div>
      ))}
    </div>
  )
}
