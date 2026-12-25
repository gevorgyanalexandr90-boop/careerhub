import { useRef, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import InterestPicker from '@/components/auth/InterestPicker.jsx';
import Button from '@/components/ui/Button.jsx';
import Checkbox from '@/components/ui/Checkbox.jsx';
import Combobox from '@/components/ui/Combobox.jsx';
import { TextArea, TextField } from '@/components/ui/Field.jsx';
import Modal from '@/components/ui/Modal.jsx';
import Select from '@/components/ui/Select.jsx';
import { JOB_TYPES } from '@/data/categories.js';
import { LOCATIONS } from '@/data/jobs/index.js';
import { formatMoney } from '@/lib/salary.js';
import { focusFirstError, isEmail, isPhone, isUrl } from '@/lib/validation.js';

const YEAR = new Date().getFullYear();
const MONTHS = Array.from({ length: 12 }, (_, index) => ({
  value: String(index + 1).padStart(2, '0'),
  label: new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(2024, index, 1)),
}));
const YEARS = Array.from({ length: 50 }, (_, index) => ({ value: String(YEAR - index), label: String(YEAR - index) }));

/** Shared frame: a dialog with a form, Cancel and Save. */
function FormModal({ title, onClose, onSave, validate, children, saveLabel = 'Save changes', extra, size }) {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  return (
    <Modal
      open
      onClose={onClose}
      title={title}
      size={size}
      footer={(close) => (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>{extra?.(close)}</div>
          <div className="ml-auto flex gap-2.5">
            <Button variant="ghost" onClick={() => close()}>
              Cancel
            </Button>
            <Button type="submit" form="profile-form">
              {saveLabel}
            </Button>
          </div>
        </div>
      )}
    >
      {(close) => (
        <form
          ref={formRef}
          id="profile-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            const found = Object.fromEntries(Object.entries(validate?.() ?? {}).filter(([, message]) => message));
            setErrors(found);
            if (Object.keys(found).length > 0) focusFirstError(formRef.current);
            else close(onSave);
          }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {children(errors)}
        </form>
      )}
    </Modal>
  );
}

const useFields = (initial) => {
  const [values, setValues] = useState(initial);
  const set = (changes) => setValues((current) => ({ ...current, ...changes }));
  const bind = (field) => ({ value: values[field], onChange: (event) => set({ [field]: event.target.value }) });
  return { values, set, bind };
};

export function BasicsForm({ user, onClose, onSave }) {
  const { values, bind } = useFields({
    name: user.name,
    headline: user.headline,
    location: user.location,
    phone: user.phone,
    contactEmail: user.email,
    website: user.website,
    about: user.about,
  });
  return (
    <FormModal
      title="Edit your details"
      onClose={onClose}
      onSave={() => {
        const { contactEmail, ...rest } = values;
        onSave({ ...rest, email: contactEmail.trim() });
      }}
      validate={() => ({
        name: values.name.trim().length < 2 && 'Enter your full name.',
        contactEmail: !isEmail(values.contactEmail) && 'Enter an email address like name@example.com.',
        phone: values.phone && !isPhone(values.phone) && 'Enter a phone number with at least 7 digits.',
        website: values.website && !isUrl(values.website) && 'Enter an address like portfolio.com.',
      })}
    >
      {(errors) => (
        <>
          <TextField id="basics-name" label="Full name" autoComplete="name" error={errors.name} {...bind('name')} data-autofocus />
          <TextField id="basics-location" label="Location" autoComplete="address-level2" placeholder="City and state or country" {...bind('location')} />
          <TextField id="basics-headline" label="Headline" placeholder="What you do, in a few words" maxLength={90} className="sm:col-span-2" {...bind('headline')} />
          <TextField id="basics-email" label="Contact email" type="email" autoComplete="email" error={errors.contactEmail} {...bind('contactEmail')} />
          <TextField id="basics-phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone} {...bind('phone')} />
          <TextField id="basics-website" label="Website or portfolio" optional className="sm:col-span-2" error={errors.website} {...bind('website')} />
          <TextArea id="basics-about" label="About you" rows={5} hint="Three or four sentences. What you do, what you enjoy, what you want next." className="sm:col-span-2" {...bind('about')} />
        </>
      )}
    </FormModal>
  );
}

function MonthYear({ id, label, value, onChange }) {
  const [year, month] = value.split('-');
  return (
    <div className="grid grid-cols-[1.4fr_1fr] items-end gap-2">
      <Select id={`${id}-month`} label={label} value={month} options={MONTHS} onChange={(next) => onChange(`${year}-${next}`)} />
      <Select id={`${id}-year`} label={<span className="sr-only">{label}, year</span>} align="right" value={year} options={YEARS} onChange={(next) => onChange(`${next}-${month}`)} />
    </div>
  );
}

export function ExperienceForm({ item, onClose, onSave, onDelete }) {
  const { values, set, bind } = useFields(item ?? { role: '', company: '', from: `${YEAR - 1}-01`, to: '', text: '' });
  const current = values.to === '';
  return (
    <FormModal
      title={item ? 'Edit experience' : 'Add experience'}
      saveLabel={item ? 'Save changes' : 'Add experience'}
      onClose={onClose}
      onSave={() => onSave(values)}
      validate={() => ({
        role: !values.role.trim() && 'Enter your job title.',
        company: !values.company.trim() && 'Enter the company name.',
        to: values.to && values.to < values.from && 'The end date is before the start date.',
      })}
      extra={
        item &&
        ((close) => (
          <Button variant="danger-outline" onClick={() => close(onDelete)}>
            Delete
          </Button>
        ))
      }
    >
      {(errors) => (
        <>
          <TextField id="exp-role" label="Job title" error={errors.role} {...bind('role')} data-autofocus />
          <TextField id="exp-company" label="Company" error={errors.company} {...bind('company')} />
          <MonthYear id="exp-from" label="Started" value={values.from} onChange={(from) => set({ from })} />
          {current ? <div className="max-sm:hidden" /> : <MonthYear id="exp-to" label="Ended" value={values.to} onChange={(to) => set({ to })} />}
          <Checkbox checked={current} onChange={(checked) => set({ to: checked ? '' : `${YEAR}-01` })} className="sm:col-span-2">
            I work here now
          </Checkbox>
          {errors.to && <p className="text-sm text-bad-600 sm:col-span-2">{errors.to}</p>}
          <TextArea id="exp-text" label="What changed because you were there?" optional rows={4} className="sm:col-span-2" {...bind('text')} />
        </>
      )}
    </FormModal>
  );
}

export function EducationForm({ item, onClose, onSave, onDelete }) {
  const { values, set, bind } = useFields(item ?? { school: '', degree: '', from: String(YEAR - 6), to: String(YEAR - 2) });
  return (
    <FormModal
      title={item ? 'Edit education' : 'Add education'}
      saveLabel={item ? 'Save changes' : 'Add education'}
      onClose={onClose}
      onSave={() => onSave(values)}
      validate={() => ({
        school: !values.school.trim() && 'Enter the name of the school.',
        to: Number(values.to) < Number(values.from) && 'The end year is before the start year.',
      })}
      extra={
        item &&
        ((close) => (
          <Button variant="danger-outline" onClick={() => close(onDelete)}>
            Delete
          </Button>
        ))
      }
    >
      {(errors) => (
        <>
          <TextField id="edu-school" label="School" error={errors.school} className="sm:col-span-2" {...bind('school')} data-autofocus />
          <TextField id="edu-degree" label="Degree or course" optional className="sm:col-span-2" {...bind('degree')} />
          <Select id="edu-from" label="From" value={values.from} options={YEARS} onChange={(from) => set({ from })} />
          <Select id="edu-to" label="To" value={values.to} options={YEARS} onChange={(to) => set({ to })} />
          {errors.to && <p className="text-sm text-bad-600 sm:col-span-2">{errors.to}</p>}
        </>
      )}
    </FormModal>
  );
}

const SALARY_OPTIONS = [
  { value: 0, label: 'No minimum' },
  ...[40, 50, 60, 70, 80, 90, 100, 110, 120, 140, 160, 180, 200].map((thousands) => ({ value: thousands * 1000, label: `${formatMoney(thousands * 1000)} a year` })),
];

export function PreferencesForm({ preferences, onClose, onSave }) {
  const { values, set } = useFields(preferences);
  const [place, setPlace] = useState('');
  const toggleType = (type) => set({ types: values.types.includes(type) ? values.types.filter((item) => item !== type) : [...values.types, type] });
  const addPlace = (label) => {
    if (label && !values.locations.includes(label)) set({ locations: [...values.locations, label] });
    setPlace('');
  };
  const options = LOCATIONS.filter((name) => !values.locations.includes(name) && name.toLowerCase().includes(place.trim().toLowerCase())).map((label) => ({ label }));

  return (
    <FormModal title="Job preferences" size="lg" onClose={onClose} onSave={() => onSave(values)}>
      {() => (
        <>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-[0.9375rem] font-semibold text-navy-900">Fields</legend>
            <InterestPicker value={values.categories} onChange={(categories) => set({ categories })} className="sm:grid-cols-4" />
          </fieldset>
          <fieldset>
            <legend className="mb-1 text-[0.9375rem] font-semibold text-navy-900">Job type</legend>
            {JOB_TYPES.map((type) => (
              <Checkbox key={type} checked={values.types.includes(type)} onChange={() => toggleType(type)}>
                {type}
              </Checkbox>
            ))}
          </fieldset>
          <div className="grid content-start gap-5">
            <Select id="pref-salary" label="Lowest pay" value={values.minSalary} options={SALARY_OPTIONS} onChange={(minSalary) => set({ minSalary })} />
            <div>
              <Combobox
                id="pref-place"
                label="Places"
                placeholder="Add a city or remote"
                icon={MapPin}
                value={place}
                onChange={setPlace}
                onPick={(option) => option && addPlace(option.label)}
                onSubmit={() => options[0] && place.trim() && addPlace(options[0].label)}
                suggestions={options}
              />
              {values.locations.length > 0 && (
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {values.locations.map((name) => (
                    <li key={name}>
                      <button
                        type="button"
                        onClick={() => set({ locations: values.locations.filter((item) => item !== name) })}
                        aria-label={`Remove ${name}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-electric-50 pr-2.5 pl-3.5 text-[0.9375rem] font-semibold text-electric-700 hover:bg-electric-100"
                      >
                        {name}
                        <X className="size-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </FormModal>
  );
}
