import { Bookmark, LayoutDashboard, Send, UserRound } from 'lucide-react';

export const MAIN_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/jobs', label: 'Find Jobs' },
  { to: '/companies', label: 'Companies' },
  { to: '/advice', label: 'Career Advice' },
  { to: '/about', label: 'About' },
];

export const ACCOUNT_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/applications', label: 'My applications', icon: Send },
  { to: '/saved', label: 'Saved jobs', icon: Bookmark },
  { to: '/profile', label: 'Profile', icon: UserRound },
];
