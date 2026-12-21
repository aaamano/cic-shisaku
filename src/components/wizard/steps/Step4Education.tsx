import { useState } from 'react'
import { Wand2 } from 'lucide-react'
import { useResume } from '../../../state'
import { EDUCATION_LEVELS, type EducationLevel } from '../../../data/masters'
import { elementaryEntryYear, uid } from '../../../lib/date'
import type { HistoryEntry } from '../../../types'
import { Chip, Field, Modal, PrimaryButton, SecondaryButton, StepTitle, inputCls } from '../../ui'
import { HistoryEditor } from '../HistoryEditor'

export function Step4Education() {
  const { data, update } = useResume()
  const [open, setOpen] = useState(false)
  const [level, setLevel] = useState<EducationLevel>('hs')
  const [jhs, setJhs] = useState('')
  const [hs, setHs] = useState('')
  const [last, setLast] = useState('')
  const hasBirth = !!(data.birthYear && data.birthMonth && data.birthDay)

  function generate() {
    const e0 = elementaryEntryYear(Number(data.birthYear), Number(data.birthMonth), Number(data.birthDay))
    const rows: HistoryEntry[] = []
    const add = (year: number, month: number, text: string) => rows.push({ id: uid(), year: String(year), month: String(month), text })
    const jhsName = jhs || '〇〇中学校'
    const hsName = hs || '〇〇高等学校'
    add(e0 + 9, 3, `${jhsName} 卒業`)
    if (level !== 'jhs') {
      add(e0 + 9, 4, `${hsName} 入学`)
      add(e0 + 12, 3, `${hsName} 卒業`)
    }
    const lastDefault = { vocational: '〇〇専門学校', junior: '〇〇短期大学', univ: '〇〇大学 〇〇学部' } as const
    if (level === 'vocational' || level === 'junior' || level === 'univ') {
      const name = last || lastDefault[level]
      const years = level === 'univ' ? 4 : 2
      add(e0 + 12, 4, `${name} 入学`)
      add(e0 + 12 + years, 3, `${name} 卒業`)
    }
    update({ education: rows })
    setOpen(false)
  }

  return (
    <div className="space-y-5">
      <StepTitle title="学歴" lead="生年月日から入学・卒業の年月を自動で計算できます。" />
      <PrimaryButton className="w-full" onClick={() => setOpen(true)}><Wand2 className="size-5" /> 学歴を自動入力する</PrimaryButton>
      <HistoryEditor items={data.education} onChange={(v) => update({ education: v })} placeholder="〇〇高等学校 卒業" />

      <Modal open={open} title="学歴を自動入力" onClose={() => setOpen(false)}>
        {!hasBirth ? (
          <p className="text-sm text-red-600">先にステップ1で生年月日を入れてください。</p>
        ) : (
          <div className="space-y-4">
            <Field label="最終学歴">
              <div className="flex flex-wrap gap-2">
                {EDUCATION_LEVELS.map((l) => <Chip key={l.key} active={level === l.key} onClick={() => setLevel(l.key)}>{l.label}</Chip>)}
              </div>
            </Field>
            <Field label="中学校名" optional hint="空欄なら「〇〇中学校」で仮入力します"><input className={inputCls} value={jhs} onChange={(e) => setJhs(e.target.value)} placeholder="江東区立〇〇中学校" /></Field>
            {level !== 'jhs' && (
              <Field label="高校名" optional><input className={inputCls} value={hs} onChange={(e) => setHs(e.target.value)} placeholder="東京都立〇〇高等学校" /></Field>
            )}
            {(level === 'vocational' || level === 'junior' || level === 'univ') && (
              <Field label="最終の学校名" optional><input className={inputCls} value={last} onChange={(e) => setLast(e.target.value)} placeholder="〇〇専門学校 建築科" /></Field>
            )}
            <p className="text-xs text-gray-500">今の学歴はすべて置き換わります。浪人・留年がある場合はあとで手直ししてください。</p>
            <div className="grid grid-cols-2 gap-2">
              <SecondaryButton onClick={() => setOpen(false)}>やめる</SecondaryButton>
              <PrimaryButton onClick={generate}>一括で入れる</PrimaryButton>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
