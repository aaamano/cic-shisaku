import { useState } from 'react'
import { BookOpen, Sparkles, Loader2, ArrowDownToLine } from 'lucide-react'
import { useResume } from '../../../state'
import { AREA_CHIPS, JOB_CHIPS, MOTIVATION_EXAMPLES, TIMING_CHIPS } from '../../../data/masters'
import { buildRequestText, generateMotivation } from '../../../lib/generate'
import { Chip, Field, Modal, SecondaryButton, StepTitle, inputCls, textareaCls } from '../../ui'

export function Step7Motivation() {
  const { data, update } = useResume()
  const [examples, setExamples] = useState(false)
  const [thinking, setThinking] = useState(false)

  const toggleJob = (j: string) =>
    update({ jobTypes: data.jobTypes.includes(j) ? data.jobTypes.filter((x) => x !== j) : [...data.jobTypes, j] })

  function aiWrite() {
    setThinking(true)
    setTimeout(() => { update({ motivation: generateMotivation(data) }); setThinking(false) }, 1100)
  }

  return (
    <div className="space-y-6">
      <StepTitle title="志望動機・本人希望欄" lead="職種とエリアを選ぶだけで、文章を自動で作れます。" />
      <Field label="経験・希望の職種">
        <div className="flex flex-wrap gap-2">
          {JOB_CHIPS.map((j) => <Chip key={j} active={data.jobTypes.includes(j)} onClick={() => toggleJob(j)}>{j}</Chip>)}
        </div>
      </Field>
      <Field label="希望エリア" optional>
        <div className="mb-2 flex flex-wrap gap-2">
          {AREA_CHIPS.map((a) => <Chip key={a} active={data.area === a} onClick={() => update({ area: a })}>{a}</Chip>)}
        </div>
        <input className={inputCls} value={data.area} onChange={(e) => update({ area: e.target.value })} placeholder="例：東京都（江東区から1時間以内）" />
      </Field>
      <Field label="転職したい時期" optional>
        <div className="flex flex-wrap gap-2">
          {TIMING_CHIPS.map((t) => <Chip key={t} active={data.timing === t} onClick={() => update({ timing: t })}>{t}</Chip>)}
        </div>
      </Field>

      <div className="space-y-2">
        <p className="text-sm font-bold text-navy">志望動機・特技・アピールポイントなど</p>
        <div className="grid grid-cols-2 gap-2">
          <SecondaryButton onClick={() => setExamples(true)} className="text-sm"><BookOpen className="size-4" /> 例文から選ぶ</SecondaryButton>
          <button type="button" onClick={aiWrite} disabled={thinking} className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-navy to-[#2c5282] text-sm font-bold text-white disabled:opacity-70">
            {thinking ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
            {thinking ? '作成中…' : 'AIで自動作成する'}
          </button>
        </div>
        <textarea className={textareaCls} rows={7} value={data.motivation} onChange={(e) => update({ motivation: e.target.value })} placeholder="ボタンで作った文章をそのまま直せます" />
        <p className="text-right text-xs text-gray-500">{data.motivation.length}字（目安 150〜250字）</p>
        <p className="text-[11px] text-gray-400">※デモ版は選んだ職種・資格・職歴から文章を組み立てています（AIには接続していません）。</p>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-bold text-navy">本人希望欄</p>
        <button type="button" onClick={() => update({ request: buildRequestText(data) })} className="flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl border border-brand/40 bg-orange-50 text-sm font-bold text-brand">
          <ArrowDownToLine className="size-4" /> 選んだ職種・エリア・時期を反映する
        </button>
        <textarea className={textareaCls} rows={5} value={data.request} onChange={(e) => update({ request: e.target.value })} placeholder="特に希望がなければ「貴社の規定に従います。」" />
      </div>

      <Modal open={examples} title="例文から選ぶ" onClose={() => setExamples(false)}>
        <div className="space-y-3">
          {MOTIVATION_EXAMPLES.map((ex) => (
            <button key={ex.title} type="button" onClick={() => { update({ motivation: ex.text }); setExamples(false) }} className="block w-full rounded-xl border border-gray-200 p-4 text-left hover:border-navy">
              <p className="mb-1 text-sm font-bold text-navy">{ex.title}</p>
              <p className="text-xs leading-relaxed text-gray-600">{ex.text}</p>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  )
}
