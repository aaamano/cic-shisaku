import { Trash2, Plus } from 'lucide-react'
import type { HistoryEntry } from '../../types'
import { uid } from '../../lib/date'
import { inputCls, YearSelect, MonthSelect } from '../ui'

/** 学歴・職歴の行を手で直す・消す・足す */
export function HistoryEditor({ items, onChange, placeholder }: { items: HistoryEntry[]; onChange: (v: HistoryEntry[]) => void; placeholder: string }) {
  const set = (id: string, patch: Partial<HistoryEntry>) => onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  return (
    <div className="space-y-3">
      {items.map((it) => (
        <div key={it.id} className="rounded-xl border border-gray-200 bg-white p-3">
          <div className="grid grid-cols-[1.3fr_1fr_auto] gap-2">
            <YearSelect value={it.year} onChange={(v) => set(it.id, { year: v })} placeholder="年（空欄可）" />
            <MonthSelect value={it.month} onChange={(v) => set(it.id, { month: v })} />
            <button type="button" onClick={() => onChange(items.filter((i) => i.id !== it.id))} className="grid size-12 place-items-center rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-600" aria-label="削除">
              <Trash2 className="size-5" />
            </button>
          </div>
          <input className={`${inputCls} mt-2`} value={it.text} onChange={(e) => set(it.id, { text: e.target.value })} placeholder={placeholder} />
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, { id: uid(), year: '', month: '', text: '' }])}
        className="flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-gray-300 text-sm font-bold text-gray-600"
      >
        <Plus className="size-4" /> 1行追加する
      </button>
    </div>
  )
}

export function sortEntries(items: HistoryEntry[]) {
  // 年月のない行（業務内容などの補足行）は直前の行にくっついたまま並べる
  const groups: HistoryEntry[][] = []
  for (const it of items) {
    if (!it.year && groups.length) groups[groups.length - 1].push(it)
    else groups.push([it])
  }
  const key = (e: HistoryEntry) => Number(e.year || 0) * 100 + Number(e.month || 0)
  return groups.sort((a, b) => key(a[0]) - key(b[0])).flat()
}
