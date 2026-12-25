import ArticleCard from '@/components/advice/ArticleCard.jsx';
import Tabs from '@/components/ui/Tabs.jsx';
import { ARTICLES, TOPICS } from '@/data/articles.js';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';
import { useQueryParams } from '@/hooks/useQueryParams.js';

const TABS = [{ id: 'all', label: 'All' }, ...TOPICS.map((topic) => ({ id: topic, label: topic }))];

export default function AdvicePage() {
  useDocumentTitle('Career advice');
  const [params, setParams] = useQueryParams();
  const topic = TOPICS.includes(params.get('topic')) ? params.get('topic') : 'all';
  const articles = topic === 'all' ? ARTICLES : ARTICLES.filter((article) => article.topic === topic);
  const [lead, ...rest] = articles;

  return (
    <div className="shell pt-9 pb-20 sm:pt-12 lg:pb-28">
      <h1 className="type-page">Career advice</h1>
      <p className="mt-3 max-w-xl text-lg text-mist-600">
        Practical reads with a checklist at the end of each one, so you leave with something done.
      </p>
      <Tabs
        tabs={TABS}
        value={topic}
        onChange={(value) => setParams(value === 'all' ? {} : { topic: value }, { replace: true, preventScrollReset: true })}
        label="Topic"
        panelId="articles"
        className="mt-7 w-fit max-w-full"
      />
      <div key={topic} id="articles" role="tabpanel" aria-labelledby={`articles-tab-${topic}`} className="mt-9 animate-fade-in">
        <ArticleCard
          article={lead}
          large
          as="h2"
          className="md:grid md:grid-cols-[1.25fr_1fr] md:items-center md:gap-10 lg:gap-14 [&>div:last-child]:md:mt-0 [&_h2]:md:text-[2rem] [&_h2]:lg:text-[2.5rem] [&_h2]:lg:leading-[1.1]"
        />
        {rest.length > 0 && (
          <ul className="mt-12 grid grid-cols-1 gap-x-7 gap-y-11 border-t border-mist-200 pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, index) => {
              const alone = index === rest.length - 1 && rest.length % 3 === 1;
              return (
                <li key={article.slug} className={alone ? 'sm:col-span-2 lg:col-span-3' : undefined}>
                  <ArticleCard article={article} as="h2" wide={alone} />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
