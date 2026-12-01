'use client'

import { useId } from 'react'

/* ============================================================
   Pure-SVG chart components — no external chart library needed
   ============================================================ */

export function Sparkline({
  data, color = '#10b981', width = 96, height = 34,
}: { data: number[]; color?: string; width?: number; height?: number }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const pts = data
    .map((v, i) => `${((i / (data.length - 1)) * width).toFixed(1)},${(height - 3 - ((v - min) / (max - min || 1)) * (height - 6)).toFixed(1)}`)
    .join(' ')
  return (
    <svg width={width} height={height} className="overflow-visible shrink-0">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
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

export function AreaChart({
  data, color = '#10b981', height = 230, labels,
}: { data: number[]; color?: string; height?: number; labels?: string[] }) {
  const raw = useId()
  const id = 'g' + raw.replace(/[^a-zA-Z0-9]/g, '')
  const w = 600
  const padY = 14
  const max = Math.max(...data)
  const min = Math.min(...data)
  const pts: [number, number][] = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    height - padY - ((v - min) / (max - min || 1)) * (height - padY * 2),
  ])
  const line = smoothPath(pts)
  const area = line + ` L ${w},${height} L 0,${height} Z`
  const last = pts[pts.length - 1]
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map(f => (
          <line key={f} x1="0" x2={w} y1={height * f} y2={height * f} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 5" />
        ))}
        <path d={area} fill={`url(#${id})`} />
        <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx={last[0]} cy={last[1]} r="5" fill={color} stroke="#fff" strokeWidth="2.5" />
      </svg>
      {labels && (
        <div className="flex justify-between mt-2 px-1">
          {labels.map(l => (
            <span key={l} className="text-[10px] uppercase tracking-wide text-slate-400">{l}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export function DonutChart({
  segments, size = 176, thickness = 20, centerLabel, centerValue,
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
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={thickness} />
          {segments.map(s => {
            const len = (s.value / 100) * c
            const el = (
              <circle
                key={s.label}
                cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color}
                strokeWidth={thickness} strokeLinecap="round"
                strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-acc}
              />
            )
            acc += len
            return el
          })}
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="text-xl font-bold text-slate-900">{centerValue}</div>
        <div className="text-[10px] uppercase tracking-widest text-slate-400 mt-0.5">{centerLabel}</div>
      </div>
    </div>
  )
}

export function BarChart({
  data, className = '', barClass = 'bg-emerald-500/80 hover:bg-emerald-500', maxPx = 130,
}: {
  data: { label: string; value: number }[]
  className?: string; barClass?: string; maxPx?: number
}) {
  const max = Math.max(...data.map(d => d.value))
  return (
    <div className={"flex items-end gap-2 sm:gap-3 " + className}>
      {data.map(d => (
        <div key={d.label} className="flex-1 flex flex-col items-center gap-2 min-w-0">
          <div className="text-[10px] font-semibold text-slate-500">{d.value}</div>
          <div className={"w-full max-w-[34px] rounded-t-lg transition-colors " + barClass} style={{ height: Math.max(6, (d.value / max) * maxPx) }} />
          <span className="text-[10px] uppercase tracking-wide text-slate-400">{d.label}</span>
        </div>
      ))}
    </div>
  )
}
