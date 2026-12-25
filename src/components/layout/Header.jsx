import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Bookmark, Menu, X } from 'lucide-react';
import Logo from '@/components/brand/Logo.jsx';
import Button from '@/components/ui/Button.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useActivity } from '@/context/ActivityContext.jsx';
import { cn } from '@/lib/cn.js';
import AccountMenu from './AccountMenu.jsx';
import MobileMenu from './MobileMenu.jsx';
import { MAIN_LINKS } from './navigation.js';

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 4);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return scrolled;
}

export default function Header({ menuOpen, onMenuChange }) {
  const { user } = useAuth();
  const { saved } = useActivity();
  const scrolled = useScrolled();

  return (
    <header
      className={cn(
        'sticky top-0 z-40 bg-white transition-shadow duration-200',
        scrolled || menuOpen ? 'shadow-[0_1px_0_var(--color-mist-200),0_10px_24px_-18px_rgb(11_26_62/0.4)]' : 'shadow-[0_1px_0_var(--color-mist-200)]',
      )}
    >
      <div className="shell flex h-18 items-center gap-4">
        <Link to="/" className="-ml-1 rounded-lg p-1" aria-label="CareerHub home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="mx-auto hidden h-full items-stretch gap-1 lg:flex">
          {MAIN_LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'relative flex items-center rounded-lg px-3.5 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors',
                  'after:absolute after:inset-x-3.5 after:bottom-0 after:h-0.75 after:origin-left after:rounded-t-full after:bg-electric-600 after:transition-transform after:duration-250',
                  isActive ? 'text-navy-900 after:scale-x-100' : 'text-mist-600 after:scale-x-0 hover:text-navy-900',
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2 lg:ml-0">
          <Link
            to="/saved"
            aria-label={`Saved jobs, ${saved.length}`}
            title="Saved jobs"
            className="relative grid size-11 place-items-center rounded-full text-navy-900 transition-colors hover:bg-mist-100"
          >
            <Bookmark className="size-5" aria-hidden="true" />
            {saved.length > 0 && (
              <span className="absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-electric-600 px-1 text-[0.8125rem] leading-none font-bold text-white">
                {saved.length}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden sm:block">
              <AccountMenu />
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button to="/login" variant="ghost" className="px-4">
                Login
              </Button>
              <Button to="/register" variant="navy">
                Sign Up
              </Button>
            </div>
          )}

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => onMenuChange(!menuOpen)}
            className="grid size-11 place-items-center rounded-full text-navy-900 transition-colors hover:bg-mist-100 lg:hidden"
          >
            {menuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && <MobileMenu onClose={() => onMenuChange(false)} />}
    </header>
  );
}
