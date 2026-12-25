import { cn } from '@/lib/cn.js';

// Seven lit windows make an H. The centre one is the hub.
export function LogoMark({ className, tone = 'navy' }) {
  const windows = tone === 'white' ? '#ffffff' : '#0b1a3e';
  const hub = tone === 'white' ? '#5285ff' : '#1450f5';
  return (
    <svg viewBox="0 0 28 28" className={cn('block size-7', className)} aria-hidden="true">
      <g fill={windows}>
        <rect x="1" y="1" width="7.600" height="7.600" rx="2" />
        <rect x="1" y="10.200" width="7.600" height="7.600" rx="2" />
        <rect x="1" y="19.400" width="7.600" height="7.600" rx="2" />
        <rect x="19.400" y="1" width="7.600" height="7.600" rx="2" />
        <rect x="19.400" y="10.200" width="7.600" height="7.600" rx="2" />
        <rect x="19.400" y="19.400" width="7.600" height="7.600" rx="2" />
      </g>
      <rect x="10.200" y="10.200" width="7.600" height="7.600" rx="2" fill={hub} />
    </svg>
  );
}

export default function Logo({ tone = 'navy', className }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark tone={tone} />
      <span
        className={cn(
          'text-[1.3125rem] leading-none font-bold tracking-[-0.025em] font-stretch-[108%]',
          tone === 'white' ? 'text-white' : 'text-navy-900',
        )}
      >
        CareerHub
      </span>
    </span>
  );
}
