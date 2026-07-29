import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  className?: string
  href?: string
  variant?: 'primary' | 'secondary'
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'>

const Button = ({
  children,
  className = '',
  href,
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonProps) => {
  const baseClasses =
    'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950'

  const variantClasses =
    variant === 'primary'
      ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300'
      : 'border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10'

  const sharedClasses = `${baseClasses} ${variantClasses} ${className}`.trim()

  if (href) {
    return (
      <a href={href} className={sharedClasses}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={sharedClasses} {...props}>
      {children}
    </button>
  )
}

export default Button
