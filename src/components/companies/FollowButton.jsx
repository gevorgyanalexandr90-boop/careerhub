import { Check, Plus } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';

export default function FollowButton({ company, size, className }) {
  const { following, toggleFollow } = useActivity();
  const active = following.includes(company.slug);
  return (
    <Button variant={active ? 'outline' : 'navy'} size={size} aria-pressed={active} onClick={() => toggleFollow(company)} className={className}>
      {active ? <Check className="size-4.5 text-good-600" aria-hidden="true" /> : <Plus className="size-4.5" aria-hidden="true" />}
      {active ? 'Following' : 'Follow'}
    </Button>
  );
}
