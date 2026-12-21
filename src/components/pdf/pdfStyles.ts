import type { CSSProperties } from 'react'

export const BOLD = '1.5px solid #000000'
export const THIN = '0.75px solid #000000'
export const DOT = '0.75px dotted #000000'
export const FONT = '"Noto Sans JP", "Hiragino Sans", sans-serif'

export const pageStyle: CSSProperties = {
  width: 794,
  height: 1123,
  padding: 68,
  boxSizing: 'border-box',
  background: '#ffffff',
  color: '#000000',
  fontFamily: FONT,
  fontWeight: 400,
  position: 'relative',
  overflow: 'hidden',
  lineHeight: 1.3,
}

export const bb: CSSProperties = { boxSizing: 'border-box' }
