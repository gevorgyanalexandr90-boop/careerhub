import { cn } from '@/lib/cn.js';

const VARIANTS = {
  primary: 'bg-electric-600 text-white hover:bg-electric-700',
  navy: 'bg-navy-900 text-white hover:bg-navy-700',
  outline: 'border border-mist-300 bg-white text-navy-900 hover:border-navy-300 hover:bg-mist-50',
  soft: 'bg-electric-50 text-electric-700 hover:bg-electric-100',
  ghost: 'text-navy-900 hover:bg-mist-100',
  white: 'bg-white text-navy-900 hover:bg-electric-50',
  danger: 'bg-bad-600 text-white hover:bg-bad-700',
  'danger-outline': 'border border-mist-300 bg-white text-bad-600 hover:border-bad-600 hover:bg-bad-50',
};

const SIZES = {
  sm: 'h-9 rounded-lg px-3.5 text-sm pointer-coarse:h-11',
  md: 'h-11 rounded-[0.625rem] px-5 text-[0.9375rem]',
  lg: 'h-13 rounded-xl px-6 text-base',
};

export function buttonClasses({ variant = 'primary', size = 'md', className } = {}) {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap select-none',
    'transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]',
    'disabled:pointer-events-none disabled:opacity-55',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}
