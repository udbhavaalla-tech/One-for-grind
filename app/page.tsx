import Hero from '@/components/home/Hero';
import ActionCards from '@/components/home/ActionCards';
import FeaturedResources from '@/components/home/FeaturedResources';
import ProjectShowcase from '@/components/home/ProjectShowcase';
import OpportunityList from '@/components/home/OpportunityList';
import ToolGrid from '@/components/home/ToolGrid';
import Pathway from '@/components/home/Pathway';
import Philosophy from '@/components/home/Philosophy';
import Newsletter from '@/components/home/Newsletter';
import ScrollPortfolio from '@/components/home/ScrollPortfolio';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <ActionCards />
      <FeaturedResources />
      <ScrollPortfolio />
      <ProjectShowcase />
      <OpportunityList />
      <ToolGrid />
      <Pathway />
      <Philosophy />
      <Newsletter />
    </div>
  );
}
