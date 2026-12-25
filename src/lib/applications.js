// The four steps every application moves through, in order.
export const STAGES = [
  { id: 'submitted', label: 'Submitted' },
  { id: 'review', label: 'In review' },
  { id: 'interview', label: 'Interview' },
  { id: 'offer', label: 'Offer' },
];

export const STATUS = {
  submitted: { label: 'Submitted', text: 'Waiting for the company to open it', active: true },
  review: { label: 'In review', text: 'The hiring team is reading applications', active: true },
  interview: { label: 'Interview', text: 'The company wants to meet you', active: true },
  offer: { label: 'Offer', text: 'An offer is waiting for your answer', active: true },
  closed: { label: 'Not selected', text: 'The company went with someone else', active: false },
  withdrawn: { label: 'Withdrawn', text: 'You took this application back', active: false },
};

export const isActive = (application) => STATUS[application.status].active;

/** Furthest step reached, also for applications that have ended. */
export function reachedStage(application) {
  return Math.max(0, ...application.timeline.map((event) => STAGES.findIndex((stage) => stage.id === event.status)));
}

export const START_OPTIONS = [
  { value: 'now', label: 'Right away' },
  { value: 'two-weeks', label: 'In two weeks' },
  { value: 'one-month', label: 'In one month' },
  { value: 'later', label: 'In two months or later' },
];

export const startLabel = (value) => START_OPTIONS.find((option) => option.value === value)?.label ?? '';
