import { useMemo, useState } from 'react';
import { Plus, X } from 'lucide-react';
import Button from '@/components/ui/Button.jsx';
import Combobox from '@/components/ui/Combobox.jsx';
import { JOBS } from '@/data/jobs/index.js';

const DEMAND = JOBS.reduce((counts, job) => {
  for (const skill of job.skills) counts.set(skill, (counts.get(skill) ?? 0) + 1);
  return counts;
}, new Map());
const KNOWN = [...DEMAND.keys()].sort((a, b) => DEMAND.get(b) - DEMAND.get(a) || a.localeCompare(b));

/** Skill tags with an input. Suggestions come from the skills open jobs ask for. */
export default function SkillsEditor({ skills, onChange }) {
  const [text, setText] = useState('');

  const suggestions = useMemo(() => {
    const needle = text.trim().toLowerCase();
    if (!needle) return [];
    return KNOWN.filter((skill) => skill.toLowerCase().includes(needle) && !skills.includes(skill))
      .slice(0, 6)
      .map((label) => ({ label, hint: `${DEMAND.get(label)} open ${DEMAND.get(label) === 1 ? 'job' : 'jobs'}` }));
  }, [text, skills]);

  const add = (value) => {
    const skill = value.trim();
    const known = KNOWN.find((item) => item.toLowerCase() === skill.toLowerCase()) ?? skill;
    if (skill && !skills.some((item) => item.toLowerCase() === skill.toLowerCase())) onChange([...skills, known]);
    setText('');
  };

  return (
    <div>
      {skills.length > 0 ? (
        <ul className="mb-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill} className="inline-flex h-10 animate-pop-in items-center rounded-lg bg-mist-100 pl-3.5 text-[0.9375rem] font-medium text-navy-900">
              {skill}
              <button
                type="button"
                onClick={() => onChange(skills.filter((item) => item !== skill))}
                aria-label={`Remove ${skill}`}
                className="ml-0.5 grid size-10 place-items-center rounded-lg text-mist-500 hover:bg-mist-200 hover:text-navy-900"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-4 text-[0.9375rem]">Skills decide which jobs we pick for you. Add at least five.</p>
      )}
      <div className="flex max-w-md gap-2.5">
        <Combobox
          id="skill-input"
          label="Add a skill"
          labelHidden
          placeholder="Add a skill"
          value={text}
          onChange={setText}
          onPick={(item) => item && add(item.label)}
          onSubmit={() => add(text)}
          suggestions={suggestions}
          className="min-w-0 flex-1"
        />
        <Button variant="outline" onClick={() => add(text)} disabled={!text.trim()} className="h-12">
          <Plus className="size-4.5" aria-hidden="true" />
          Add
        </Button>
      </div>
    </div>
  );
}
