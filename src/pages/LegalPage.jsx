import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';

const DOCUMENTS = {
  privacy: {
    title: 'Privacy',
    intro: 'CareerHub is a demo website. It has no server and collects nothing about you. This page explains what it keeps in your browser and how to remove it.',
    sections: [
      {
        heading: 'What is stored',
        paragraphs: [
          'Saved jobs, applications, followed companies, saved searches, checklist ticks, unfinished forms and accounts are kept in the local storage of the browser you are using.',
          'Passwords are not kept as plain text. The site stores a salted fingerprint of the password and compares it when you log in. Even so, please do not use a password from a real account here.',
        ],
      },
      {
        heading: 'Files you choose',
        paragraphs: ['When you pick a resume, the site remembers the file name and size, not its contents. A profile photo is reduced to a small picture and stored in your browser.'],
      },
      {
        heading: 'What is shared',
        paragraphs: ['Nothing. The site uses no analytics, no advertising and no third-party cookies. Applications and messages are not sent to anyone.'],
      },
      {
        heading: 'How to remove it',
        paragraphs: ['Delete your account at the bottom of your profile page, or clear the site data in your browser settings. Both take effect at once.'],
      },
    ],
  },
  terms: {
    title: 'Terms',
    intro: 'These terms are short because the site is a demo. They tell you what you can expect from it.',
    sections: [
      {
        heading: 'Sample content',
        paragraphs: [
          'The companies, jobs, salaries, figures and the demo account are invented. Any likeness to a real business or person is a coincidence, and none of the listings is an offer of employment.',
        ],
      },
      {
        heading: 'Using the site',
        paragraphs: ['You are welcome to explore every page, create accounts and send test applications. They stay in your browser and reach no employer.'],
      },
      {
        heading: 'Career advice',
        paragraphs: ['The articles are general information. They do not replace advice from a lawyer, a tax adviser or a career counselor who knows your situation.'],
      },
      {
        heading: 'No guarantee',
        paragraphs: ['The site is provided as it is. Your browser may clear stored data at any time, so do not keep anything here that you cannot afford to lose.'],
      },
    ],
  },
};

export default function LegalPage({ name }) {
  const page = DOCUMENTS[name];
  useDocumentTitle(page.title);
  return (
    <article className="shell pt-12 pb-20 lg:pt-16 lg:pb-28">
      <div className="mx-auto max-w-2xl">
        <h1 className="type-page">{page.title}</h1>
        <p className="mt-4 text-xl leading-relaxed text-navy-900">{page.intro}</p>
        <div className="mt-10 grid gap-9">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold tracking-[-0.02em]">{section.heading}</h2>
              <div className="mt-2 grid gap-3">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
