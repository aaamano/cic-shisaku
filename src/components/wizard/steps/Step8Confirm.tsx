import { useState } from 'react'
import { FileDown, Loader2, CheckCircle2, AlertTriangle } from 'lucide-react'
import { useResume } from '../../../state'
import { todayISO } from '../../../lib/date'
import { splitHistoryRows, buildLicenseRows } from '../../../lib/rows'
import { downloadResumePdf, pdfFileName } from '../../../lib/pdf'
import { ScaledPage } from '../../pdf/ScaledPage'
import { ResumePage1 } from '../../pdf/ResumePage1'
import { ResumePage2 } from '../../pdf/ResumePage2'
import { Chip, PrimaryButton, StepTitle } from '../../ui'
import { MockJobs } from '../MockJobs'

export function Step8Confirm({ onRequestPdf }: { onRequestPdf?: () => void }) {
  const { data, update } = useResume()
  const [tab, setTab] = useState<1 | 2>(1)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { overflow } = splitHistoryRows(data)
  const lic = buildLicenseRows(data)

  async function create() {
    if (onRequestPdf) { onRequestPdf(); return }
    setBusy(true); setError(null)
    try {
      await downloadResumePdf(pdfFileName(data.lastName, data.firstName))
      setDone(true)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'PDFの作成に失敗しました')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-5">
      <StepTitle title="確認・PDF作成" lead="1枚目・2枚目を確認して、PDFを作りましょう。" />
      <div>
        <p className="mb-2 text-sm font-bold text-navy">作成日</p>
        <div className="flex gap-2">
          <Chip active={data.createdDate === todayISO()} onClick={() => update({ createdDate: todayISO() })}>今日</Chip>
          <Chip active={data.createdDate === todayISO(1)} onClick={() => update({ createdDate: todayISO(1) })}>明日</Chip>
          <input type="date" value={data.createdDate} onChange={(e) => update({ createdDate: e.target.value })} className="h-11 rounded-full border border-gray-300 px-3 text-sm" />
        </div>
      </div>

      {(overflow > 0 || lic.overflow > 0) && (
        <p className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
          <AlertTriangle className="size-4 shrink-0" />
          {overflow > 0 && `学歴・職歴が${overflow}行あふれています（最大22行）。`}
          {lic.overflow > 0 && `資格が${lic.overflow}行あふれています（最大6行）。`}
          あふれた分はPDFに入りません。
        </p>
      )}

      <div className="flex rounded-xl bg-gray-100 p-1">
        {[1, 2].map((n) => (
          <button key={n} type="button" onClick={() => setTab(n as 1 | 2)} className={`min-h-10 flex-1 rounded-lg text-sm font-bold ${tab === n ? 'bg-white text-navy shadow' : 'text-gray-500'}`}>{n}枚目</button>
        ))}
      </div>
      <ScaledPage>{tab === 1 ? <ResumePage1 data={data} /> : <ResumePage2 data={data} />}</ScaledPage>

      <PrimaryButton className="w-full text-[15px]" onClick={create} disabled={busy}>
        {busy ? <Loader2 className="size-5 animate-spin" /> : <FileDown className="size-5" />}
        {onRequestPdf ? '履歴書PDFを作成する' : busy ? 'PDFを作成中…' : '履歴書PDF（A4・2枚）を作成・ダウンロード'}
      </PrimaryButton>
      {error && <p className="text-sm text-red-600">{error}</p>}

      {done && (
        <div className="anim-fade-in space-y-4 rounded-2xl bg-green-50 p-4">
          <p className="flex items-center gap-2 font-bold text-green-800"><CheckCircle2 className="size-5" /> 履歴書PDF（A4・2枚）をダウンロードしました</p>
          <MockJobs jobTypes={data.jobTypes} />
        </div>
      )}
    </div>
  )
}
