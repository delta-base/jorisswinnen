import { ReactNode, useState } from 'react';
import logoJS from '@/assets/logo-JS.png';
import { useLocation } from 'react-router-dom';
import { format } from 'date-fns';
import { Header } from './Header';
import { WeeklyHighlights } from './WeeklyHighlights';
import { BottleneckImprovement } from './BottleneckImprovement';
import { CelebrationGrid } from './CelebrationGrid';
import { AIChatButton } from './AIChatButton';
import { AIChatDrawer } from './AIChatDrawer';
import { dashboardData } from '@/data/dashboardData';

interface PillarPageLayoutProps {
  children: ReactNode;
}

export const PillarPageLayout = ({ children }: PillarPageLayoutProps) => {
  const lastUpdated = format(new Date(), 'MMM d, yyyy · h:mm a');
  const location = useLocation();
  const [chatOpen, setChatOpen] = useState(false);

  // Determine current pillar from route
  const getCurrentPillar = (): 'project' | 'flow' | 'maturity' | 'value' | 'sales' | 'finance' => {
    if (location.pathname.includes('project')) return 'project';
    if (location.pathname.includes('maturity')) return 'maturity';
    if (location.pathname.includes('value')) return 'value';
    if (location.pathname.includes('sales')) return 'sales';
    if (location.pathname.includes('finance')) return 'finance';
    return 'flow';
  };

  const currentPillar = getCurrentPillar();

  return (
    <div className="min-h-screen bg-background">
      <Header lastUpdated={lastUpdated} columns={dashboardData} />

      <main className="container mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* Weekly Highlights - filtered by current pillar */}
        <WeeklyHighlights columns={dashboardData} pillar={currentPillar} />

        {/* Pillar Content */}
        {children}

        {/* Bottleneck & Improvement Zone */}
        <BottleneckImprovement pillar={currentPillar} />

        {/* Celebration Grid */}
        <CelebrationGrid />

        {/* Footer Logo */}
        <div className="text-center py-4 bg-white rounded-lg">
          <img src={logoJS} alt="Joris Swinnen" className="h-24 mx-auto opacity-60" />
        </div>
      </main>

      {/* AI Chat */}
      <AIChatButton onClick={() => setChatOpen(true)} />
      <AIChatDrawer
        open={chatOpen}
        onOpenChange={setChatOpen}
        currentPillar={currentPillar}
      />
    </div>
  );
};
