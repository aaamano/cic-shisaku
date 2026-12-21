import type { ResumeData } from '../types'
import { thisYear } from './date'

/**
 * 疑似AI：選んだ職種・資格・職歴から志望動機を組み立てる（APIは使わない）。
 * 本番では LLM API に置き換える想定。
 */
export function generateMotivation(d: ResumeData): string {
  const job = d.jobTypes[0] ?? '建設'
  const jobLabel = job === '軽作業・現場サポート' ? '現場サポート' : job
  const years = experienceYears(d)
  const lic = d.licenses.map((l) => l.name.replace(/技能講習|特別教育|運転技能講習/, '')).slice(0, 2)
  const isLeader = d.work.some((w) => /職長|班長|リーダー/.test(w.text))

  const s1 = years >= 1
    ? `これまで約${years}年間、${jobLabel}の仕事に携わり、現場で必要な技術と段取りを身につけてきました。`
    : `手に職をつけ、形に残る仕事がしたいと考え、${jobLabel}の仕事を志望いたしました。`
  const s2 = isLeader
    ? '職長として班をまとめ、安全確認と声かけを徹底しながら工期内の完工に貢献してきました。'
    : '安全第一を心がけ、周囲と声をかけ合いながら丁寧に作業を進めることを大切にしています。'
  const s3 = lic.length
    ? `${lic.join('や')}の資格を活かし、より幅広い現場で力を発揮したいと考え志望いたしました。`
    : '体力と継続力には自信があり、資格取得にも積極的に挑戦していきたいと考えております。'
  const s4 = '一日も早く貴社の戦力となれるよう努めてまいります。'
  return [s1, s2, s3, s4].join('')
}

function experienceYears(d: ResumeData): number {
  const ys = d.work.map((w) => Number(w.year)).filter((y) => y > 1950)
  if (!ys.length) return 0
  return Math.max(0, thisYear - Math.min(...ys))
}

/** 本人希望欄の本文を、選んだ条件から組み立てる */
export function buildRequestText(d: ResumeData): string {
  const lines: string[] = []
  if (d.jobTypes.length) lines.push(`希望職種：${d.jobTypes.join('、')}`)
  if (d.area) lines.push(`希望勤務地：${d.area}`)
  if (d.timing) lines.push(`入社可能時期：${d.timing === 'いい求人があれば' ? '応相談' : d.timing}`)
  lines.push('その他：貴社の規定に従います。')
  return lines.join('\n')
}
