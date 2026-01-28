import { ReactNode } from 'react';
import { format } from 'date-fns';
import { Header } from './Header';
import { PillarNavigation } from './PillarNavigation';
import { HealthSummary } from './HealthSummary';
import { dashboardData } from '@/data/dashboardData';

interface PillarPageLayoutProps {
  children: ReactNode;
}

export const PillarPageLayout = ({ children }: PillarPageLayoutProps) => {
  const lastUpdated = format(new Date(), 'MMM d, yyyy · h:mm a');

  return (
    <div className="min-h-screen bg-background">
      <Header lastUpdated={lastUpdated} />
      <PillarNavigation />

      <main className="container mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* Health Summary - Always visible */}
        <HealthSummary columns={dashboardData} />

        {/* Pillar Content */}
        {children}

        {/* Footer Note */}
        <div className="text-center py-4">
          <p className="text-xs text-muted-foreground">
            ✓ Visual & simple · ✓ Flow-first (Lean/TOC) · ✓ Capability-building · ✓ Exec-readable in 2 min
          </p>
        </div>
      </main>
    </div>
  );
};
