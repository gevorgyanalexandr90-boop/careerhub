import { useRef, useState } from 'react';
import { Navigate, useLocation } from 'react-router';
import { Lock, Mail } from 'lucide-react';
import AuthLayout, { DemoAccess } from '@/components/auth/AuthLayout.jsx';
import ResetPassword from '@/components/auth/ResetPassword.jsx';
import Button from '@/components/ui/Button.jsx';
import Checkbox from '@/components/ui/Checkbox.jsx';
import { TextField } from '@/components/ui/Field.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { readStore, removeStore, writeStore } from '@/lib/storage.js';
import { focusFirstError, isEmail } from '@/lib/validation.js';

export default function LoginPage() {
  useDocumentTitle('Login');
  const { user, login, loginDemo } = useAuth();
  const toast = useToast();
  const { state } = useLocation();
  const formRef = useRef(null);
  const [email, setEmail] = useState(() => readStore('last-email', ''));
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [resetting, setResetting] = useState(false);

  // Also runs right after a successful login.
  if (user) return <Navigate to={state?.from ?? '/dashboard'} replace />;

  const submit = async (event) => {
    event.preventDefault();
    const found = {};
    if (!isEmail(email)) found.email = 'Enter the email address of your account.';
    if (!password) found.password = 'Enter your password.';
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(formRef.current);
      return;
    }
    setBusy(true);
    const result = await login({ email, password });
    setBusy(false);
    if (!result.ok) {
      setErrors({ [result.field]: result.error });
      focusFirstError(formRef.current);
      return;
    }
    if (remember) writeStore('last-email', email.trim());
    else removeStore('last-email');
    toast({ title: 'Welcome back', text: 'You are logged in.' });
  };

  const openDemo = () => {
    loginDemo();
    toast({ title: 'You are in the demo account', text: 'Look around and change anything you like.' });
  };

  return (
    <AuthLayout title="Log in" intro={state?.from ? 'Log in to open that page.' : 'Pick up your job search where you left it.'}>
      <form ref={formRef} onSubmit={submit} noValidate className="grid gap-5">
        <TextField
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          icon={Mail}
          value={email}
          error={errors.email}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((current) => ({ ...current, email: undefined }));
          }}
        />
        <TextField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          icon={Lock}
          value={password}
          error={errors.password}
          onChange={(event) => {
            setPassword(event.target.value);
            setErrors((current) => ({ ...current, password: undefined }));
          }}
        />
        <div className="-my-1 flex flex-wrap items-center justify-between gap-x-4">
          <Checkbox checked={remember} onChange={setRemember}>
            Remember my email
          </Checkbox>
          <TextLink onClick={() => setResetting(true)} className="text-[0.9375rem]">
            Forgot password?
          </TextLink>
        </div>
        <Button type="submit" size="lg" loading={busy}>
          Login
        </Button>
      </form>
      <p className="mt-6">
        New here?{' '}
        <TextLink to="/register" state={state}>
          Create an account
        </TextLink>
      </p>
      <DemoAccess onClick={openDemo} />
      <p className="mt-5 text-sm text-mist-600">Demo site: accounts exist only in this browser. Please do not use a password from a real account.</p>
      <ResetPassword open={resetting} onClose={() => setResetting(false)} email={email} />
    </AuthLayout>
  );
}
