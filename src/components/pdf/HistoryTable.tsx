import type { TableRow } from '../../types'
import { BOLD, THIN, DOT, bb } from './pdfStyles'

/** 年｜(点線)｜月｜(実線)｜内容 の3列テーブル */
export function HistoryTable({ title, rows, style }: { title: string; rows: TableRow[]; style?: React.CSSProperties }) {
  return (
    <div style={{ ...bb, width: 658, border: BOLD, ...style }}>
      <Row height={31} first year="年" month="月" text={title} align="center" fontSize={12} header />
      {rows.map((r, i) => (
        <Row key={i} height={36} year={r.year} month={r.month} text={r.text} align={r.align} fontSize={15} />
      ))}
    </div>
  )
}

function Row(p: {
  height: number; year: string; month: string; text: string
  align: 'left' | 'center' | 'right'; fontSize: number; first?: boolean; header?: boolean
}) {
  const cell: React.CSSProperties = {
    ...bb, height: '100%', display: 'flex', alignItems: 'center', fontSize: p.fontSize,
    whiteSpace: 'nowrap', overflow: 'hidden',
  }
  return (
    <div style={{ ...bb, height: p.height, display: 'flex', borderTop: p.first ? 'none' : THIN }}>
      <div style={{ ...cell, width: 78, borderRight: DOT, justifyContent: 'center' }}>{p.year}</div>
      <div style={{ ...cell, width: 55, borderRight: THIN, justifyContent: 'center' }}>{p.month}</div>
      <div
        style={{
          ...cell, flex: 1,
          justifyContent: p.align === 'center' ? 'center' : p.align === 'right' ? 'flex-end' : 'flex-start',
          paddingLeft: p.align === 'left' ? 12 : 0,
          paddingRight: p.align === 'right' ? 28 : 0,
        }}
      >
        {p.text}
      </div>
    </div>
  )
}
