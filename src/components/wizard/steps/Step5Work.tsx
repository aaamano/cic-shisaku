import { useState } from 'react'
import { Wand2 } from 'lucide-react'
import { useResume } from '../../../state'
import { uid, thisYear } from '../../../lib/date'
import type { HistoryEntry } from '../../../types'
import { Chip, Field, Modal, MonthSelect, PrimaryButton, SecondaryButton, StepTitle, YearSelect, inputCls } from '../../ui'
import { HistoryEditor, sortEntries } from '../HistoryEditor'

const PRESETS = ['一人親方', '複数現場の応援']

export function Step5Work() {
  const { data, update } = useResume()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [detail, setDetail] = useState('')
  const [sy, setSy] = useState('')
  const [sm, setSm] = useState('')
  const [ey, setEy] = useState('')
  const [em, setEm] = useState('')
  const [current, setCurrent] = useState(true)

  function add() {
    const n = name.trim() || '株式会社〇〇'
    const startText = n === '一人親方' ? '一人親方として独立' : n === '複数現場の応援' ? '複数現場の応援として従事' : `${n} 入社`
    const endText = n === '一人親方' ? '一人親方 廃業' : n === '複数現場の応援' ? '複数現場の応援 終了' : `${n} 一身上の都合により退社`
    const rows: HistoryEntry[] = [{ id: uid(), year: sy, month: sm, text: startText }]
    if (detail.trim()) rows.push({ id: uid(), year: '', month: '', text: `　${detail.trim()}` })
    if (!current) rows.push({ id: uid(), year: ey, month: em, text: endText })
    update({ work: sortEntries([...data.work, ...rows]), currentlyEmployed: current ? true : data.currentlyEmployed })
    setName(''); setDetail(''); setSy(''); setSm(''); setEy(''); setEm('')
    setOpen(false)
  }

  return (
    <div className="space-y-5">
      <StepTitle title="職歴" lead="会社名と期間を入れるだけで「入社」「退社」の行を自動で作ります。" />
      <PrimaryButton className="w-full" onClick={() => setOpen(true)}><Wand2 className="size-5" /> 職歴を自動入力する</PrimaryButton>
      <HistoryEditor items={data.work} onChange={(v) => update({ work: v })} placeholder="株式会社〇〇 入社" />
      <label className="flex min-h-12 items-center gap-3 rounded-xl bg-gray-50 px-4">
        <input type="checkbox" className="size-5 accent-navy" checked={data.currentlyEmployed} onChange={(e) => update({ currentlyEmployed: e.target.checked })} />
        <span className="text-sm font-bold text-navy">最後に「現在に至る」を入れる（在職中）</span>
      </label>

      <Modal open={open} title="職歴を自動入力" onClose={() => setOpen(false)}>
        <div className="space-y-4">
          <Field label="会社名・屋号">
            <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="株式会社〇〇建設" />
            <div className="mt-2 flex flex-wrap gap-2">
              {PRESETS.map((p) => <Chip key={p} active={name === p} onClick={() => setName(p)}>{p}</Chip>)}
            </div>
          </Field>
          <Field label="仕事の内容" optional hint="例：足場の組立・解体に従事">
            <input className={inputCls} value={detail} onChange={(e) => setDetail(e.target.value)} />
          </Field>
          <Field label="入社した年月">
            <div className="grid grid-cols-[1.4fr_1fr] gap-2">
              <YearSelect value={sy} onChange={setSy} from={1965} to={thisYear} />
              <MonthSelect value={sm} onChange={setSm} />
            </div>
          </Field>
          <div className="flex gap-2">
            <Chip active={current} onClick={() => setCurrent(true)}>現在に至る（在職中）</Chip>
            <Chip active={!current} onClick={() => setCurrent(false)}>退社した</Chip>
          </div>
          {!current && (
            <Field label="退社した年月">
              <div className="grid grid-cols-[1.4fr_1fr] gap-2">
                <YearSelect value={ey} onChange={setEy} from={1965} to={thisYear} />
                <MonthSelect value={em} onChange={setEm} />
              </div>
            </Field>
          )}
          <div className="grid grid-cols-2 gap-2">
            <SecondaryButton onClick={() => setOpen(false)}>やめる</SecondaryButton>
            <PrimaryButton onClick={add}>追加する</PrimaryButton>
          </div>
        </div>
      </Modal>
    </div>
  )
}
