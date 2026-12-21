export type Gender = 'male' | 'female' | 'none'

/** 学歴・職歴の1行（年・月・内容） */
export interface HistoryEntry {
  id: string
  year: string
  month: string
  text: string
}

/** 免許・資格の1件 */
export interface LicenseEntry {
  id: string
  year: string
  month: string
  name: string
}

export interface ResumeData {
  lastName: string
  firstName: string
  lastKana: string
  firstKana: string
  birthYear: string
  birthMonth: string
  birthDay: string
  gender: Gender

  zip: string
  address: string
  addressKana: string
  phone: string
  email: string

  hasContact: boolean
  cZip: string
  cAddress: string
  cAddressKana: string
  cPhone: string
  cEmail: string

  photo: string | null

  education: HistoryEntry[]
  work: HistoryEntry[]
  /** 職歴の最後に「現在に至る」を入れるか */
  currentlyEmployed: boolean

  licenses: LicenseEntry[]

  jobTypes: string[]
  area: string
  timing: string
  motivation: string
  request: string

  /** 作成日 YYYY-MM-DD */
  createdDate: string
}

/** PDFの学歴・職歴テーブル1行分 */
export interface TableRow {
  year: string
  month: string
  text: string
  align: 'left' | 'center' | 'right'
}
