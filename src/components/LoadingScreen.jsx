import { Loader2 } from 'lucide-react'

export default function LoadingScreen({ title, subtitle }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <Loader2 className="animate-spin text-indigo-600" size={32} />
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      {subtitle ? <p className="mt-2 max-w-md text-sm text-slate-500">{subtitle}</p> : null}
    </div>
  )
}
