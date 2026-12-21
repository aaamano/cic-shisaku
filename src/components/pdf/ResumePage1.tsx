import type { ResumeData } from '../../types'
import { calcAge, parseISO } from '../../lib/date'
import { splitHistoryRows } from '../../lib/rows'
import { HistoryTable } from './HistoryTable'
import { BOLD, THIN, DOT, bb, pageStyle } from './pdfStyles'

const label11: React.CSSProperties = { fontSize: 11, whiteSpace: 'nowrap' }

export function ResumePage1({ data, id }: { data: ResumeData; id?: string }) {
  const created = parseISO(data.createdDate)
  const age = calcAge(data.birthYear, data.birthMonth, data.birthDay, created)
  const { page1 } = splitHistoryRows(data)
  const sp = '\u3000'

  return (
    <div id={id} style={pageStyle}>
      {/* 1. ヘッダー */}
      <div style={{ ...bb, height: 43, width: 454, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: 6 }}>
        <div style={{ fontSize: 24, letterSpacing: '0.5em', fontWeight: 500, lineHeight: 1 }}>履 歴 書</div>
        <div style={{ fontSize: 12, lineHeight: 1 }}>
          {created.getFullYear()}年 {created.getMonth() + 1}月 {created.getDate()}日 現在
        </div>
      </div>

      {/* 2. 基本情報＋証明写真 */}
      <div style={{ ...bb, display: 'flex', height: 152 }}>
        <div style={{ ...bb, width: 454, height: 152, border: BOLD }}>
          <div style={{ ...bb, height: 28, borderBottom: DOT, display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
            <span style={{ ...label11, width: 64 }}>ふりがな</span>
            <span style={{ fontSize: 14, paddingLeft: 16 }}>
              {data.lastKana}{data.lastKana || data.firstKana ? sp : ''}{data.firstKana}
            </span>
          </div>
          <div style={{ ...bb, height: 66, borderBottom: THIN, display: 'flex', alignItems: 'flex-start', paddingLeft: 8, paddingTop: 6 }}>
            <span style={{ ...label11, width: 64 }}>名前</span>
            <span style={{ fontSize: 21, alignSelf: 'center', paddingLeft: 16, paddingBottom: 6, letterSpacing: '0.05em' }}>
              {data.lastName}{data.lastName || data.firstName ? sp : ''}{data.firstName}
            </span>
          </div>
          <div style={{ ...bb, height: 55, display: 'flex' }}>
            <div style={{ ...bb, width: 378, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
              {(data.birthYear || sp + sp)}年 {(data.birthMonth || sp)}月 {(data.birthDay || sp)}日生
              （満 {age ?? sp} 歳）
            </div>
            <div style={{ ...bb, flex: 1, borderLeft: THIN, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>
              <Circled on={data.gender === 'male'}>男</Circled>
              <span style={{ padding: '0 4px' }}>・</span>
              <Circled on={data.gender === 'female'}>女</Circled>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ ...bb, width: 113, height: 151, border: data.photo ? 'none' : '1px dashed #666', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            {data.photo ? (
              <img src={data.photo} alt="" style={{ width: 113, height: 151, display: 'block' }} />
            ) : (
              <div style={{ fontSize: 8.5, lineHeight: 1.6, textAlign: 'center', color: '#333' }}>
                <div style={{ fontSize: 9.5, marginBottom: 4 }}>証明写真</div>
                <div>縦 36mm〜40mm</div>
                <div>横 24mm〜30mm</div>
                <div>本人単身胸から上</div>
                <div>裏面のりづけ</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. 住所・連絡先 */}
      <div style={{ ...bb, width: 658, height: 152, border: BOLD, marginTop: -1.5 }}>
        <AddressRow
          label="現住所" kana={data.addressKana} zip={data.zip} address={data.address}
          phone={data.phone} email={data.email}
        />
        <div style={{ borderTop: THIN }} />
        <AddressRow
          label="連絡先" note="(現住所以外に連絡を希望する場合のみ入力)"
          kana={data.hasContact ? data.cAddressKana : ''} zip={data.hasContact ? data.cZip : ''}
          address={data.hasContact ? data.cAddress : ''}
          phone={data.hasContact ? data.cPhone : ''} email={data.hasContact ? data.cEmail : ''}
        />
      </div>

      {/* 4. 学歴・職歴（16行） */}
      <HistoryTable title="学歴・職歴" rows={page1} style={{ marginTop: 10 }} />
    </div>
  )
}

function Circled({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <span style={{ position: 'relative', display: 'inline-flex', width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
      {children}
      {on && (
        <span style={{ position: 'absolute', left: 0, top: 0, width: 22, height: 22, boxSizing: 'border-box', border: '1px solid #000', borderRadius: '50%' }} />
      )}
    </span>
  )
}

function AddressRow(p: { label: string; note?: string; kana: string; zip: string; address: string; phone: string; email: string }) {
  return (
    <div style={{ ...bb, height: 74, display: 'flex' }}>
      <div style={{ ...bb, width: 458, display: 'flex', flexDirection: 'column' }}>
        <div style={{ ...bb, height: 20, borderBottom: DOT, display: 'flex', alignItems: 'center', paddingLeft: 8 }}>
          <span style={{ ...label11, width: 56 }}>ふりがな</span>
          <span style={{ fontSize: 11, whiteSpace: 'nowrap', overflow: 'hidden' }}>{p.kana}</span>
        </div>
        <div style={{ ...bb, flex: 1, display: 'flex', padding: '4px 8px 0' }}>
          <span style={{ ...label11, width: 56 }}>{p.label}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, display: 'flex', alignItems: 'baseline', gap: 8, height: 16 }}>
              <span>〒{p.zip}</span>
              {p.note && <span style={{ fontSize: 10, color: '#000' }}>{p.note}</span>}
            </div>
            <div style={{ fontSize: 14, lineHeight: 1.3, maxHeight: 36.4, overflow: 'hidden', wordBreak: 'break-all' }}>{p.address}</div>
          </div>
        </div>
      </div>
      <div style={{ ...bb, flex: 1, borderLeft: THIN, display: 'flex', flexDirection: 'column' }}>
        <div style={{ ...bb, height: 20, borderBottom: THIN, display: 'flex', alignItems: 'center', paddingLeft: 6 }}>
          <span style={{ ...label11, width: 32 }}>電話</span>
          <span style={{ fontSize: 13, whiteSpace: 'nowrap' }}>{p.phone}</span>
        </div>
        <div style={{ ...bb, flex: 1, padding: '4px 6px 0' }}>
          <div style={label11}>Email</div>
          <div style={{ fontSize: 11, wordBreak: 'break-all', lineHeight: 1.35, marginTop: 2 }}>{p.email}</div>
        </div>
      </div>
    </div>
  )
}
