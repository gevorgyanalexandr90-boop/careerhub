import { Link } from 'react-router';
import ArticleArt from '@/components/illustration/ArticleArt.jsx';
import { cn } from '@/lib/cn.js';

/**
 * `large` is used for the lead story, `row` puts a small picture on the left,
 * `wide` fills a whole line on larger screens.
 */
export default function ArticleCard({ article, large = false, row = false, wide = false, as: Heading = 'h3', className }) {
  return (
    <article className={cn('group relative', row && 'grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6', wide && 'sm:grid sm:grid-cols-2 sm:items-center sm:gap-7 lg:grid-cols-[1fr_2.076fr]', className)}>
      <div className={cn('overflow-hidden rounded-2xl ring-1 ring-navy-900/6', row && 'rounded-xl')}>
        <ArticleArt name={article.art} className={cn('transition-transform duration-500 ease-soft group-hover:scale-[1.03]', row ? 'aspect-4/3' : 'aspect-5/3')} />
      </div>
      <div className={row ? '' : wide ? 'max-w-xl max-sm:mt-5' : 'mt-5'}>
        <Heading className={cn('font-bold tracking-[-0.02em] text-navy-900', large ? 'text-2xl leading-tight font-stretch-[108%] sm:text-[1.75rem]' : row ? 'text-[1.0625rem] leading-snug sm:text-lg' : 'text-xl leading-snug font-stretch-[104%]')}>
          <Link to={`/advice/${article.slug}`} className="outline-none transition-colors group-hover:text-electric-600 after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-electric-500">
            {article.title}
          </Link>
        </Heading>
        <p className={cn('mt-2', row && 'line-clamp-2 text-[0.9375rem] max-sm:hidden')}>{article.summary}</p>
        <p className="mt-2 text-[0.9375rem] text-mist-600">
          {article.topic}, {article.minutes} min read
        </p>
      </div>
    </article>
  );
}
