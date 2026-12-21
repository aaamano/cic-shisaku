import { useState } from 'react'
import { ChevronDown, Loader2 } from 'lucide-react'
import { useResume } from '../../../state'
import { formatZip, lookupZip } from '../../../lib/zip'
import { Field, inputCls, StepTitle } from '../../ui'

export function Step2Address() {
  const { data, update } = useResume()
  const [loading, setLoading] = useState<'main' | 'contact' | null>(null)
  const [msg, setMsg] = useState<string | null>(null)

  async function onZip(v: string, which: 'main' | 'contact') {
    const z = formatZip(v)
    update(which === 'main' ? { zip: z } : { cZip: z })
    if (z.replace('-', '').length !== 7) return
    setLoading(which); setMsg(null)
    const r = await lookupZip(z)
    setLoading(null)
    if (r) {
      update(which === 'main' ? { address: r.address, addressKana: r.kana } : { cAddress: r.address, cAddressKana: r.kana })
    } else {
      setMsg('住所を自動で見つけられませんでした。お手数ですが手で入力してください。')
    }
  }

  return (
    <div className="space-y-5">
      <StepTitle title="住所・連絡先" lead="郵便番号を入れると住所が自動で入ります。番地・建物名を足してください。" />
      <Field label="郵便番号" hint="7桁の数字（ハイフンなしでもOK）">
        <div className="relative">
          <input className={inputCls} inputMode="numeric" value={data.zip} onChange={(e) => onZip(e.target.value, 'main')} placeholder="135-0016" />
          {loading === 'main' && <Loader2 className="absolute right-3 top-3.5 size-5 animate-spin text-navy" />}
        </div>
      </Field>
      {msg && <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">{msg}</p>}
      <Field label="住所"><input className={inputCls} value={data.address} onChange={(e) => update({ address: e.target.value })} placeholder="東京都江東区東陽1-2-3 〇〇ハイツ201" /></Field>
      <Field label="住所のふりがな" optional><input className={inputCls} value={data.addressKana} onChange={(e) => update({ addressKana: e.target.value })} placeholder="とうきょうと こうとうく とうよう" /></Field>
      <Field label="電話番号"><input className={inputCls} type="tel" inputMode="tel" value={data.phone} onChange={(e) => update({ phone: e.target.value })} placeholder="090-1234-5678" /></Field>
      <Field label="Email" optional><input className={inputCls} type="email" inputMode="email" value={data.email} onChange={(e) => update({ email: e.target.value })} placeholder="example@example.com" /></Field>

      <div className="rounded-xl border border-gray-200 bg-gray-50">
        <button type="button" onClick={() => update({ hasContact: !data.hasContact })} className="flex min-h-12 w-full items-center justify-between px-4 text-left text-sm font-bold text-navy">
          現住所以外の連絡先を入力する（任意）
          <ChevronDown className={`size-5 transition ${data.hasContact ? 'rotate-180' : ''}`} />
        </button>
        {data.hasContact && (
          <div className="space-y-4 border-t border-gray-200 p-4">
            <Field label="郵便番号" optional>
              <div className="relative">
                <input className={inputCls} inputMode="numeric" value={data.cZip} onChange={(e) => onZip(e.target.value, 'contact')} />
                {loading === 'contact' && <Loader2 className="absolute right-3 top-3.5 size-5 animate-spin text-navy" />}
              </div>
            </Field>
            <Field label="住所" optional><input className={inputCls} value={data.cAddress} onChange={(e) => update({ cAddress: e.target.value })} /></Field>
            <Field label="住所のふりがな" optional><input className={inputCls} value={data.cAddressKana} onChange={(e) => update({ cAddressKana: e.target.value })} /></Field>
            <Field label="電話番号" optional><input className={inputCls} type="tel" value={data.cPhone} onChange={(e) => update({ cPhone: e.target.value })} /></Field>
            <Field label="Email" optional><input className={inputCls} type="email" value={data.cEmail} onChange={(e) => update({ cEmail: e.target.value })} /></Field>
          </div>
        )}
      </div>
    </div>
  )
}
