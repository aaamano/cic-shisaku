import { useResume } from '../../../state'
import { calcAge, thisYear } from '../../../lib/date'
import { Field, inputCls, Chip, StepTitle, YearSelect, MonthSelect } from '../../ui'

export function Step1Profile() {
  const { data, update } = useResume()
  const age = calcAge(data.birthYear, data.birthMonth, data.birthDay)
  const days = Array.from({ length: 31 }, (_, i) => i + 1)
  return (
    <div className="space-y-5">
      <StepTitle title="プロフィール" lead="名前と生年月日を入れてください。年齢は自動で計算します。" />
      <div className="grid grid-cols-2 gap-3">
        <Field label="姓"><input className={inputCls} value={data.lastName} onChange={(e) => update({ lastName: e.target.value })} placeholder="佐藤" autoComplete="family-name" /></Field>
        <Field label="名"><input className={inputCls} value={data.firstName} onChange={(e) => update({ firstName: e.target.value })} placeholder="健太" autoComplete="given-name" /></Field>
        <Field label="せい"><input className={inputCls} value={data.lastKana} onChange={(e) => update({ lastKana: e.target.value })} placeholder="さとう" /></Field>
        <Field label="めい"><input className={inputCls} value={data.firstKana} onChange={(e) => update({ firstKana: e.target.value })} placeholder="けんた" /></Field>
      </div>
      <Field label="生年月日">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2">
          <YearSelect value={data.birthYear} onChange={(v) => update({ birthYear: v })} from={1950} to={thisYear - 15} />
          <MonthSelect value={data.birthMonth} onChange={(v) => update({ birthMonth: v })} />
          <select className={inputCls} value={data.birthDay} onChange={(e) => update({ birthDay: e.target.value })}>
            <option value="">日</option>
            {days.map((d) => <option key={d} value={d}>{d}日</option>)}
          </select>
        </div>
      </Field>
      {age !== null && (
        <p className="rounded-xl bg-navy/5 px-4 py-3 text-sm text-navy">満 <span className="text-lg font-bold">{age}</span> 歳（履歴書に自動で入ります）</p>
      )}
      <Field label="性別">
        <div className="flex flex-wrap gap-2">
          <Chip active={data.gender === 'male'} onClick={() => update({ gender: 'male' })}>男性</Chip>
          <Chip active={data.gender === 'female'} onClick={() => update({ gender: 'female' })}>女性</Chip>
          <Chip active={data.gender === 'none'} onClick={() => update({ gender: 'none' })}>選択しない</Chip>
        </div>
      </Field>
    </div>
  )
}
