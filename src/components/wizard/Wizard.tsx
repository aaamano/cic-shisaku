import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Eye, CloudCheck, X } from 'lucide-react'
import { useResume } from '../../state'
import { Step1Profile } from './steps/Step1Profile'
import { Step2Address } from './steps/Step2Address'
import { Step3Photo } from './steps/Step3Photo'
import { Step4Education } from './steps/Step4Education'
import { Step5Work } from './steps/Step5Work'
import { Step6License } from './steps/Step6License'
import { Step7Motivation } from './steps/Step7Motivation'
import { Step8Confirm } from './steps/Step8Confirm'
import { ScaledPage } from '../pdf/ScaledPage'
import { ResumePage1 } from '../pdf/ResumePage1'
import { ResumePage2 } from '../pdf/ResumePage2'

const STEPS = ['プロフィール', '住所・連絡先', '証明写真', '学歴', '職歴', '免許・資格', '志望動機', '確認・PDF']

export function Wizard({ onRequestPdf }: { onRequestPdf?: () => void }) {
  const { data, savedAt, version } = useResume()
  const [step, setStep] = useState(0)
  const [preview, setPreview] = useState(false)
  const body = useRef<HTMLDivElement>(null)

  useEffect(() => { setStep(0) }, [version])
  useEffect(() => { body.current?.scrollTo({ top: 0 }) }, [step])

  const go = (n: number) => setStep(Math.max(0, Math.min(STEPS.length - 1, n)))
  const last = step === STEPS.length - 1

  return (
    <div className="relative flex h-full flex-col bg-[#f7f8fa]">
      {/* 上部：戻る＋プログレス */}
      <div className="shrink-0 border-b border-gray-200 bg-white px-3 pb-3 pt-2">
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="flex min-h-11 items-center pr-2 text-sm font-bold text-navy disabled:invisible">
            <ChevronLeft className="size-5" />戻る
          </button>
          <p className="flex-1 text-center text-sm font-bold text-navy">
            {STEPS[step]} <span className="font-normal text-gray-500">（{step + 1}/{STEPS.length}）</span>
          </p>
          <span className="w-16" />
        </div>
        <div className="mt-1 flex gap-1">
          {STEPS.map((s, i) => (
            <button key={s} type="button" onClick={() => go(i)} aria-label={s} className={`h-1.5 flex-1 rounded-full transition ${i <= step ? 'bg-brand' : 'bg-gray-200'}`} />
          ))}
        </div>
      </div>

      <div ref={body} className="flex-1 overflow-y-auto px-4 py-5">
        {step === 0 && <Step1Profile />}
        {step === 1 && <Step2Address />}
        {step === 2 && <Step3Photo onSkip={() => go(3)} />}
        {step === 3 && <Step4Education />}
        {step === 4 && <Step5Work />}
        {step === 5 && <Step6License />}
        {step === 6 && <Step7Motivation />}
        {step === 7 && <Step8Confirm onRequestPdf={onRequestPdf} />}
        <div className="h-4" />
      </div>

      {/* 下部固定フッター */}
      <div className="shrink-0 border-t border-gray-200 bg-white px-3 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-2">
        <p className="mb-1.5 flex items-center justify-center gap-1 text-[11px] text-gray-500">
          <CloudCheck className="size-3.5" />{savedAt ? `自動保存済み（${savedAt}）` : 'この端末に自動保存されます'}
        </p>
        <div className="grid grid-cols-[1.15fr_1fr] gap-2">
          <button type="button" onClick={() => setPreview(true)} className="flex min-h-12 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-navy/30 px-1 text-[12px] font-bold text-navy">
            <Eye className="size-4" />プレビュー（1・2枚目）
          </button>
          <button type="button" onClick={() => go(step + 1)} disabled={last} className="flex min-h-12 items-center justify-center gap-1 rounded-xl bg-navy text-base font-bold text-white disabled:bg-gray-300">
            {last ? '最後のステップです' : <>次へ<ChevronRight className="size-5" /></>}
          </button>
        </div>
      </div>

      {preview && (
        <div className="absolute inset-0 z-40 flex flex-col bg-gray-800/95">
          <div className="flex items-center justify-between px-4 py-3 text-white">
            <p className="font-bold">プレビュー（A4・2枚）</p>
            <button type="button" onClick={() => setPreview(false)} className="grid size-11 place-items-center rounded-full bg-white/10" aria-label="閉じる"><X className="size-5" /></button>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto px-4 pb-6">
            <p className="text-xs text-white/70">1枚目</p>
            <ScaledPage><ResumePage1 data={data} /></ScaledPage>
            <p className="text-xs text-white/70">2枚目</p>
            <ScaledPage><ResumePage2 data={data} /></ScaledPage>
          </div>
        </div>
      )}
    </div>
  )
}
