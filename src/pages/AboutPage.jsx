import { Banknote, CalendarClock, ListChecks, Route } from 'lucide-react';
import ContactForm from '@/components/about/ContactForm.jsx';
import WindowScene from '@/components/illustration/WindowScene.jsx';
import Button from '@/components/ui/Button.jsx';
import Disclosure from '@/components/ui/Disclosure.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { CATEGORIES } from '@/data/categories.js';
import { FAQS } from '@/data/faqs.js';
import { STATS } from '@/data/stats.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';

const STEPS = [
  { title: 'Search', text: 'Type a job title, a skill or a company. Narrow it down by place, pay, type and field.' },
  { title: 'Save', text: 'Keep the good ones in one list, with the closing date in view.' },
  { title: 'Apply', text: 'Use one short form for every company. Your details and resume are filled in for you.' },
  { title: 'Track', text: 'See where each application stands, and keep your notes next to it.' },
];

const RULES = [
  { icon: Banknote, title: 'The pay range', text: 'Shown on every listing, next to what similar jobs pay.' },
  { icon: ListChecks, title: 'What is really required', text: 'Must-haves are kept apart from the things that would be a bonus.' },
  { icon: Route, title: 'How hiring works', text: 'Each step from first call to offer, before you spend an evening applying.' },
  { icon: CalendarClock, title: 'A closing date', text: 'Listings come down after 45 days, so you are not applying to a ghost.' },
];

export default function AboutPage() {
  useDocumentTitle('About');
  return (
    <>
      <section className="shell pt-12 pb-12 lg:pt-20 lg:pb-16">
        <h1 className="type-page max-w-3xl lg:text-[3.25rem]">Looking for work should not feel like shouting into the dark</h1>
        <div className="mt-6 grid gap-x-14 gap-y-4 text-lg leading-relaxed lg:grid-cols-2">
          <p>
            Too often, people send the same details to dozens of websites and only learn what the job pays in the third conversation. CareerHub
            was built to put that right.
          </p>
          <p>
            Every listing shows its pay, its real requirements and how the company hires. When you apply, you can see where things stand, so you
            know when to follow up and when to move on.
          </p>
        </div>
      </section>

      <section className="bg-navy-900 py-8 lg:py-12" aria-label={`Rooms for the ${CATEGORIES.length} fields on CareerHub`}>
        <ul className="shell grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6">
          {CATEGORIES.map((category, index) => (
            <li key={category.id} title={category.name} className="border-b-4 border-electric-300 pb-1.5">
              <WindowScene category={category.id} variant={index + 2} blind={index % 5 === 3 ? 0.22 : 0} />
            </li>
          ))}
        </ul>
      </section>

      <section className="shell py-16 lg:py-24">
        <h2 className="type-section">How it works</h2>
        <ol className="mt-9 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="grid size-10 place-items-center rounded-lg bg-electric-600 text-lg font-bold text-white">{index + 1}</span>
              <h3 className="mt-4 text-xl font-bold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-1.5">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button to="/jobs" size="lg">
            Search {STATS.jobs} open jobs
          </Button>
          <TextLink to="/register">Create a free account</TextLink>
        </div>
      </section>

      <section className="bg-mist-100 py-16 lg:py-24">
        <div className="shell grid gap-x-16 gap-y-9 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 className="type-section">What every listing must include</h2>
            <p className="mt-3 text-lg text-mist-600">If one of these is missing, the job does not go up.</p>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {RULES.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon className="size-7 text-electric-600" strokeWidth={1.8} aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold tracking-[-0.015em]">{title}</h3>
                <p className="mt-1">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[1fr_1.7fr] lg:py-24">
        <h2 className="type-section">Questions people ask</h2>
        <div className="border-t border-mist-300">
          {FAQS.map((faq, index) => (
            <Disclosure key={faq.question} title={faq.question} defaultOpen={index === 0} className="border-b border-mist-300" buttonClassName="py-5 text-lg">
              <p className="max-w-2xl pb-6">{faq.answer}</p>
            </Disclosure>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-mist-100 py-16 lg:py-24">
        <div className="shell grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 className="type-section">Contact us</h2>
            <p className="mt-3 max-w-sm text-lg text-mist-600">Tell us what went wrong, what is missing, or which company we should talk to.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
