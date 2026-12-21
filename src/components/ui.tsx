import { X } from 'lucide-react'
import { yearOptions, thisYear } from '../lib/date'

export function Field({ label, optional, children, hint }: { label: string; optional?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-2 text-sm font-bold text-navy">
        {label}
        {optional ? (
          <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] font-medium text-gray-500">任意</span>
        ) : (
          <span className="rounded bg-orange-50 px-1.5 py-0.5 text-[11px] font-medium text-brand">必須</span>
        )}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-gray-500">{hint}</span>}
    </label>
  )
}

export const inputCls =
  'h-12 w-full rounded-xl border border-gray-300 bg-white px-3.5 text-base outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15'

export const textareaCls =
  'w-full rounded-xl border border-gray-300 bg-white px-3.5 py-3 text-base leading-relaxed outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15'

export function Chip({ active, onClick, children }: { active?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-full border px-3.5 py-2 text-sm font-medium transition active:scale-95 ${
        active ? 'border-navy bg-navy text-white' : 'border-gray-300 bg-white text-gray-700 hover:border-navy/50'
      }`}
    >
      {children}
    </button>
  )
}

export function PrimaryButton({ children, className = '', ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...rest}
      className={`flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-4 text-base font-bold text-white shadow-sm transition active:scale-[.98] disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ children, className = '', ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...rest}
      className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border border-navy/30 bg-white px-4 text-base font-bold text-navy transition active:scale-[.98] disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  )
}

export function YearSelect({ value, onChange, from = 1950, to = thisYear + 1, placeholder = '年' }: { value: string; onChange: (v: string) => void; from?: number; to?: number; placeholder?: string }) {
  return (
    <select className={`${inputCls} pr-1`} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{placeholder}</option>
      {yearOptions(from, to).map((y) => (
        <option key={y} value={y}>{y}年</option>
      ))}
    </select>
  )
}

export function MonthSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select className={`${inputCls} pr-1`} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">月</option>
      {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
        <option key={m} value={m}>{m}月</option>
      ))}
    </select>
  )
}

export function Modal({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null
  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/45" onClick={onClose}>
      <div className="anim-sheet-up max-h-[88%] w-full overflow-y-auto rounded-t-2xl bg-white p-5 pb-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-navy">{title}</h3>
          <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="閉じる">
            <X className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function StepTitle({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-bold text-navy">{title}</h2>
      <p className="mt-1 text-sm text-gray-600">{lead}</p>
    </div>
  )
}
