import { Link } from 'react-router';
import { LoaderCircle } from 'lucide-react';
import { buttonClasses } from './buttonClasses.js';

/** Renders a link when `to` is given and a button otherwise. */
export default function Button({ variant, size, className, to, loading = false, children, type = 'button', ...props }) {
  const classes = buttonClasses({ variant, size, className });
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={classes} disabled={loading || props.disabled} aria-busy={loading || undefined} {...props}>
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
