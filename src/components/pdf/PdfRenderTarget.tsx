import type { ResumeData } from '../../types'
import { PDF_PAGE_IDS } from '../../lib/pdf'
import { ResumePage1 } from './ResumePage1'
import { ResumePage2 } from './ResumePage2'

/** PDFキャプチャ用：画面外に原寸（794×1123px）で常に描画しておく */
export function PdfRenderTarget({ data }: { data: ResumeData }) {
  return (
    <div aria-hidden style={{ position: 'fixed', left: -10000, top: 0, pointerEvents: 'none' }}>
      <ResumePage1 data={data} id={PDF_PAGE_IDS[0]} />
      <ResumePage2 data={data} id={PDF_PAGE_IDS[1]} />
    </div>
  )
}
