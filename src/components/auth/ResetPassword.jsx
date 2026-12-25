import { useRef, useState } from 'react';
import Button from '@/components/ui/Button.jsx';
import { TextField } from '@/components/ui/Field.jsx';
import Modal from '@/components/ui/Modal.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { focusFirstError, isEmail } from '@/lib/validation.js';

function ResetForm({ initialEmail, close }) {
  const { resetPassword } = useAuth();
  const toast = useToast();
  const formRef = useRef(null);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const submit = async (event) => {
    event.preventDefault();
    const found = {};
    if (!isEmail(email)) found.email = 'Enter the email address of your account.';
    if (password.length < 8) found.password = 'Use at least 8 characters.';
    if (Object.keys(found).length === 0) {
      const result = await resetPassword({ email, password });
      if (result.ok) {
        close(() => toast({ title: 'New password saved', text: 'You can log in with it now.' }));
        return;
      }
      found[result.field] = result.error;
    }
    setErrors(found);
    focusFirstError(formRef.current);
  };

  return (
    <form ref={formRef} id="reset-form" onSubmit={submit} noValidate className="grid gap-5">
      <TextField id="reset-email" label="Email" type="email" autoComplete="email" value={email} error={errors.email} onChange={(event) => setEmail(event.target.value)} data-autofocus />
      <TextField id="reset-password" label="New password" type="password" autoComplete="new-password" hint="At least 8 characters." value={password} error={errors.password} onChange={(event) => setPassword(event.target.value)} />
    </form>
  );
}

export default function ResetPassword({ open, onClose, email }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title="Set a new password"
      description="A live site would email you a link. Here the account is stored in this browser, so you can change the password directly."
      footer={(close) => (
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => close()}>
            Cancel
          </Button>
          <Button type="submit" form="reset-form">
            Save password
          </Button>
        </div>
      )}
    >
      {(close) => <ResetForm initialEmail={email} close={close} />}
    </Modal>
  );
}
