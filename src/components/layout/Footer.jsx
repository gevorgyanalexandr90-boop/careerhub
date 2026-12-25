import { Link } from 'react-router';
import Logo from '@/components/brand/Logo.jsx';
import { jobsPath } from '@/lib/search.js';

const COLUMNS = [
  {
    title: 'Find work',
    links: [
      { to: '/jobs', label: 'All jobs' },
      { to: jobsPath({ type: ['Remote'] }), label: 'Remote jobs' },
      { to: jobsPath({ type: ['Part-time'] }), label: 'Part-time jobs' },
      { to: jobsPath({ type: ['Internship'] }), label: 'Internships' },
      { to: jobsPath({ level: ['Entry level'] }), label: 'Entry-level jobs' },
    ],
  },
  {
    title: 'Fields',
    links: [
      { to: jobsPath({ category: ['engineering'] }), label: 'Engineering' },
      { to: jobsPath({ category: ['design'] }), label: 'Design' },
      { to: jobsPath({ category: ['healthcare'] }), label: 'Healthcare' },
      { to: jobsPath({ category: ['operations'] }), label: 'Operations' },
      { to: jobsPath({ category: ['data'] }), label: 'Data & AI' },
    ],
  },
  {
    title: 'Your account',
    links: [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/saved', label: 'Saved jobs' },
      { to: '/applications', label: 'My applications' },
      { to: '/profile', label: 'Profile' },
    ],
  },
  {
    title: 'CareerHub',
    links: [
      { to: '/about', label: 'About' },
      { to: '/companies', label: 'Companies' },
      { to: '/advice', label: 'Career advice' },
      { to: '/about#contact', label: 'Contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-200">
      <div className="shell grid gap-x-8 gap-y-12 pt-16 pb-12 md:grid-cols-[1.3fr_2.7fr] lg:gap-x-16">
        <div>
          <Link to="/" className="inline-block rounded-lg" aria-label="CareerHub home">
            <Logo tone="white" />
          </Link>
          <p className="mt-5 max-w-72 text-[0.9375rem]">
            Open jobs with the pay shown up front, and one place to keep track of the ones you apply for.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h2 className="text-[0.9375rem] font-semibold text-white">{column.title}</h2>
              <ul className="mt-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="inline-flex min-h-9 items-center rounded-sm py-1 text-[0.9375rem] transition-colors hover:text-white hover:underline pointer-coarse:min-h-11">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="shell">
        <div className="flex flex-col gap-x-8 gap-y-3 border-t border-white/12 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} CareerHub. Demo site: companies, jobs and figures are sample data.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="rounded-sm py-1 hover:text-white hover:underline">
              Privacy
            </Link>
            <Link to="/terms" className="rounded-sm py-1 hover:text-white hover:underline">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
