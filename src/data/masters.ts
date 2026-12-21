export const LICENSE_CHIPS = [
  '普通自動車第一種運転免許',
  '準中型・中型自動車免許',
  '玉掛け技能講習',
  '足場の組立て等作業主任者',
  '高所作業車運転技能講習',
  'アーク溶接特別教育',
  'ガス溶接技能講習',
  'フォークリフト運転技能講習',
  '第二種電気工事士',
  '2級建築施工管理技士',
  '職長・安全衛生責任者教育',
]

export const JOB_CHIPS = [
  '鳶職', '大工', '内装仕上げ', '電気工事', '配管・設備', '塗装',
  '土木・外構', '解体', '鉄筋・型枠', '防水', '施工管理', '軽作業・現場サポート',
]

export const AREA_CHIPS = ['東京都', '神奈川県', '埼玉県', '千葉県', '茨城県', '自宅から通える範囲']

export const TIMING_CHIPS = ['すぐにでも', '1ヶ月以内', '3ヶ月以内', 'いい求人があれば']

export const EDUCATION_LEVELS = [
  { key: 'jhs', label: '中学校卒業' },
  { key: 'hs', label: '高校卒業' },
  { key: 'vocational', label: '専門学校卒業' },
  { key: 'junior', label: '短大卒業' },
  { key: 'univ', label: '大学卒業' },
] as const
export type EducationLevel = (typeof EDUCATION_LEVELS)[number]['key']

export const MOTIVATION_EXAMPLES = [
  {
    title: '経験を活かしたい（経験者向け）',
    text: 'これまで建設現場で培ってきた技術と経験を活かし、より大きな現場で力を発揮したいと考え志望いたしました。安全第一を心がけ、段取りよく作業を進めることが得意です。チームで声をかけ合いながら、品質と工期の両方を守れる職人として貢献したいと考えております。',
  },
  {
    title: '安定して長く働きたい',
    text: '日々の現場仕事にやりがいを感じており、腰を据えて長く働ける環境を求めて志望いたしました。体力には自信があり、無遅刻無欠勤を続けてきました。資格取得にも前向きに取り組み、任される仕事の幅を広げていきたいと考えております。',
  },
  {
    title: '未経験・異業種から挑戦',
    text: '手に職をつけて、形に残る仕事がしたいと考え志望いたしました。前職では体を動かす仕事に携わっており、体力と継続力には自信があります。先輩方の指導を素直に吸収し、一日も早く現場で戦力になれるよう努力いたします。',
  },
  {
    title: '職長・リーダーを目指したい',
    text: '職人としての経験を積んできた中で、現場をまとめる立場にも挑戦したいと考えるようになり志望いたしました。後輩への声かけや安全確認を率先して行ってきました。職長として、安全で働きやすい現場づくりに貢献したいと考えております。',
  },
]

export interface MockJob {
  id: string
  company: string
  title: string
  area: string
  wage: string
  tags: string[]
}

const JOBS: Record<string, MockJob[]> = {
  鳶職: [
    { id: 't1', company: '株式会社サンプル鳶工業', title: '足場鳶・鉄骨鳶（経験者優遇）', area: '東京都江東区', wage: '日給 18,000〜25,000円', tags: ['日払いOK', '寮あり'] },
    { id: 't2', company: '有限会社デモ建設', title: '鳶職人／職長候補', area: '神奈川県川崎市', wage: '月給 35万〜50万円', tags: ['入社祝い金', '社保完備'] },
    { id: 't3', company: '株式会社モック足場', title: '仮設足場の組立・解体', area: '埼玉県さいたま市', wage: '日給 16,000〜22,000円', tags: ['未経験OK', '直行直帰'] },
  ],
  電気工事: [
    { id: 'e1', company: '株式会社サンプル電設', title: '電気工事士（ビル・マンション）', area: '東京都品川区', wage: '月給 30万〜45万円', tags: ['資格手当', '土日休み'] },
    { id: 'e2', company: 'デモ電工株式会社', title: '内線工事スタッフ', area: '千葉県船橋市', wage: '日給 15,000〜22,000円', tags: ['日払いOK'] },
    { id: 'e3', company: '株式会社モックエレクトリック', title: '電気設備の施工・保守', area: '東京都足立区', wage: '月給 28万〜40万円', tags: ['資格取得支援'] },
  ],
}

const GENERIC: MockJob[] = [
  { id: 'g1', company: '株式会社サンプル建設', title: '現場作業スタッフ（各種工事）', area: '東京都江戸川区', wage: '日給 14,000〜20,000円', tags: ['日払いOK', '未経験OK'] },
  { id: 'g2', company: '有限会社デモ工務店', title: '職人・見習い（住宅工事）', area: '神奈川県横浜市', wage: '月給 27万〜40万円', tags: ['社保完備', '入社祝い金'] },
  { id: 'g3', company: '株式会社モック工業', title: '施工スタッフ（経験者優遇）', area: '埼玉県川口市', wage: '日給 16,000〜24,000円', tags: ['寮あり', '直行直帰'] },
]

/** 希望職種に合わせたモック求人3件（求人はすべて架空） */
export function mockJobsFor(jobTypes: string[]): MockJob[] {
  for (const j of jobTypes) if (JOBS[j]) return JOBS[j]
  const label = jobTypes[0]
  if (!label) return GENERIC
  return GENERIC.map((g) => ({ ...g, title: `${label}スタッフ（${g.title.replace(/（.*）/, '')}）` }))
}
