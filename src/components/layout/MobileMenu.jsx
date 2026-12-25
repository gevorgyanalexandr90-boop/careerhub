import { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { ChevronRight, LogOut } from 'lucide-react';
import Avatar from '@/components/ui/Avatar.jsx';
import Button from '@/components/ui/Button.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { useMediaQuery } from '@/hooks/useMediaQuery.js';
import { cn } from '@/lib/cn.js';
import { ACCOUNT_LINKS, MAIN_LINKS } from './navigation.js';

/** Full-height menu for phones and tablets, below the header bar. */
export default function MobileMenu({ onClose }) {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const desktop = useMediaQuery('(width >= 64rem)');

  useEffect(() => {
    if (desktop) onClose();
  }, [desktop, onClose]);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const signOut = () => {
    onClose();
    navigate('/');
    logout();
    toast({ title: 'You are logged out', tone: 'info' });
  };

  return (
    <div
      id="mobile-menu"
      className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] animate-fade-in overflow-y-auto overscroll-contain bg-white lg:hidden"
    >
      <div className="shell flex min-h-full flex-col pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <nav aria-label="Main">
          {MAIN_LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex h-15 items-center justify-between border-b border-mist-200 text-xl font-bold tracking-[-0.015em] font-stretch-[106%]',
                  isActive ? 'text-electric-600' : 'text-navy-900',
                )
              }
            >
              {label}
              <ChevronRight className="size-5 text-mist-400" aria-hidden="true" />
            </NavLink>
          ))}
        </nav>

        {user ? (
          <div className="mt-6">
            <div className="flex items-center gap-3">
              <Avatar name={user.name} photo={user.photo} />
              <div className="min-w-0">
                <p className="truncate font-semibold text-navy-900">{user.name}</p>
                <p className="truncate text-sm text-mist-600">{user.email}</p>
              </div>
            </div>
            <nav aria-label="Account" className="mt-4 grid grid-cols-2 gap-2">
              {ACCOUNT_LINKS.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'flex h-12 items-center gap-2.5 rounded-xl border px-3.5 text-[0.9375rem] font-semibold',
                      isActive ? 'border-electric-600 bg-electric-50 text-electric-700' : 'border-mist-200 text-navy-900',
                    )
                  }
                >
                  <Icon className="size-4.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </NavLink>
              ))}
            </nav>
            <Button variant="ghost" onClick={signOut} className="mt-3 w-full">
              <LogOut className="size-4.5" aria-hidden="true" />
              Log out
            </Button>
          </div>
        ) : (
          <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
            <Button to="/login" variant="outline" size="lg" onClick={onClose}>
              Login
            </Button>
            <Button to="/register" variant="navy" size="lg" onClick={onClose}>
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
