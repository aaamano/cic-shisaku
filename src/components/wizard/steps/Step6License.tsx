import { useState } from 'react'
import { Plus, Trash2, Check } from 'lucide-react'
import { useResume } from '../../../state'
import { LICENSE_CHIPS } from '../../../data/masters'
import { uid, thisYear } from '../../../lib/date'
import { licenseSuffix } from '../../../lib/rows'
import { MonthSelect, StepTitle, YearSelect, inputCls } from '../../ui'

export function Step6License() {
  const { data, update } = useResume()
  const [free, setFree] = useState('')
  const has = (n: string) => data.licenses.some((l) => l.name === n)

  function toggle(n: string) {
    if (has(n)) update({ licenses: data.licenses.filter((l) => l.name !== n) })
    else update({ licenses: [...data.licenses, { id: uid(), year: '', month: '', name: n }] })
  }
  const set = (id: string, patch: Partial<{ year: string; month: string; name: string }>) =>
    update({ licenses: data.licenses.map((l) => (l.id === id ? { ...l, ...patch } : l)) })

  return (
    <div className="space-y-5">
      <StepTitle title="免許・資格" lead="持っているものをタップ。取った年月がわかれば入れてください。" />
      <div className="flex flex-wrap gap-2">
        {LICENSE_CHIPS.map((n) => (
          <button
            key={n} type="button" onClick={() => toggle(n)}
            className={`flex min-h-11 items-center gap-1 rounded-full border px-3.5 py-2 text-left text-sm font-medium transition active:scale-95 ${has(n) ? 'border-navy bg-navy text-white' : 'border-gray-300 bg-white text-gray-700'}`}
          >
            {has(n) ? <Check className="size-4 shrink-0" /> : <Plus className="size-4 shrink-0" />}{n}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input className={inputCls} value={free} onChange={(e) => setFree(e.target.value)} placeholder="その他の資格を自由に入力" />
        <button
          type="button"
          onClick={() => { if (free.trim()) { update({ licenses: [...data.licenses, { id: uid(), year: '', month: '', name: free.trim() }] }); setFree('') } }}
          className="h-12 shrink-0 rounded-xl bg-navy px-4 text-sm font-bold text-white"
        >追加</button>
      </div>
      {data.licenses.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm font-bold text-navy">登録済み（{data.licenses.length}件）</p>
          {data.licenses.map((l) => (
            <div key={l.id} className="rounded-xl border border-gray-200 bg-white p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-sm font-bold">{l.name} <span className="font-normal text-gray-500">{licenseSuffix(l.name)}</span></span>
                <button type="button" onClick={() => update({ licenses: data.licenses.filter((x) => x.id !== l.id) })} className="grid size-10 place-items-center rounded-lg text-gray-400 hover:text-red-600" aria-label="削除"><Trash2 className="size-5" /></button>
              </div>
              <div className="grid grid-cols-[1.4fr_1fr] gap-2">
                <YearSelect value={l.year} onChange={(v) => set(l.id, { year: v })} from={1965} to={thisYear} placeholder="取得年" />
                <MonthSelect value={l.month} onChange={(v) => set(l.id, { month: v })} />
              </div>
            </div>
          ))}
          {data.licenses.length > 5 && <p className="text-xs text-amber-700">履歴書の資格欄は6行です（「以上」を含む）。6件目以降は入りきらないため、主な5件に絞ってください。</p>}
        </div>
      )}
    </div>
  )
}
