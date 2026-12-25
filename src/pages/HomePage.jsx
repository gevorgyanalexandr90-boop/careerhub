import AdviceTeaser from '@/components/home/AdviceTeaser.jsx';
import Categories from '@/components/home/Categories.jsx';
import FeaturedJobs from '@/components/home/FeaturedJobs.jsx';
import Hero from '@/components/home/Hero.jsx';
import LatestJobs from '@/components/home/LatestJobs.jsx';
import Stats from '@/components/home/Stats.jsx';
import TopCompanies from '@/components/home/TopCompanies.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';

export default function HomePage() {
  useDocumentTitle('');
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedJobs />
      <TopCompanies />
      <LatestJobs />
      <AdviceTeaser />
      <Stats />
    </>
  );
}
