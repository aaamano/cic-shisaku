import type { ResumeData } from '../types'
import { todayISO } from '../lib/date'

export const EMPTY_RESUME: ResumeData = {
  lastName: '', firstName: '', lastKana: '', firstKana: '',
  birthYear: '', birthMonth: '', birthDay: '', gender: 'none',
  zip: '', address: '', addressKana: '', phone: '', email: '',
  hasContact: false, cZip: '', cAddress: '', cAddressKana: '', cPhone: '', cEmail: '',
  photo: null,
  education: [], work: [], currentlyEmployed: false,
  licenses: [],
  jobTypes: [], area: '', timing: '', motivation: '', request: '',
  createdDate: todayISO(),
}

/** MTGデモ用の架空人物（実在しません） */
export function sampleResume(): ResumeData {
  return {
    lastName: '佐藤', firstName: '健太', lastKana: 'さとう', firstKana: 'けんた',
    birthYear: '1994', birthMonth: '6', birthDay: '15', gender: 'male',
    zip: '135-0016', address: '東京都江東区東陽1-2-3 サンプルハイツ201号室',
    addressKana: 'とうきょうと こうとうく とうよう', phone: '090-1234-5678', email: 'kenta.sato.sample@example.com',
    hasContact: false, cZip: '', cAddress: '', cAddressKana: '', cPhone: '', cEmail: '',
    photo: null,
    education: [
      { id: 'e1', year: '2010', month: '3', text: '江東区立サンプル中学校 卒業' },
      { id: 'e2', year: '2010', month: '4', text: '東京都立サンプル工業高等学校 建築科 入学' },
      { id: 'e3', year: '2013', month: '3', text: '東京都立サンプル工業高等学校 建築科 卒業' },
    ],
    work: [
      { id: 'w1', year: '2013', month: '4', text: '株式会社サンプル鳶工業 入社' },
      { id: 'w2', year: '', month: '', text: '　足場の組立・解体、鉄骨建方に従事' },
      { id: 'w3', year: '2019', month: '3', text: '株式会社サンプル鳶工業 一身上の都合により退社' },
      { id: 'w4', year: '2019', month: '4', text: '有限会社デモ足場 入社' },
      { id: 'w5', year: '', month: '', text: '　職長として5〜8名の班をまとめ、マンション・物流倉庫の現場を担当' },
    ],
    currentlyEmployed: true,
    licenses: [
      { id: 'l1', year: '2013', month: '8', name: '普通自動車第一種運転免許' },
      { id: 'l2', year: '2014', month: '5', name: '玉掛け技能講習' },
      { id: 'l3', year: '2016', month: '10', name: '足場の組立て等作業主任者' },
      { id: 'l4', year: '2020', month: '2', name: '職長・安全衛生責任者教育' },
    ],
    jobTypes: ['鳶職'],
    area: '東京都',
    timing: '1ヶ月以内',
    motivation:
      '高校卒業後から約11年間、鳶職として足場の組立・解体や鉄骨建方に携わってきました。現在は職長として5〜8名の班をまとめ、安全確認と段取りを徹底して工期内の完工に貢献しています。玉掛けや足場の作業主任者の資格を活かし、より大規模な現場で経験を広げたいと考え志望いたしました。',
    request:
      '希望職種：鳶職（足場・鉄骨）\n希望勤務地：東京都（江東区から通勤1時間以内）\n入社可能時期：1ヶ月以内\nその他：貴社の規定に従います。',
    createdDate: todayISO(),
  }
}
