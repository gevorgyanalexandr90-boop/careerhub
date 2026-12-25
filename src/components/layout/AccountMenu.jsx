import { useCallback, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ChevronDown, LogOut } from 'lucide-react';
import Avatar from '@/components/ui/Avatar.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { useDismiss } from '@/hooks/useDismiss.js';
import { cn } from '@/lib/cn.js';
import { ACCOUNT_LINKS } from './navigation.js';

export default function AccountMenu() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(rootRef, open, close);

  const signOut = () => {
    close();
    navigate('/');
    logout();
    toast({ title: 'You are logged out', tone: 'info' });
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="account-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 rounded-full p-1 pr-2.5 transition-colors hover:bg-mist-100"
      >
        <Avatar name={user.name} photo={user.photo} size="sm" />
        <span className="sr-only">Account menu for {user.name}</span>
        <ChevronDown className={cn('size-4 text-mist-500 transition-transform duration-200', open && 'rotate-180')} aria-hidden="true" />
      </button>

      {open && (
        <div id="account-menu" className="absolute top-full right-0 z-40 mt-2 w-64 origin-top-right animate-pop-in rounded-2xl border border-mist-200 bg-white p-2 shadow-pop">
          <div className="px-3 pt-2 pb-3">
            <p className="truncate font-semibold text-navy-900">{user.name}</p>
            <p className="truncate text-sm text-mist-600">{user.email}</p>
          </div>
          <nav aria-label="Account" className="border-t border-mist-200 pt-2">
            {ACCOUNT_LINKS.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={close}
                className="flex h-11 items-center gap-3 rounded-lg px-3 text-[0.9375rem] font-medium text-navy-900 hover:bg-mist-100"
              >
                <Icon className="size-4.5 text-mist-500" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-2 border-t border-mist-200 pt-2">
            <button
              type="button"
              onClick={signOut}
              className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-[0.9375rem] font-medium text-navy-900 hover:bg-mist-100"
            >
              <LogOut className="size-4.5 text-mist-500" aria-hidden="true" />
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
