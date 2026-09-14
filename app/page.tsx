import Hero from '@/components/home/Hero';
import ActionCards from '@/components/home/ActionCards';
import FeaturedResources from '@/components/home/FeaturedResources';
import ProjectShowcase from '@/components/home/ProjectShowcase';
import OpportunityList from '@/components/home/OpportunityList';
import ToolGrid from '@/components/home/ToolGrid';
import LearningRoadmap from '@/components/home/LearningRoadmap';
import Philosophy from '@/components/home/Philosophy';
import Newsletter from '@/components/home/Newsletter';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <ActionCards />
      <FeaturedResources />
      <ProjectShowcase />
      <OpportunityList />
      <ToolGrid />
      <LearningRoadmap />
      <Philosophy />
      <Newsletter />
    </div>
  );
}

