/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo } from 'react';
import { useStoredState } from '@/hooks/useStoredState.js';
import { activityKey, adoptGuestActivity } from '@/lib/activity.js';
import { createSalt, hashPassword } from '@/lib/password.js';
import { readStore, removeStore, writeStore } from '@/lib/storage.js';
import { createDemoActivity, createDemoProfile, DEMO_EMAIL } from '@/data/demoAccount.js';

const AuthContext = createContext(null);

const NO_ACCOUNTS = {};

const newProfile = (name, email) => ({
  name,
  email,
  phone: '',
  location: '',
  headline: '',
  about: '',
  website: '',
  photo: '',
  openToWork: true,
  skills: [],
  experience: [],
  education: [],
  resume: null,
  preferences: { categories: [], types: [], locations: [], minSalary: 0 },
});

const toId = (email) => email.trim().toLowerCase();

export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useStoredState('accounts', NO_ACCOUNTS);
  const [session, setSession] = useStoredState('session', null);
  const user = session ? (accounts[session]?.profile ?? null) : null;

  const startSession = useCallback(
    (id) => {
      adoptGuestActivity(id);
      setSession(id);
    },
    [setSession],
  );

  const register = useCallback(
    async ({ name, email, password }) => {
      const id = toId(email);
      if (accounts[id] || id === DEMO_EMAIL) return { ok: false, field: 'email', error: 'An account with this email already exists. Log in instead.' };
      const salt = createSalt();
      const hash = await hashPassword(password, salt);
      setAccounts((all) => ({ ...all, [id]: { salt, hash, profile: newProfile(name.trim(), email.trim()) } }));
      startSession(id);
      return { ok: true };
    },
    [accounts, setAccounts, startSession],
  );

  const login = useCallback(
    async ({ email, password }) => {
      const id = toId(email);
      const account = accounts[id];
      if (!account?.hash) return { ok: false, field: 'email', error: 'There is no account with this email in this browser yet.' };
      const hash = await hashPassword(password, account.salt);
      if (hash !== account.hash) return { ok: false, field: 'password', error: 'That password does not match this account.' };
      startSession(id);
      return { ok: true };
    },
    [accounts, startSession],
  );

  const resetPassword = useCallback(
    async ({ email, password }) => {
      const id = toId(email);
      if (!accounts[id]?.hash) return { ok: false, field: 'email', error: 'There is no account with this email in this browser yet.' };
      const salt = createSalt();
      const hash = await hashPassword(password, salt);
      setAccounts((all) => ({ ...all, [id]: { ...all[id], salt, hash } }));
      return { ok: true };
    },
    [accounts, setAccounts],
  );

  /** Signs in with the sample account, creating it on first use. */
  const loginDemo = useCallback(() => {
    if (!accounts[DEMO_EMAIL]) {
      setAccounts((all) => ({ ...all, [DEMO_EMAIL]: { profile: createDemoProfile() } }));
      writeStore(activityKey(DEMO_EMAIL), createDemoActivity());
    }
    startSession(DEMO_EMAIL);
  }, [accounts, setAccounts, startSession]);

  const logout = useCallback(() => setSession(null), [setSession]);

  const updateProfile = useCallback(
    (changes) => {
      const id = readStore('session', null);
      if (!id) return;
      setAccounts((all) => ({ ...all, [id]: { ...all[id], profile: { ...all[id].profile, ...changes } } }));
    },
    [setAccounts],
  );

  const deleteAccount = useCallback(() => {
    if (!session) return;
    removeStore(activityKey(session));
    setAccounts((all) => Object.fromEntries(Object.entries(all).filter(([id]) => id !== session)));
    setSession(null);
  }, [session, setAccounts, setSession]);

  const value = useMemo(
    () => ({
      user,
      userId: user ? session : null,
      isDemo: session === DEMO_EMAIL,
      register,
      login,
      resetPassword,
      loginDemo,
      logout,
      updateProfile,
      deleteAccount,
    }),
    [user, session, register, login, resetPassword, loginDemo, logout, updateProfile, deleteAccount],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export const useAuth = () => useContext(AuthContext);
