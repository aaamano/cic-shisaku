import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronDown, ChevronUp, FileText, X, Menu, Phone, Loader2, Download, Link2, CheckCircle2 } from 'lucide-react'
import { useResume } from '../../state'
import { TIMING_CHIPS, mockJobsFor, type MockJob } from '../../data/masters'
import { downloadResumePdf, pdfFileName } from '../../lib/pdf'
import { Wizard } from '../wizard/Wizard'

type Msg =
  | { id: number; kind: 'bot'; text: string }
  | { id: number; kind: 'user'; text: string }
  | { id: number; kind: 'system'; text: string }
  | { id: number; kind: 'card'; title: string; body: string; buttons: { label: string; action: Action }[] }
  | { id: number; kind: 'pdf' }
  | { id: number; kind: 'jobs'; title: string; jobs: MockJob[] }

type Action =
  | { type: 'ask-timing' }
  | { type: 'timing'; value: string }
  | { type: 'open-liff' }

let seq = 0
const nid = () => ++seq

function initialMessages(): Msg[] {
  return [
    { id: nid(), kind: 'bot', text: '友だち追加ありがとうございます！\nCIC職人ジョブ公式です👷\n建設・現場のお仕事探しをお手伝いします。' },
    {
      id: nid(), kind: 'card', title: '3分で履歴書が作れます',
      body: 'スマホでタップするだけ。A4の履歴書PDF（2枚）が完成し、そのまま求人に応募できます。',
      buttons: [{ label: '履歴書を作る', action: { type: 'ask-timing' } }],
    },
  ]
}

export function LineDemo({ explain }: { explain: boolean }) {
  const { data, update } = useResume()
  const [msgs, setMsgs] = useState<Msg[]>(initialMessages)
  const [menuOpen, setMenuOpen] = useState(true)
  const [liff, setLiff] = useState(false)
  const [explainOpen, setExplainOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [applied, setApplied] = useState<string[]>([])
  const scroller = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [msgs])

  const push = (...m: Msg[]) => setMsgs((prev) => [...prev, ...m])
  const later = (ms: number, fn: () => void) => setTimeout(fn, ms)

  function run(a: Action, label?: string) {
    if (a.type === 'ask-timing') {
      if (label) push({ id: nid(), kind: 'user', text: label })
      later(500, () => push({
        id: nid(), kind: 'card', title: '転職の希望時期は？',
        body: 'あてはまるものをタップしてください（Lステップの回答ボタン）',
        buttons: TIMING_CHIPS.map((t) => ({ label: t, action: { type: 'timing', value: t } as Action })),
      }))
    }
    if (a.type === 'timing') {
      update({ timing: a.value })
      push({ id: nid(), kind: 'user', text: a.value })
      later(350, () => push({ id: nid(), kind: 'system', text: `Lステップ裏側動作：タグ付与「転職時期_${a.value}」` }))
      later(900, () => push({
        id: nid(), kind: 'card', title: '履歴書作成をはじめる',
        body: '質問に答えるだけで履歴書ができあがります。途中で閉じても入力内容は保存されます。',
        buttons: [{ label: '履歴書作成をはじめる', action: { type: 'open-liff' } }],
      }))
    }
    if (a.type === 'open-liff') setLiff(true)
  }

  function onRichMenu(key: 'resume' | 'jobs' | 'contact') {
    if (key === 'resume') run({ type: 'ask-timing' }, '3分で履歴書作成')
    if (key === 'jobs') {
      push({ id: nid(), kind: 'user', text: 'おすすめ求人を見る' })
      later(500, () => push({ id: nid(), kind: 'jobs', title: 'あなたへのおすすめ求人', jobs: mockJobsFor(data.jobTypes) }))
    }
    if (key === 'contact') {
      push({ id: nid(), kind: 'user', text: '運営に相談する' })
      later(400, () => push({ id: nid(), kind: 'system', text: 'Lステップ裏側動作：個別チャットに切替・担当者へ通知' }))
      later(800, () => push({ id: nid(), kind: 'bot', text: 'ご相談ありがとうございます。担当者から順番にご返信します（デモ）。' }))
    }
  }

  function requestPdf() {
    if (explain) setExplainOpen(true)
    else void generate()
  }

  async function generate() {
    setExplainOpen(false)
    setBusy(true)
    try {
      await downloadResumePdf(pdfFileName(data.lastName, data.firstName))
    } finally {
      setBusy(false)
    }
    setLiff(false)
    const job = data.jobTypes[0] ?? '未選択'
    later(300, () => push({ id: nid(), kind: 'system', text: `外部連携完了 → タグ付与「履歴書作成済み」「希望職種_${job}」` }))
    later(800, () => push({ id: nid(), kind: 'pdf' }))
    later(1400, () => push({ id: nid(), kind: 'jobs', title: '作成した履歴書でワンタップ応募できる求人（3件）', jobs: mockJobsFor(data.jobTypes) }))
  }

  function apply(j: MockJob) {
    if (applied.includes(j.id)) return
    setApplied((a) => [...a, j.id])
    push({ id: nid(), kind: 'user', text: `応募する：${j.title}` })
    later(400, () => push({ id: nid(), kind: 'system', text: `外部連携：CIC職人ジョブ本体へ応募送信／タグ付与「応募済み」` }))
    later(900, () => push({ id: nid(), kind: 'bot', text: `「${j.company}」への応募を受け付けました（デモ）。\n企業から連絡があり次第、このトークでお知らせします。` }))
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#8cabd9]">
      {/* LINE ヘッダー */}
      <div className="flex shrink-0 items-center gap-2 bg-[#273246] px-2 py-2.5 text-white">
        <ChevronLeft className="size-6" />
        <p className="flex-1 truncate text-[15px] font-bold">CIC職人ジョブ公式</p>
        <Phone className="size-5 opacity-80" />
        <Menu className="ml-3 size-5 opacity-80" />
      </div>

      {/* トーク */}
      <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-3 py-4">
        <p className="mx-auto w-fit rounded-full bg-black/20 px-3 py-0.5 text-[11px] text-white">今日</p>
        {msgs.map((m) => <Bubble key={m.id} m={m} onAction={run} onApply={apply} applied={applied} onRedownload={() => downloadResumePdf(pdfFileName(data.lastName, data.firstName))} />)}
      </div>

      {/* リッチメニュー */}
      <div className="shrink-0 bg-white">
        {menuOpen && (
          <div className="grid grid-cols-3 border-t border-gray-200">
            <RichTile color="bg-brand" onClick={() => onRichMenu('resume')} title="3分で" sub="履歴書作成" icon={<FileText className="size-7" />} />
            <RichTile color="bg-navy" onClick={() => onRichMenu('jobs')} title="おすすめ" sub="求人を見る" icon={<span className="text-2xl">🏗️</span>} />
            <RichTile color="bg-[#4a6a8f]" onClick={() => onRichMenu('contact')} title="運営に" sub="相談する" icon={<span className="text-2xl">💬</span>} />
          </div>
        )}
        <button type="button" onClick={() => setMenuOpen((o) => !o)} className="flex h-10 w-full items-center justify-center gap-1 border-t border-gray-200 text-xs font-bold text-gray-600">
          メニュー {menuOpen ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
        </button>
      </div>

      {/* LIFF 風ボトムシート */}
      {liff && (
        <div className="absolute inset-0 z-30 flex flex-col justify-end bg-black/40">
          <div className="anim-sheet-up flex h-[94%] flex-col overflow-hidden rounded-t-2xl bg-white">
            <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-3 py-2">
              <p className="text-xs text-gray-500"><span className="mr-1 rounded bg-line px-1.5 py-0.5 text-[10px] font-bold text-white">LIFF</span>CIC職人ジョブ 履歴書作成</p>
              <button type="button" onClick={() => setLiff(false)} className="grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="閉じる"><X className="size-5" /></button>
            </div>
            <div className="min-h-0 flex-1"><Wizard onRequestPdf={requestPdf} /></div>
          </div>
        </div>
      )}

      {/* MTG解説モーダル */}
      {explainOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="anim-fade-in max-h-full w-full overflow-y-auto rounded-2xl bg-white p-5">
            <p className="mb-3 text-base font-bold text-navy">【MTG説明ポイント】ここから外部連携が必要です</p>
            <div className="space-y-3 text-sm leading-relaxed">
              <div className="rounded-xl bg-green-50 p-3">
                <p className="font-bold text-green-800">✅ Lステップ単体で完結：</p>
                <p className="text-green-900">友だち追加、リッチメニュー、事前質問、タグ付与、途中離脱リマインド配信</p>
              </div>
              <div className="rounded-xl bg-sky-50 p-3">
                <p className="flex items-center gap-1 font-bold text-sky-800"><Link2 className="size-4" />外部連携が必要（LIFF / API / PDF生成サーバー）：</p>
                <p className="text-sky-900">省力ウィザードUI、<b>入力データからのA4 2枚組PDF動的生成・非公開保存</b>、LINEトークへのPDF返却、CIC職人ジョブ本体への応募送信</p>
              </div>
            </div>
            <button type="button" onClick={generate} className="mt-4 flex min-h-12 w-full items-center justify-center rounded-xl bg-line px-3 text-sm font-bold text-white">
              連携を実行してPDFを生成する（デモ続行）
            </button>
            <button type="button" onClick={() => setExplainOpen(false)} className="mt-2 min-h-11 w-full text-sm text-gray-500">入力に戻る</button>
          </div>
        </div>
      )}

      {busy && (
        <div className="absolute inset-0 z-[60] grid place-items-center bg-black/50">
          <div className="flex items-center gap-2 rounded-xl bg-white px-5 py-4 text-sm font-bold text-navy"><Loader2 className="size-5 animate-spin" />PDFを生成中…</div>
        </div>
      )}
    </div>
  )
}

function RichTile({ color, title, sub, icon, onClick }: { color: string; title: string; sub: string; icon: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`${color} flex h-24 flex-col items-center justify-center gap-1 border-r border-white/30 text-white last:border-r-0 active:brightness-90`}>
      {icon}
      <span className="text-[11px] leading-tight">{title}</span>
      <span className="text-sm font-bold leading-tight">{sub}</span>
    </button>
  )
}

function Avatar() {
  return <div className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-[10px] font-bold text-white">CIC</div>
}

function Bubble({ m, onAction, onApply, applied, onRedownload }: {
  m: Msg; onAction: (a: Action, label?: string) => void; onApply: (j: MockJob) => void; applied: string[]; onRedownload: () => void
}) {
  if (m.kind === 'user') {
    return (
      <div className="anim-fade-in flex justify-end">
        <p className="max-w-[75%] whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-[#8de055] px-3 py-2 text-sm">{m.text}</p>
      </div>
    )
  }
  if (m.kind === 'system') {
    return (
      <div className="anim-fade-in flex justify-center">
        <p className="rounded-full border border-sky-300 bg-sky-100 px-3 py-1 text-[11px] font-bold text-sky-800">⚙ {m.text}</p>
      </div>
    )
  }
  return (
    <div className="anim-fade-in flex gap-2">
      <Avatar />
      <div className="min-w-0 flex-1">
        <p className="mb-0.5 text-[11px] text-white">CIC職人ジョブ公式</p>
        {m.kind === 'bot' && <p className="w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-sm">{m.text}</p>}
        {m.kind === 'card' && (
          <div className="w-[85%] overflow-hidden rounded-2xl bg-white">
            <div className="p-3">
              <p className="font-bold text-navy">{m.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">{m.body}</p>
            </div>
            {m.buttons.map((b) => (
              <button key={b.label} type="button" onClick={() => onAction(b.action, b.action.type === 'ask-timing' ? b.label : undefined)} className="block min-h-12 w-full border-t border-gray-100 text-sm font-bold text-[#2f6bd6] active:bg-gray-50">
                {b.label}
              </button>
            ))}
          </div>
        )}
        {m.kind === 'pdf' && (
          <div className="w-[85%] overflow-hidden rounded-2xl bg-white">
            <div className="flex items-center gap-3 p-3">
              <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-red-50 text-red-600"><FileText className="size-6" /></div>
              <div>
                <p className="flex items-center gap-1 text-sm font-bold text-navy"><CheckCircle2 className="size-4 text-green-600" />履歴書PDF（A4・2枚）が完成しました！</p>
                <p className="text-[11px] text-gray-500">この履歴書でそのまま応募できます</p>
              </div>
            </div>
            <button type="button" onClick={onRedownload} className="flex min-h-12 w-full items-center justify-center gap-1 border-t border-gray-100 text-sm font-bold text-[#2f6bd6]">
              <Download className="size-4" />PDFを再ダウンロード
            </button>
          </div>
        )}
        {m.kind === 'jobs' && (
          <div>
            <p className="mb-1.5 w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 text-sm">{m.title}</p>
            <div className="-mr-3 flex snap-x gap-2 overflow-x-auto pb-1 pr-3">
              {m.jobs.map((j) => (
                <div key={j.id} className="w-56 shrink-0 snap-start overflow-hidden rounded-2xl bg-white">
                  <div className="h-16 bg-gradient-to-br from-navy to-[#2c5282] p-3 text-xs text-white/90">{j.company}</div>
                  <div className="p-3">
                    <p className="text-sm font-bold leading-snug text-navy">{j.title}</p>
                    <p className="mt-1 text-[11px] text-gray-500">{j.area}</p>
                    <p className="mt-1 text-sm font-bold text-brand">{j.wage}</p>
                  </div>
                  <button type="button" onClick={() => onApply(j)} className={`min-h-12 w-full border-t border-gray-100 text-sm font-bold ${applied.includes(j.id) ? 'text-gray-400' : 'text-[#2f6bd6]'}`}>
                    {applied.includes(j.id) ? '応募済み' : 'この履歴書で応募する'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
