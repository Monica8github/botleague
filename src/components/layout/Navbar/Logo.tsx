import { Sparkles } from 'lucide-react'

const Logo = () => {
  return (
    <a
      href="#top"
      className="flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
        <Sparkles className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="text-lg font-semibold uppercase tracking-[0.28em] text-white">
        BotLeague
      </span>
    </a>
  )
}

export default Logo
