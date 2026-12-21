
export const PDF_PAGE_IDS = ['resume-pdf-page-1', 'resume-pdf-page-2'] as const

/** 画面外に描画済みの1枚目・2枚目をキャプチャして A4 2ページのPDFを保存する */
export async function downloadResumePdf(fileName: string): Promise<void> {
  await document.fonts.ready
  // 画面外の要素に使われた文字のフォント（サブセット）読み込みを待つ
  await new Promise((r) => setTimeout(r, 50))
  await document.fonts.ready

  // 重いライブラリは押したときに読み込む
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import('html2canvas-pro'), import('jspdf')])
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true })
  for (let i = 0; i < PDF_PAGE_IDS.length; i++) {
    const el = document.getElementById(PDF_PAGE_IDS[i])
    if (!el) throw new Error('PDF用のページが見つかりません')
    const canvas = await html2canvas(el, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      logging: false,
      width: 794,
      height: 1123,
      windowWidth: 794,
    })
    const img = canvas.toDataURL('image/jpeg', 0.95)
    if (i > 0) pdf.addPage('a4', 'portrait')
    pdf.addImage(img, 'JPEG', 0, 0, 210, 297)
  }
  pdf.save(fileName)
}

export function pdfFileName(lastName: string, firstName: string) {
  const name = `${lastName}${firstName}`.trim() || '未入力'
  return `履歴書_${name}.pdf`
}
