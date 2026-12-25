import {
  Baby,
  BadgePercent,
  Bike,
  Dumbbell,
  GraduationCap,
  HeartPulse,
  Laptop,
  MonitorSmartphone,
  PiggyBank,
  Plane,
  Sprout,
  Umbrella,
  Utensils,
} from 'lucide-react';
import { cn } from '@/lib/cn.js';

const KINDS = {
  health: { icon: HeartPulse, label: 'Health' },
  time: { icon: Umbrella, label: 'Time off' },
  money: { icon: PiggyBank, label: 'Savings' },
  equity: { icon: Sprout, label: 'Ownership' },
  family: { icon: Baby, label: 'Family' },
  learning: { icon: GraduationCap, label: 'Learning' },
  remote: { icon: Laptop, label: 'Where you work' },
  equipment: { icon: MonitorSmartphone, label: 'Equipment' },
  commute: { icon: Bike, label: 'Getting there' },
  food: { icon: Utensils, label: 'Food' },
  wellness: { icon: Dumbbell, label: 'Wellbeing' },
  travel: { icon: Plane, label: 'Travel' },
  discount: { icon: BadgePercent, label: 'Discounts' },
};

/** `benefits` is a list of [kind, text]. */
export default function Benefits({ benefits, className }) {
  return (
    <ul className={cn('grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2', className)}>
      {benefits.map(([kind, text]) => {
        const { icon: Icon, label } = KINDS[kind];
        return (
          <li key={text} className="flex gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric-50 text-electric-600">
              <Icon className="size-5.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-navy-900">{label}</p>
              <p className="text-[0.9375rem]">{text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
