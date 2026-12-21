export function pad2(n: number) {
  return String(n).padStart(2, '0')
}

export function todayISO(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

/** 満年齢（基準日時点） */
export function calcAge(y: string, m: string, d: string, base: Date = new Date()): number | null {
  const yy = Number(y), mm = Number(m), dd = Number(d)
  if (!yy || !mm || !dd) return null
  let age = base.getFullYear() - yy
  const before = base.getMonth() + 1 < mm || (base.getMonth() + 1 === mm && base.getDate() < dd)
  if (before) age -= 1
  return age >= 0 && age < 130 ? age : null
}

export function parseISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y) return new Date()
  return new Date(y, (m || 1) - 1, d || 1)
}

/** 小学校に入学する年（4/2〜翌4/1生まれが同学年） */
export function elementaryEntryYear(y: number, m: number, d: number) {
  const early = m < 4 || (m === 4 && d === 1)
  return early ? y + 6 : y + 7
}

export const thisYear = new Date().getFullYear()

export function yearOptions(from: number, to: number) {
  const arr: number[] = []
  for (let y = to; y >= from; y--) arr.push(y)
  return arr
}

export function uid() {
  return Math.random().toString(36).slice(2, 10)
}
