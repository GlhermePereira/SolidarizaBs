import clsx from 'clsx'
const variants = { primary: 'bg-[#4C8BF5] text-white hover:bg-[#3B7AE4] shadow-md shadow-blue-200', danger: 'bg-red-500 text-white hover:bg-red-600', success: 'bg-emerald-500 text-white hover:bg-emerald-600', ghost: 'bg-transparent text-gray-600 hover:bg-gray-100', outline: 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300' }
const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-5 py-2.5 text-sm', lg: 'px-8 py-3.5 text-sm' }
export default function Button({ children, variant = 'primary', size = 'md', loading, disabled, className, ...props }) {
  return <button disabled={disabled || loading} className={clsx('font-bold rounded-xl transition-all inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed', variants[variant], sizes[size], className)} {...props}>{loading && <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />}{children}</button>
}
