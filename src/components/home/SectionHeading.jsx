import TextLink from '@/components/ui/TextLink.jsx';
import { cn } from '@/lib/cn.js';

export default function SectionHeading({ title, children, link, className }) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-x-8 gap-y-3', className)}>
      <div className="max-w-xl">
        <h2 className="type-section">{title}</h2>
        {children && <p className="mt-2 text-lg text-mist-600">{children}</p>}
      </div>
      {link && <TextLink to={link.to}>{link.label}</TextLink>}
    </div>
  );
}
