import { useState } from 'react'
import { MapPin, CheckCircle2 } from 'lucide-react'
import { mockJobsFor } from '../../data/masters'

export function MockJobs({ jobTypes }: { jobTypes: string[] }) {
  const [applied, setApplied] = useState<string[]>([])
  const jobs = mockJobsFor(jobTypes)
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold text-navy">この履歴書で今すぐ応募できる求人（CIC職人ジョブ モック3件）</p>
      {jobs.map((j) => {
        const done = applied.includes(j.id)
        return (
          <div key={j.id} className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-xs text-gray-500">{j.company}</p>
            <p className="mt-0.5 font-bold text-navy">{j.title}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-gray-600"><MapPin className="size-3.5" />{j.area}</p>
            <p className="mt-1 text-sm font-bold text-brand">{j.wage}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {j.tags.map((t) => <span key={t} className="rounded bg-orange-50 px-2 py-0.5 text-[11px] text-brand">{t}</span>)}
            </div>
            <button
              type="button" disabled={done} onClick={() => setApplied((a) => [...a, j.id])}
              className={`mt-3 flex min-h-12 w-full items-center justify-center gap-1.5 rounded-xl text-sm font-bold ${done ? 'bg-gray-100 text-gray-500' : 'bg-navy text-white'}`}
            >
              {done ? <><CheckCircle2 className="size-4" /> 応募しました（デモ）</> : 'この履歴書でワンタップ応募'}
            </button>
          </div>
        )
      })}
      <p className="text-[11px] text-gray-400">※求人はすべて架空です。実際の応募は送信されません。</p>
    </div>
  )
}
