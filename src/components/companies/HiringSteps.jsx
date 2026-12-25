/** The hiring process, drawn as numbered floors because the order matters. */
export default function HiringSteps({ steps }) {
  return (
    <ol>
      {steps.map((step, index) => (
        <li key={step} className="relative flex gap-4 pb-5 last:pb-0">
          {index < steps.length - 1 && <span className="absolute top-9 bottom-0 left-4 w-0.5 -translate-x-1/2 bg-electric-200" aria-hidden="true" />}
          <span className="relative grid size-8 shrink-0 place-items-center rounded-lg bg-electric-600 text-[0.9375rem] font-bold text-white">{index + 1}</span>
          <p className="pt-1 text-navy-900">{step}</p>
        </li>
      ))}
    </ol>
  );
}
