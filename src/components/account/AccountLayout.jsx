import { useEffect, useRef, ViewTransition } from 'react';
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { LogOut } from 'lucide-react';
import Avatar from '@/components/ui/Avatar.jsx';
import { ACCOUNT_LINKS } from '@/components/layout/navigation.js';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { cn } from '@/lib/cn.js';

/** Sends visitors to the login page and back again afterward. */
export function RequireAuth({ children }) {
  const { user } = useAuth();
  const { pathname, search } = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: `${pathname}${search}` }} />;
  return children;
}

/** Side navigation on large screens, a row of tabs on small ones. */
export default function AccountLayout() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const tabsRef = useRef(null);

  // On phones the last tabs start out of view, so bring the current one in.
  useEffect(() => {
    const row = tabsRef.current;
    const current = row?.querySelector('[aria-current="page"]');
    if (current) row.scrollLeft = current.offsetLeft - (row.clientWidth - current.offsetWidth) / 2;
  }, [pathname]);

  if (!user) {
    return (
      <div className="bg-mist-100">
        <div className="shell min-h-[60dvh] pt-9 pb-20 sm:pt-12">
          <Outlet />
        </div>
      </div>
    );
  }

  const signOut = () => {
    navigate('/');
    logout();
    toast({ title: 'You are logged out', tone: 'info' });
  };

  return (
    <div className="bg-mist-100">
      <nav ref={tabsRef} aria-label="Account" className="scroll-row sticky top-18 z-20 border-b border-mist-200 bg-white lg:hidden">
        <ul className="shell flex gap-1">
          {ACCOUNT_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  cn('block border-b-3 px-3 py-3.5 text-[0.9375rem] font-semibold whitespace-nowrap', isActive ? 'border-electric-600 text-navy-900' : 'border-transparent text-mist-600')
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell grid grid-cols-1 gap-x-10 pt-8 pb-20 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:pt-12 xl:gap-x-14">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <div className="flex items-center gap-3 pb-5">
              <Avatar name={user.name} photo={user.photo} />
              <div className="min-w-0">
                <p className="truncate font-bold text-navy-900">{user.name}</p>
                <p className="truncate text-sm text-mist-600">{user.location || user.email}</p>
              </div>
            </div>
            <nav aria-label="Account">
              <ul className="grid gap-1">
                {ACCOUNT_LINKS.map(({ to, label, icon: Icon }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      className={({ isActive }) =>
                        cn(
                          'flex h-11 items-center gap-3 rounded-[0.625rem] px-3.5 text-[0.9375rem] font-semibold transition-colors',
                          isActive ? 'bg-navy-900 text-white' : 'text-navy-900 hover:bg-mist-200',
                        )
                      }
                    >
                      <Icon className="size-4.5 shrink-0 opacity-80" aria-hidden="true" />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <button type="button" onClick={signOut} className="mt-1 flex h-11 w-full items-center gap-3 rounded-[0.625rem] px-3.5 text-[0.9375rem] font-semibold text-mist-600 transition-colors hover:bg-mist-200 hover:text-navy-900">
              <LogOut className="size-4.5 shrink-0" aria-hidden="true" />
              Log out
            </button>
          </div>
        </aside>
        <ViewTransition key={pathname} enter="page-in" exit="page-out" default="none">
          <div className="min-h-[60dvh] min-w-0">
            <Outlet />
          </div>
        </ViewTransition>
      </div>
    </div>
  );
}
