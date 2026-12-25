import { cn } from '@/lib/cn.js';

const SIZES = {
  sm: 'size-9 text-sm',
  md: 'size-11 text-base',
  lg: 'size-16 text-xl',
  xl: 'size-24 text-3xl',
};

const initials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .filter((_, index, all) => index === 0 || index === all.length - 1)
    .join('')
    .toUpperCase();

export default function Avatar({ name, photo, size = 'md', className }) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center overflow-hidden rounded-full bg-electric-600 font-bold text-white select-none font-stretch-[108%]',
        SIZES[size],
        className,
      )}
      aria-hidden="true"
    >
      {photo ? <img src={photo} alt="" className="size-full object-cover" /> : initials(name) || '?'}
    </span>
  );
}
