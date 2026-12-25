import { useRef, useState } from 'react';
import { CircleCheck } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import { TextArea, TextField } from '@/components/ui/Field.jsx';
import Select from '@/components/ui/Select.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useDraft } from '@/hooks/useDraft.js';
import { readStore, writeStore } from '@/lib/storage.js';
import { focusFirstError, isEmail } from '@/lib/validation.js';

const TOPICS = [
  { value: 'job', label: 'A question about a job' },
  { value: 'account', label: 'Help with my account' },
  { value: 'company', label: 'List my company' },
  { value: 'other', label: 'Something else' },
];

export default function ContactForm() {
  const { user } = useAuth();
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [sentBy, setSentBy] = useState('');
  const { values, update, clear } = useDraft('contact', { name: user?.name ?? '', email: user?.email ?? '', topic: 'job', message: '' });

  const set = (field) => (event) => {
    update({ [field]: event.target.value });
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = {};
    if (!values.name.trim()) found.name = 'Enter your name.';
    if (!isEmail(values.email)) found.email = 'Enter an email address like name@example.com.';
    if (values.message.trim().length < 10) found.message = 'Write at least a sentence so we know how to help.';
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(formRef.current);
      return;
    }
    writeStore('messages', [...readStore('messages', []), { ...values, at: new Date().toISOString() }]);
    setSentBy(values.name.trim().split(' ')[0]);
    update({ message: '' });
    clear();
  };

  if (sentBy) {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-mist-200 bg-white p-6 shadow-card sm:p-8" role="status">
        <CircleCheck className="size-10 text-good-600" aria-hidden="true" />
        <p className="mt-4 text-xl font-bold tracking-[-0.02em] text-navy-900">Thank you, {sentBy}</p>
        <p className="mt-2">
          Your message is stored in this browser. This is a demo site without a mailbox, so it has not been sent to anyone.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSentBy('')}>
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="grid gap-5 rounded-2xl border border-mist-200 bg-white p-6 shadow-card sm:grid-cols-2 sm:p-8">
      <TextField id="contact-name" label="Name" autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} />
      <TextField id="contact-email" label="Email" type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} />
      <Select id="contact-topic" label="What is it about?" value={values.topic} options={TOPICS} onChange={(topic) => update({ topic })} className="sm:col-span-2" />
      <TextArea id="contact-message" label="Message" value={values.message} onChange={set('message')} error={errors.message} className="sm:col-span-2" />
      <Button type="submit" size="lg" className="sm:col-span-2 sm:justify-self-start">
        Send message
      </Button>
    </form>
  );
}
