import { useState } from 'react';
import logoJS from '@/assets/logo-JS.png';
import { toast } from 'sonner';
import { dashboardData } from '@/data/dashboardData';
import { Header } from '@/components/Header';
import { WeeklyHighlights } from '@/components/WeeklyHighlights';
import { DashboardColumnCard } from '@/components/DashboardColumnCard';
import { BottleneckImprovement } from '@/components/BottleneckImprovement';
import { CelebrationGrid } from '@/components/CelebrationGrid';
import { format } from 'date-fns';

const Index = () => {
  const [columns] = useState(dashboardData);
  const lastUpdated = format(new Date(), 'MMM d, yyyy · h:mm a');

  const handleAnswerSubmit = (columnId: string, answer: string) => {
    const column = columns.find((c) => c.id === columnId);
    toast.success('Response recorded', {
      description: `${column?.emoji} ${column?.title}: "${answer.slice(0, 50)}${answer.length > 50 ? '...' : ''}"`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header lastUpdated={lastUpdated} columns={columns} />

      <main className="container mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* Weekly Highlights */}
        <WeeklyHighlights columns={columns} />

        {/* Three Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {columns.map((column) => (
            <DashboardColumnCard
              key={column.id}
              column={column}
              allColumns={columns}
              onAnswerSubmit={handleAnswerSubmit}
            />
          ))}
        </div>

        {/* Bottleneck & Improvement Zone */}
        <BottleneckImprovement />

        {/* Celebration Grid */}
        <CelebrationGrid />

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

export default Index;
