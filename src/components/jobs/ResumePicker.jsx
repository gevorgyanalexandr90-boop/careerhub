import { useId, useRef, useState } from 'react';
import { CircleAlert, FileText, RefreshCw, Trash2, Upload } from 'lucide-react';
import { checkResume, formatBytes, RESUME_TYPES } from '@/lib/validation.js';
import { cn } from '@/lib/cn.js';

/** Drop zone for a resume. Only the file's name and size are kept in this demo. */
export default function ResumePicker({ value, onChange, error, labelHidden = false }) {
  const id = useId();
  const inputRef = useRef(null);
  const [over, setOver] = useState(false);
  const [problem, setProblem] = useState('');
  const message = problem || error;

  const accept = (file) => {
    if (!file) return;
    const issue = checkResume(file);
    setProblem(issue);
    if (!issue) onChange({ name: file.name, size: file.size, addedAt: new Date().toISOString() });
  };

  return (
    <div>
      <p id={`${id}-label`} className={labelHidden ? 'sr-only' : 'mb-1.5 text-[0.9375rem] font-semibold text-navy-900'}>
        Resume
      </p>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={RESUME_TYPES.join(',')}
        aria-labelledby={`${id}-label`}
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => {
          accept(event.target.files[0]);
          event.target.value = '';
        }}
      />
      {value ? (
        <div className="flex items-center gap-2 rounded-xl border border-mist-300 bg-white p-3 sm:gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-electric-50 text-electric-600">
            <FileText className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-navy-900">{value.name}</p>
            <p className="text-sm text-mist-600">{formatBytes(value.size)}</p>
          </div>
          <button
            type="button"
            onClick={() => inputRef.current.click()}
            className="grid h-11 min-w-11 place-items-center rounded-lg text-[0.9375rem] font-semibold text-electric-600 hover:bg-electric-50 sm:px-3"
          >
            <RefreshCw className="size-4.5 sm:hidden" aria-hidden="true" />
            <span className="max-sm:sr-only">Replace</span>
          </button>
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label={`Remove ${value.name}`}
            className="grid size-11 place-items-center rounded-lg text-mist-500 hover:bg-bad-50 hover:text-bad-600"
          >
            <Trash2 className="size-4.5" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(event) => {
            event.preventDefault();
            setOver(false);
            accept(event.dataTransfer.files[0]);
          }}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? `${id}-note` : undefined}
          className={cn(
            'flex w-full flex-col items-center rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors',
            over ? 'border-electric-500 bg-electric-50' : message ? 'border-bad-600 bg-white' : 'border-mist-300 bg-mist-50 hover:border-electric-400 hover:bg-electric-50',
          )}
        >
          <Upload className="size-6 text-electric-600" aria-hidden="true" />
          <span className="mt-2 font-semibold text-navy-900">Choose a file or drop it here</span>
          <span className="mt-0.5 text-sm text-mist-600">PDF or Word, up to 5 MB</span>
        </button>
      )}
      {message && (
        <p id={`${id}-note`} className="mt-1.5 flex items-start gap-1.5 text-sm text-bad-600">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {message}
        </p>
      )}
    </div>
  );
}
