import type { ResumeData } from '../../types'
import { buildLicenseRows, splitHistoryRows } from '../../lib/rows'
import { HistoryTable } from './HistoryTable'
import { BOLD, bb, pageStyle } from './pdfStyles'

export function ResumePage2({ data, id }: { data: ResumeData; id?: string }) {
  const { page2 } = splitHistoryRows(data)
  const { rows: licenseRows } = buildLicenseRows(data)
  return (
    <div id={id} style={pageStyle}>
      <HistoryTable title="学歴・職歴" rows={page2} />
      <HistoryTable title="免許・資格" rows={licenseRows} style={{ marginTop: 10 }} />
      <TextBox label="志望動機・特技・アピールポイントなど" text={data.motivation} />
      <TextBox
        label="本人希望欄（特に給料・職種・勤務時間・勤務地・その他について希望があれば記入）"
        text={data.request}
      />
    </div>
  )
}

function TextBox({ label, text }: { label: string; text: string }) {
  return (
    <div style={{ ...bb, width: 658, height: 206, border: BOLD, marginTop: 10, padding: '6px 10px', overflow: 'hidden' }}>
      <div style={{ fontSize: 12 }}>{label}</div>
      <div style={{ fontSize: 14.5, lineHeight: 1.65, whiteSpace: 'pre-wrap', wordBreak: 'break-all', marginTop: 6 }}>{text}</div>
    </div>
  )
}
