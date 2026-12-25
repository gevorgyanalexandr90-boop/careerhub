import ArticleCard from '@/components/advice/ArticleCard.jsx';
import { ARTICLES } from '@/data/articles.js';
import SectionHeading from './SectionHeading.jsx';

export default function AdviceTeaser() {
  const [lead, ...rest] = ARTICLES;
  return (
    <section className="shell py-16 lg:py-24">
      <SectionHeading title="Career advice" link={{ to: '/advice', label: 'Read all articles' }}>
        Short reads for the parts of a job search nobody teaches you.
      </SectionHeading>
      <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <ArticleCard article={lead} large />
        <div className="grid content-between gap-7">
          {rest.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} row />
          ))}
        </div>
      </div>
    </section>
  );
}
