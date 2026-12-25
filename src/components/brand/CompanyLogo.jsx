import { cn } from '@/lib/cn.js';
import { COMPANY_MARKS } from './companyMarks.jsx';

const SIZES = {
  xs: 'size-8 rounded-md',
  sm: 'size-10 rounded-lg',
  md: 'size-12 rounded-[0.625rem]',
  lg: 'size-14 rounded-xl',
  xl: 'size-20 rounded-2xl sm:size-24',
};

export default function CompanyLogo({ slug, name, size = 'md', className }) {
  const mark = COMPANY_MARKS[slug];
  if (!mark) return null;
  return (
    <span className={cn('block shrink-0 overflow-hidden ring-1 ring-navy-900/8', SIZES[size], className)}>
      <svg viewBox="0 0 48 48" className="block size-full" role={name ? 'img' : undefined} aria-label={name ? `${name} logo` : undefined} aria-hidden={name ? undefined : true}>
        <rect width="48" height="48" fill={mark.bg} />
        {mark.art}
      </svg>
    </span>
  );
}

/** The company's own mark at poster scale, cropped by its container. */
export function CompanyCover({ slug, className }) {
  const mark = COMPANY_MARKS[slug];
  if (!mark) return null;
  return (
    <div className={cn('relative overflow-hidden', className)} style={{ backgroundColor: mark.bg }} aria-hidden="true">
      <svg viewBox="0 0 48 48" className="absolute top-1/2 right-[6%] aspect-square h-[230%] w-auto -translate-y-1/2">
        {mark.art}
      </svg>
    </div>
  );
}
