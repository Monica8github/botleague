import type { CompetitionStatus } from '../../../types/competition'

type StatusBadgeProps = {
  status: CompetitionStatus
}

const statusClasses: Record<CompetitionStatus, string> = {
  Upcoming: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
  Live: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  Closed: 'border-white/15 bg-white/10 text-slate-300',
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${statusClasses[status]}`}>
      {status}
    </span>
  )
}

export default StatusBadge
