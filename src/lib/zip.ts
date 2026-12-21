/** zipcloud（無料の郵便番号API）で住所を引く。失敗時は null（手入力に切り替え） */
export async function lookupZip(zip: string): Promise<{ address: string; kana: string } | null> {
  const z = zip.replace(/[^0-9]/g, '')
  if (z.length !== 7) return null
  try {
    const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${z}`)
    if (!res.ok) return null
    const json = await res.json()
    const r = json?.results?.[0]
    if (!r) return null
    return {
      address: `${r.address1}${r.address2}${r.address3}`,
      kana: toHiragana(`${r.kana1} ${r.kana2} ${r.kana3}`),
    }
  } catch {
    return null
  }
}

function toHiragana(s: string) {
  // 半角カナ→全角カナ→ひらがな
  const full = s.normalize('NFKC')
  return full.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
}

export function formatZip(v: string) {
  const z = v.replace(/[^0-9]/g, '').slice(0, 7)
  return z.length > 3 ? `${z.slice(0, 3)}-${z.slice(3)}` : z
}
