import { useParams } from 'react-router';
import ArticleCard from '@/components/advice/ArticleCard.jsx';
import ArticleArt from '@/components/illustration/ArticleArt.jsx';
import Breadcrumbs from '@/components/ui/Breadcrumbs.jsx';
import Button from '@/components/ui/Button.jsx';
import Checkbox from '@/components/ui/Checkbox.jsx';
import TextLink from '@/components/ui/TextLink.jsx';
import { ARTICLE_BY_SLUG, ARTICLES } from '@/data/articles.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { useStoredState } from '@/hooks/useStoredState.js';
import { daysFromToday, formatLongDate } from '@/lib/dates.js';
import NotFoundPage from './NotFoundPage.jsx';

const NOTHING_DONE = [];

function Checklist({ article }) {
  const [done, setDone] = useStoredState(`checklist:${article.slug}`, NOTHING_DONE);
  const toggle = (index) => setDone((list) => (list.includes(index) ? list.filter((item) => item !== index) : [...list, index]));

  return (
    <section className="rounded-2xl bg-navy-900 p-6 text-white sm:p-8" aria-labelledby="checklist-title">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id="checklist-title" className="text-[1.375rem] font-bold tracking-[-0.02em] text-white font-stretch-[106%]">
          Before you move on
        </h2>
        <p className="text-[0.9375rem] text-navy-200" aria-live="polite">
          {done.length} of {article.checklist.length} done
        </p>
      </div>
      <ul className="mt-4 grid gap-1">
        {article.checklist.map((item, index) => (
          <li key={item}>
            <Checkbox checked={done.includes(index)} onChange={() => toggle(index)} className="py-2 text-base text-white hover:text-white">
              {item}
            </Checkbox>
          </li>
        ))}
      </ul>
      {done.length > 0 && (
        <button type="button" onClick={() => setDone(NOTHING_DONE)} className="mt-3 rounded-sm text-[0.9375rem] font-semibold text-electric-200 underline decoration-electric-400 underline-offset-4 hover:text-white">
          Start the list again
        </button>
      )}
    </section>
  );
}

function Article({ article }) {
  useDocumentTitle(article.title);
  const more = [
    ...ARTICLES.filter((other) => other.slug !== article.slug && other.topic === article.topic),
    ...ARTICLES.filter((other) => other.slug !== article.slug && other.topic !== article.topic),
  ].slice(0, 3);

  return (
    <>
      <article className="shell pt-6 pb-16 lg:pb-24">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { label: 'Career advice', to: '/advice' },
              { label: article.topic, to: `/advice?topic=${encodeURIComponent(article.topic)}` },
              { label: article.title },
            ]}
          />
          <h1 className="type-page mt-6">{article.title}</h1>
          <p className="mt-4 text-xl leading-relaxed text-mist-700">{article.summary}</p>
          <p className="mt-4 text-[0.9375rem] text-mist-600">
            By the CareerHub team, {formatLongDate(daysFromToday(-article.daysAgo))}. {article.minutes} min read.
          </p>
        </div>
        <div className="mx-auto mt-9 max-w-5xl overflow-hidden rounded-3xl">
          <ArticleArt name={article.art} className="aspect-5/3 sm:aspect-2/1" />
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl gap-9 text-[1.0625rem] leading-[1.75]">
          <p className="text-xl leading-relaxed text-navy-900">{article.intro}</p>
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl leading-tight font-bold tracking-[-0.022em] font-stretch-[106%]">{section.heading}</h2>
              <div className="mt-3 grid gap-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.list && (
                <ul className="mt-4 grid list-disc gap-2.5 pl-5 marker:text-electric-500">
                  {section.list.map((item) => (
                    <li key={item} className="pl-1">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <Checklist article={article} />
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-mist-200 pt-7">
            <p className="font-semibold text-navy-900">Ready to put it to use?</p>
            <Button to="/jobs">Find jobs</Button>
          </div>
        </div>
      </article>

      <section className="bg-mist-100 py-14 lg:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="type-section">Read next</h2>
            <TextLink to="/advice">All articles</TextLink>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((other, index) => (
              <li key={other.slug} className={index === 2 ? 'sm:max-lg:hidden' : undefined}>
                <ArticleCard article={other} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default function ArticlePage() {
  const { slug } = useParams();
  const article = ARTICLE_BY_SLUG[slug];
  if (!article) return <NotFoundPage title="We could not find this article" action={{ to: '/advice', label: 'See all articles' }} />;
  return <Article key={slug} article={article} />;
}
