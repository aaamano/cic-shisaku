import type { ResumeData, TableRow } from '../types'

export const PAGE1_ROWS = 16
export const PAGE2_ROWS = 6
export const LICENSE_ROWS = 6

const blank = (): TableRow => ({ year: '', month: '', text: '', align: 'left' })

/** 学歴・職歴を履歴書の行に整形する（学歴→空行→職歴→現在に至る→以上） */
export function buildHistoryRows(d: ResumeData): TableRow[] {
  const rows: TableRow[] = []
  rows.push({ year: '', month: '', text: '学歴', align: 'center' })
  for (const e of d.education) rows.push({ year: e.year, month: e.month, text: e.text, align: 'left' })
  rows.push(blank())
  rows.push({ year: '', month: '', text: '職歴', align: 'center' })
  if (d.work.length === 0) rows.push({ year: '', month: '', text: 'なし', align: 'left' })
  for (const w of d.work) rows.push({ year: w.year, month: w.month, text: w.text, align: 'left' })
  if (d.currentlyEmployed) rows.push({ year: '', month: '', text: '現在に至る', align: 'left' })
  rows.push({ year: '', month: '', text: '以上', align: 'right' })
  return rows
}

export function splitHistoryRows(d: ResumeData) {
  const all = buildHistoryRows(d)
  const max = PAGE1_ROWS + PAGE2_ROWS
  return {
    page1: fill(all.slice(0, PAGE1_ROWS), PAGE1_ROWS),
    page2: fill(all.slice(PAGE1_ROWS, max), PAGE2_ROWS),
    total: all.length,
    overflow: Math.max(0, all.length - max),
  }
}

/** 講習・教育は「修了」、それ以外は「取得」 */
export function licenseSuffix(name: string) {
  return /講習|教育/.test(name) ? '修了' : '取得'
}

export function buildLicenseRows(d: ResumeData) {
  const rows: TableRow[] = d.licenses.map((l) => ({
    year: l.year, month: l.month, text: `${l.name} ${licenseSuffix(l.name)}`, align: 'left',
  }))
  if (rows.length) rows.push({ year: '', month: '', text: '以上', align: 'right' })
  return { rows: fill(rows.slice(0, LICENSE_ROWS), LICENSE_ROWS), overflow: Math.max(0, rows.length - LICENSE_ROWS) }
}

function fill(rows: TableRow[], n: number) {
  const r = [...rows]
  while (r.length < n) r.push(blank())
  return r
}
