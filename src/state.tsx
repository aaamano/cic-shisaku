import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ResumeData } from './types'
import { clearResume, loadResume, saveResume } from './lib/storage'
import { EMPTY_RESUME, sampleResume } from './data/sample'
import { pad2, todayISO } from './lib/date'

interface Ctx {
  data: ResumeData
  update: (patch: Partial<ResumeData>) => void
  setData: React.Dispatch<React.SetStateAction<ResumeData>>
  savedAt: string | null
  fillSample: () => void
  reset: () => void
  /** サンプル入力・リセットのたびに増える（ウィザードを先頭に戻す合図） */
  version: number
}

const ResumeContext = createContext<Ctx | null>(null)

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ResumeData>(() => loadResume())
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [version, setVersion] = useState(0)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    const t = setTimeout(() => {
      if (saveResume(data)) {
        const d = new Date()
        setSavedAt(`${pad2(d.getHours())}:${pad2(d.getMinutes())}`)
      }
    }, 300)
    return () => clearTimeout(t)
  }, [data])

  const update = useCallback((patch: Partial<ResumeData>) => setData((d) => ({ ...d, ...patch })), [])
  const fillSample = useCallback(() => { setData(sampleResume()); setVersion((v) => v + 1) }, [])
  const reset = useCallback(() => {
    clearResume()
    setData({ ...EMPTY_RESUME, createdDate: todayISO() })
    setSavedAt(null)
    setVersion((v) => v + 1)
  }, [])

  return (
    <ResumeContext.Provider value={{ data, update, setData, savedAt, fillSample, reset, version }}>
      {children}
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const c = useContext(ResumeContext)
  if (!c) throw new Error('ResumeProvider の外で使われています')
  return c
}
