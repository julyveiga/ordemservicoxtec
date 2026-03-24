import { cn } from '../../lib/utils'

type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none ring-sky-500 focus:ring-2',
        className,
      )}
      {...props}
    />
  )
}
