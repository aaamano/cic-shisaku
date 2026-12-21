import { useRef } from 'react'
import { Camera, Trash2, ArrowRight } from 'lucide-react'
import { useResume } from '../../../state'
import { PrimaryButton, SecondaryButton, StepTitle } from '../../ui'

/** 画像を 3:4 に中央で切り抜き、450×600 に縮小した DataURL にする */
function cropTo34(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(reader.error)
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const W = 450, H = 600
        const ratio = W / H
        let sw = img.width, sh = img.height, sx = 0, sy = 0
        if (sw / sh > ratio) { sw = sh * ratio; sx = (img.width - sw) / 2 } else { sh = sw / ratio; sy = (img.height - sh) / 2 }
        const c = document.createElement('canvas')
        c.width = W; c.height = H
        c.getContext('2d')!.drawImage(img, sx, sy, sw, sh, 0, 0, W, H)
        resolve(c.toDataURL('image/jpeg', 0.85))
      }
      img.onerror = reject
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
}

export function Step3Photo({ onSkip }: { onSkip: () => void }) {
  const { data, update } = useResume()
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className="space-y-5">
      <StepTitle title="証明写真" lead="スマホで撮った写真でもOK。あとから提出することもできます。" />
      <div className="mx-auto w-44">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg border-2 border-dashed border-gray-300 bg-gray-50">
          {data.photo ? (
            <img src={data.photo} alt="証明写真" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-gray-400">
              <Camera className="size-10" />
              <span className="text-xs">縦4：横3</span>
            </div>
          )}
        </div>
      </div>
      <input
        ref={input} type="file" accept="image/*" className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0]
          if (f) update({ photo: await cropTo34(f) })
          e.target.value = ''
        }}
      />
      <SecondaryButton className="w-full" onClick={() => input.current?.click()}>
        <Camera className="size-5" /> {data.photo ? '写真を撮り直す・選び直す' : '写真を選ぶ・撮る'}
      </SecondaryButton>
      {data.photo && (
        <button type="button" onClick={() => update({ photo: null })} className="mx-auto flex min-h-11 items-center gap-1 text-sm text-gray-500">
          <Trash2 className="size-4" /> 写真を外す
        </button>
      )}
      {!data.photo && (
        <PrimaryButton className="w-full" onClick={onSkip}>
          今はスキップ（あとで提出） <ArrowRight className="size-5" />
        </PrimaryButton>
      )}
      <p className="text-xs leading-relaxed text-gray-500">写真はこの端末の中だけで使われ、外部には送信されません（プロトタイプ）。</p>
    </div>
  )
}
