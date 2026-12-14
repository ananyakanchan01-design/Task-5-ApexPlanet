import { HeroSection } from '../components/HeroSection';
import { AboutAndCapabilities } from '../components/AboutAndCapabilities';
import { JourneyAndProjects } from '../components/JourneyAndProjects';
import { DataIntelligenceLab } from '../components/DataIntelligenceLab';
import { DashboardAndPerformance } from '../components/DashboardAndPerformance';
import { StorytellingAndFooter } from '../components/StorytellingAndFooter';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutAndCapabilities />
      <JourneyAndProjects />
      <DataIntelligenceLab />
      <DashboardAndPerformance />
      <StorytellingAndFooter />
    </main>
  );
}
