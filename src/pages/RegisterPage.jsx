import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import { Lock, Mail, UserRound } from 'lucide-react';
import AuthLayout, { DemoAccess } from '@/components/auth/AuthLayout.jsx';
import InterestPicker from '@/components/auth/InterestPicker.jsx';
import Button from '@/components/ui/Button.jsx';
import Checkbox from '@/components/ui/Checkbox.jsx';
import { TextField } from '@/components/ui/Field.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { useDraft } from '@/hooks/useDraft.js';
import { passwordStrength } from '@/lib/password.js';
import { focusFirstError, isEmail } from '@/lib/validation.js';
import { cn } from '@/lib/cn.js';

const STRENGTH = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const STRENGTH_COLOR = ['', 'bg-bad-600', 'bg-[#d08a1d]', 'bg-electric-500', 'bg-good-600'];

function StrengthMeter({ password }) {
  const score = passwordStrength(password);
  return (
    <div className="-mt-2 flex items-center gap-3" aria-live="polite">
      <span className="grid flex-1 grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span key={step} className={cn('h-1.5 rounded-full transition-colors duration-200', step <= score ? STRENGTH_COLOR[score] : 'bg-mist-200')} />
        ))}
      </span>
      <span className="w-14 text-right text-sm font-medium text-mist-700">{STRENGTH[score]}</span>
    </div>
  );
}

/** Second step: a few fields of interest, so the dashboard has something to suggest. */
function Interests({ next }) {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [picked, setPicked] = useState([]);

  // The sign-up button sits low on the page, so start this step at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const finish = () => {
    updateProfile({ preferences: { ...user.preferences, categories: picked } });
    navigate(next, { replace: true });
  };

  return (
    <AuthLayout title={`Welcome, ${user.name.split(' ')[0]}`} intro="Switch on the lights in the fields you want to work in.">
      <InterestPicker value={picked} onChange={setPicked} />
      <div className="mt-6 flex items-center justify-between gap-4">
        <TextLink onClick={() => navigate(next, { replace: true })}>Skip for now</TextLink>
        <Button size="lg" onClick={finish} disabled={picked.length === 0}>
          {picked.length === 0 ? 'Pick at least one' : 'Show my jobs'}
        </Button>
      </div>
    </AuthLayout>
  );
}

export default function RegisterPage() {
  useDocumentTitle('Sign up');
  const { user, register, loginDemo } = useAuth();
  const toast = useToast();
  const { state } = useLocation();
  const formRef = useRef(null);
  const next = state?.from ?? '/dashboard';
  const [step, setStep] = useState('form');
  const { values, update, clear } = useDraft('register', { name: '', email: '' });
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});

  if (user && step === 'interests') return <Interests next={next} />;
  if (user && step === 'form') return <Navigate to={next} replace />;

  const set = (field) => (event) => {
    update({ [field]: event.target.value });
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = {};
    if (values.name.trim().length < 2) found.name = 'Enter your full name.';
    if (!isEmail(values.email)) found.email = 'Enter an email address like name@example.com.';
    if (password.length < 8) found.password = 'Use at least 8 characters.';
    if (!agreed) found.agreed = 'Please accept the terms to continue.';
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(formRef.current);
      return;
    }
    setStep('interests');
    const result = await register({ ...values, password });
    if (!result.ok) {
      setStep('form');
      setErrors({ [result.field]: result.error });
      focusFirstError(formRef.current);
      return;
    }
    clear();
    toast({ title: 'Account created', text: 'You are logged in.' });
  };

  const openDemo = () => {
    loginDemo();
    toast({ title: 'You are in the demo account', text: 'Look around and change anything you like.' });
  };

  return (
    <AuthLayout title="Create your account" intro="Free for job seekers. It takes about a minute.">
      <form ref={formRef} onSubmit={submit} noValidate className="grid gap-5">
        <TextField id="register-name" label="Full name" autoComplete="name" icon={UserRound} value={values.name} error={errors.name} onChange={set('name')} />
        <TextField id="register-email" label="Email" type="email" autoComplete="email" icon={Mail} value={values.email} error={errors.email} onChange={set('email')} />
        <TextField
          id="register-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          icon={Lock}
          hint={password ? undefined : 'At least 8 characters. A few random words work well.'}
          value={password}
          error={errors.password}
          onChange={(event) => {
            setPassword(event.target.value);
            setErrors((current) => ({ ...current, password: undefined }));
          }}
        />
        {password && <StrengthMeter password={password} />}
        <div>
          <Checkbox
            checked={agreed}
            aria-invalid={errors.agreed ? true : undefined}
            onChange={(checked) => {
              setAgreed(checked);
              setErrors((current) => ({ ...current, agreed: undefined }));
            }}
          >
            I accept the{' '}
            <Link to="/terms" className="font-semibold text-electric-600 underline underline-offset-2">
              terms
            </Link>{' '}
            and the{' '}
            <Link to="/privacy" className="font-semibold text-electric-600 underline underline-offset-2">
              privacy notes
            </Link>
          </Checkbox>
          {errors.agreed && <p className="mt-1 text-sm text-bad-600">{errors.agreed}</p>}
        </div>
        <Button type="submit" size="lg" loading={step === 'interests'}>
          Sign Up
        </Button>
      </form>
      <p className="mt-6">
        Already have an account?{' '}
        <TextLink to="/login" state={state}>
          Login
        </TextLink>
      </p>
      <DemoAccess onClick={openDemo} />
      <p className="mt-5 text-sm text-mist-600">Demo site: accounts exist only in this browser. Please do not use a password from a real account.</p>
    </AuthLayout>
  );
}
