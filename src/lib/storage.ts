import type { ResumeData } from '../types'
import { EMPTY_RESUME } from '../data/sample'

const KEY = 'cic-resume-proto-v1'

export function loadResume(): ResumeData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...EMPTY_RESUME }
    return { ...EMPTY_RESUME, ...JSON.parse(raw) }
  } catch {
    return { ...EMPTY_RESUME }
  }
}

/** 保存できたら true（写真が大きく容量超過したときは写真抜きで保存） */
export function saveResume(d: ResumeData): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(d))
    return true
  } catch {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...d, photo: null }))
      return true
    } catch {
      return false
    }
  }
}

export function clearResume() {
  localStorage.removeItem(KEY)
}
