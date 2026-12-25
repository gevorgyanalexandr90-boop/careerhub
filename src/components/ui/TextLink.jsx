import { Link } from 'react-router';
import { cn } from '@/lib/cn.js';

const STYLE =
  'rounded-sm font-semibold text-electric-600 underline decoration-electric-200 decoration-2 underline-offset-4 transition-colors hover:text-electric-700 hover:decoration-electric-500';

/** An underlined text link, or a button that looks like one. */
export default function TextLink({ to, className, children, ...props }) {
  if (to) {
    return (
      <Link to={to} className={cn(STYLE, className)} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={cn(STYLE, className)} {...props}>
      {children}
    </button>
  );
}
