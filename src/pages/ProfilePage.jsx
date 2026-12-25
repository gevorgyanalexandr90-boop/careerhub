import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Camera, Globe, Mail, MapPin, Pencil, Phone, Plus } from 'lucide-react';
import Panel from '@/components/account/Panel.jsx';
import { BasicsForm, EducationForm, ExperienceForm, PreferencesForm } from '@/components/account/ProfileForms.jsx';
import SkillsEditor from '@/components/account/SkillsEditor.jsx';
import ResumePicker from '@/components/jobs/ResumePicker.jsx';
import Avatar from '@/components/ui/Avatar.jsx';
import Button from '@/components/ui/Button.jsx';
import ConfirmDialog from '@/components/ui/ConfirmDialog.jsx';
import Switch from '@/components/ui/Switch.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useToast } from '@/context/ToastContext.jsx';
import { CATEGORY_BY_ID } from '@/data/categories.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { cityLabel } from '@/lib/places.js';
import { formatMonth, profileStrength, readPhoto } from '@/lib/profile.js';
import { formatMoney } from '@/lib/salary.js';
import { jobsPath, SALARY_MIN } from '@/lib/search.js';

const list = new Intl.ListFormat('en');
const createId = () => Math.random().toString(36).slice(2, 9);

function AddButton({ children, ...props }) {
  return (
    <Button variant="ghost" size="sm" className="-mr-2" {...props}>
      <Plus className="size-4.5" aria-hidden="true" />
      {children}
    </Button>
  );
}

function EditButton({ label, ...props }) {
  return (
    <button type="button" aria-label={label} className="grid size-11 shrink-0 place-items-center rounded-lg text-mist-500 transition-colors hover:bg-mist-100 hover:text-navy-900" {...props}>
      <Pencil className="size-4.5" aria-hidden="true" />
    </button>
  );
}

function Entry({ title, subtitle, dates, text, onEdit }) {
  return (
    <li className="relative flex gap-4 border-l-2 border-mist-200 pb-6 pl-6 last:pb-0">
      <span className="absolute top-1.5 -left-[7px] size-3 rounded-[3px] bg-electric-600 ring-4 ring-white" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <h3 className="leading-snug font-bold">{title}</h3>
        <p className="text-[0.9375rem] font-medium text-navy-700">{subtitle}</p>
        <p className="text-sm text-mist-600">{dates}</p>
        {text && <p className="mt-2 text-[0.9375rem]">{text}</p>}
      </div>
      <EditButton label={`Edit ${title}`} onClick={onEdit} />
    </li>
  );
}

function PreferenceRow({ term, children }) {
  return (
    <div className="grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[7rem_1fr]">
      <dt className="text-[0.9375rem] text-mist-600">{term}</dt>
      <dd className="font-medium text-navy-900">{children}</dd>
    </div>
  );
}

export default function ProfilePage() {
  useDocumentTitle('Profile');
  const { user, isDemo, updateProfile, deleteAccount } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const photoRef = useRef(null);
  const [editing, setEditing] = useState(null); // { form, item? }
  const [deleting, setDeleting] = useState(false);
  const { preferences } = user;

  const close = () => setEditing(null);
  const save = (changes, title = 'Profile updated') => {
    updateProfile(changes);
    toast({ title });
  };

  const saveItem = (key) => (values) => {
    const items = user[key];
    const next = values.id ? items.map((item) => (item.id === values.id ? values : item)) : [...items, { ...values, id: createId() }];
    next.sort((a, b) => (b.to || '9999').localeCompare(a.to || '9999') || b.from.localeCompare(a.from));
    save({ [key]: next });
  };

  const deleteItem = (key, item) => () => {
    const before = user[key];
    updateProfile({ [key]: before.filter((entry) => entry.id !== item.id) });
    toast({ title: 'Entry deleted', tone: 'info', action: { label: 'Undo', onClick: () => updateProfile({ [key]: before }) } });
  };

  const changePhoto = async (file) => {
    if (!file) return;
    try {
      save({ photo: await readPhoto(file) }, 'Photo updated');
    } catch {
      toast({ title: 'That picture could not be opened', text: 'Try a JPG or PNG file.', tone: 'error' });
    }
  };

  const contact = [
    [MapPin, user.location],
    [Mail, user.email],
    [Phone, user.phone],
    [Globe, user.website],
  ].filter(([, value]) => value);

  return (
    <div className="grid grid-cols-1 gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="type-page">Profile</h1>
        <p className="text-[0.9375rem]">
          <span className="font-bold text-navy-900">{profileStrength(user)}%</span> complete
        </p>
      </div>

      <Panel id="about">
        <div id="contact" className="flex flex-col gap-5 sm:flex-row sm:gap-7">
          <div id="photo" className="relative self-start">
            <Avatar name={user.name} photo={user.photo} size="xl" />
            <input
              ref={photoRef}
              id="profile-photo"
              type="file"
              accept="image/*"
              aria-label="Choose a profile photo"
              className="sr-only"
              tabIndex={-1}
              onChange={(event) => {
                changePhoto(event.target.files[0]);
                event.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => photoRef.current.click()}
              aria-label={user.photo ? 'Change photo' : 'Add a photo'}
              title={user.photo ? 'Change photo' : 'Add a photo'}
              className="absolute -right-2 -bottom-2 grid size-11 place-items-center rounded-full border border-mist-200 bg-white text-navy-900 shadow-card transition-colors hover:bg-mist-100"
            >
              <Camera className="size-5" aria-hidden="true" />
            </button>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-2xl leading-tight font-bold tracking-[-0.025em] font-stretch-[108%]">{user.name}</h2>
                {user.headline ? (
                  <p className="mt-1 text-lg text-navy-700">{user.headline}</p>
                ) : (
                  <TextLink onClick={() => setEditing({ form: 'basics' })} className="mt-1">
                    Add a headline
                  </TextLink>
                )}
              </div>
              <EditButton label="Edit your details" onClick={() => setEditing({ form: 'basics' })} />
            </div>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem]">
              {contact.map(([Icon, value]) => (
                <li key={value} className="flex min-w-0 items-center gap-2">
                  <Icon className="size-4 shrink-0 text-mist-500" aria-hidden="true" />
                  <span className="truncate">{value}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-2xl">
              {user.about || 'Write a few lines about what you do and what you want next. Employers read this before your resume.'}
            </p>
            <div className="mt-4 border-t border-mist-200 pt-3">
              <Switch
                checked={user.openToWork}
                onChange={(openToWork) => save({ openToWork }, openToWork ? 'Employers can see you are open to work' : 'Your search is private now')}
              >
                <span>
                  Open to work
                  <span className="block text-sm font-normal text-mist-600">{user.openToWork ? 'Shown to employers you apply to' : 'Hidden from employers'}</span>
                </span>
              </Switch>
            </div>
          </div>
        </div>
      </Panel>

      <Panel id="resume" title="Resume">
        <p className="-mt-2 mb-4 text-[0.9375rem]">Filled in for you when you apply. You can swap it for a single application.</p>
        <ResumePicker
          labelHidden
          value={user.resume}
          onChange={(resume) => save({ resume }, resume ? 'Resume updated' : 'Resume removed')}
        />
      </Panel>

      <Panel id="skills" title="Skills">
        <SkillsEditor skills={user.skills} onChange={(skills) => updateProfile({ skills })} />
      </Panel>

      <Panel id="experience" title="Experience" action={<AddButton onClick={() => setEditing({ form: 'experience' })}>Add experience</AddButton>}>
        {user.experience.length > 0 ? (
          <ol className="ml-1.5">
            {user.experience.map((item) => (
              <Entry
                key={item.id}
                title={item.role}
                subtitle={item.company}
                dates={`${formatMonth(item.from)} to ${formatMonth(item.to)}`}
                text={item.text}
                onEdit={() => setEditing({ form: 'experience', item })}
              />
            ))}
          </ol>
        ) : (
          <p className="text-[0.9375rem]">Add your most recent job first. Volunteer work and projects count too.</p>
        )}
      </Panel>

      <Panel id="education" title="Education" action={<AddButton onClick={() => setEditing({ form: 'education' })}>Add education</AddButton>}>
        {user.education.length > 0 ? (
          <ol className="ml-1.5">
            {user.education.map((item) => (
              <Entry key={item.id} title={item.school} subtitle={item.degree} dates={`${item.from} to ${item.to}`} onEdit={() => setEditing({ form: 'education', item })} />
            ))}
          </ol>
        ) : (
          <p className="text-[0.9375rem]">Schools, courses and certificates that matter for the jobs you want.</p>
        )}
      </Panel>

      <Panel
        id="preferences"
        title="Job preferences"
        action={
          <Button variant="ghost" size="sm" className="-mr-2" onClick={() => setEditing({ form: 'preferences' })}>
            <Pencil className="size-4" aria-hidden="true" />
            Edit
          </Button>
        }
      >
        <dl className="-my-3 divide-y divide-mist-200">
          <PreferenceRow term="Fields">{preferences.categories.map((id) => CATEGORY_BY_ID[id].name).join(', ') || 'Any field'}</PreferenceRow>
          <PreferenceRow term="Job type">{preferences.types.join(', ') || 'Any type'}</PreferenceRow>
          <PreferenceRow term="Places">{list.format(preferences.locations.map((place) => cityLabel({ location: place, remote: place.startsWith('Remote') }))) || 'Anywhere'}</PreferenceRow>
          <PreferenceRow term="Lowest pay">{preferences.minSalary ? `${formatMoney(preferences.minSalary)} a year` : 'No minimum'}</PreferenceRow>
        </dl>
        <TextLink
          to={jobsPath({ category: preferences.categories, type: preferences.types, salaryMin: preferences.minSalary || SALARY_MIN })}
          className="mt-6 inline-block"
        >
          See jobs that fit
        </TextLink>
      </Panel>

      <Panel title="Account">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-md text-[0.9375rem]">
            {isDemo ? 'Deleting the demo account resets it. Open it again from the login page for a fresh copy.' : 'Deleting your account removes your profile, saved jobs and applications from this browser.'}
          </p>
          <Button variant="danger-outline" onClick={() => setDeleting(true)}>
            {isDemo ? 'Reset demo account' : 'Delete account'}
          </Button>
        </div>
      </Panel>

      {editing?.form === 'basics' && <BasicsForm user={user} onClose={close} onSave={save} />}
      {editing?.form === 'experience' && (
        <ExperienceForm item={editing.item} onClose={close} onSave={saveItem('experience')} onDelete={editing.item && deleteItem('experience', editing.item)} />
      )}
      {editing?.form === 'education' && (
        <EducationForm item={editing.item} onClose={close} onSave={saveItem('education')} onDelete={editing.item && deleteItem('education', editing.item)} />
      )}
      {editing?.form === 'preferences' && <PreferencesForm preferences={preferences} onClose={close} onSave={(next) => save({ preferences: next }, 'Preferences updated')} />}

      <ConfirmDialog
        open={deleting}
        onClose={() => setDeleting(false)}
        onConfirm={() => {
          navigate('/');
          deleteAccount();
          toast({ title: isDemo ? 'Demo account reset' : 'Account deleted', tone: 'info' });
        }}
        title={isDemo ? 'Reset the demo account?' : 'Delete your account?'}
        description={
          isDemo
            ? 'Everything you changed in it is undone, and you are logged out.'
            : 'Your profile, saved jobs, applications and notes are removed from this browser. This cannot be undone.'
        }
        confirmLabel={isDemo ? 'Reset demo account' : 'Delete account'}
      />
    </div>
  );
}
