import { toast } from 'sonner';
import { dashboardData } from '@/data/dashboardData';
import { PillarPageLayout } from '@/components/PillarPageLayout';
import { DashboardColumnCard } from '@/components/DashboardColumnCard';

const MaturityPage = () => {
  const column = dashboardData.find((c) => c.id === 'maturity')!;

  const handleAnswerSubmit = (columnId: string, answer: string) => {
    toast.success('Response recorded', {
      description: `${column.emoji} ${column.title}: "${answer.slice(0, 50)}${answer.length > 50 ? '...' : ''}"`,
    });
  };

  return (
    <PillarPageLayout>
      <div className="max-w-4xl mx-auto">
        <DashboardColumnCard
          column={column}
          allColumns={dashboardData}
          onAnswerSubmit={handleAnswerSubmit}
          fullWidth
        />
      </div>
    </PillarPageLayout>
  );
};

export default MaturityPage;
