import { useState } from 'react'
import { FileText, MessageCircle, Wand2, RotateCcw, Info } from 'lucide-react'
import { ResumeProvider, useResume } from './state'
import { Wizard } from './components/wizard/Wizard'
import { LineDemo } from './components/line/LineDemo'
import { PdfRenderTarget } from './components/pdf/PdfRenderTarget'

type Mode = 'web' | 'line'

function Shell() {
  const { data, fillSample, reset } = useResume()
  const [mode, setMode] = useState<Mode>('web')
  const [explain, setExplain] = useState(true)
  const [chatKey, setChatKey] = useState(0)

  return (
    <div className="flex h-full flex-col">
      {/* MTGコントロールバー */}
      <header className="shrink-0 bg-navy-dark text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-3 py-2">
          <p className="mr-1 hidden text-xs font-bold text-white/70 sm:block">CIC職人ジョブ｜LINE施策MTG プロトタイプ</p>
          <div className="flex rounded-lg bg-white/10 p-0.5">
            <TabBtn active={mode === 'web'} onClick={() => setMode('web')} icon={<FileText className="size-3.5" />}><span className="sm:hidden">PDF作成</span><span className="hidden sm:inline">Web/LIFF単体（PDF作成）</span></TabBtn>
            <TabBtn active={mode === 'line'} onClick={() => setMode('line')} icon={<MessageCircle className="size-3.5" />}><span className="sm:hidden">LINEデモ</span><span className="hidden sm:inline">LステップUIデモ（LINE画面）</span></TabBtn>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-1.5">
            <BarBtn onClick={fillSample} icon={<Wand2 className="size-3.5" />}><span className="sm:hidden">サンプル</span><span className="hidden sm:inline">サンプル自動入力</span></BarBtn>
            <BarBtn
              onClick={() => { if (confirm('入力内容をすべて消します。よろしいですか？')) { reset(); setChatKey((k) => k + 1) } }}
              icon={<RotateCcw className="size-3.5" />}
            ><span className="sm:hidden">リセット</span><span className="hidden sm:inline">入力リセット</span></BarBtn>
            {mode === 'line' && (
              <button type="button" onClick={() => setExplain((e) => !e)} className={`flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-bold ${explain ? 'bg-sky-400 text-navy-dark' : 'bg-white/10 text-white/80'}`}>
                <Info className="size-3.5" /><span className="hidden sm:inline">MTG</span>解説 {explain ? 'ON' : 'OFF'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* スマホ幅フレーム */}
      <main className="min-h-0 flex-1 sm:py-4">
        <div className="relative mx-auto h-full w-full max-w-[430px] overflow-hidden bg-white shadow-xl sm:rounded-[28px] sm:ring-8 sm:ring-gray-900">
          {mode === 'web' ? <Wizard /> : <LineDemo key={chatKey} explain={explain} />}
        </div>
      </main>

      <PdfRenderTarget data={data} />
    </div>
  )
}

function TabBtn({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className={`flex h-8 items-center gap-1 rounded-md px-2.5 text-xs font-bold transition ${active ? 'bg-white text-navy' : 'text-white/80'}`}>
      {icon}{children}
    </button>
  )
}

function BarBtn({ onClick, icon, children }: { onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="flex h-8 items-center gap-1 rounded-md bg-white/10 px-2.5 text-xs font-bold hover:bg-white/20">
      {icon}{children}
    </button>
  )
}

export default function App() {
  return (
    <ResumeProvider>
      <Shell />
    </ResumeProvider>
  )
}
