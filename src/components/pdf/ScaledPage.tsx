import { useEffect, useRef, useState } from 'react'

/** 794×1123 のページを親の幅に合わせて縮小表示する */
export function ScaledPage({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(360)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    setW(el.clientWidth)
    return () => ro.disconnect()
  }, [])
  const scale = w / 794
  return (
    <div ref={ref} className="w-full overflow-hidden rounded-sm bg-white shadow-md ring-1 ring-black/10" style={{ height: 1123 * scale }}>
      <div style={{ width: 794, height: 1123, transform: `scale(${scale})`, transformOrigin: 'top left' }}>{children}</div>
    </div>
  )
}
