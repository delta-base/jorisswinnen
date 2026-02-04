import { toast } from 'sonner';
import { dashboardData } from '@/data/dashboardData';
import { PillarPageLayout } from '@/components/PillarPageLayout';
import { DashboardColumnCard } from '@/components/DashboardColumnCard';
import { PMSkillAssessment } from '@/components/PMSkillAssessment';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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
        <Tabs defaultValue="capability" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="capability">Capability Strength</TabsTrigger>
            <TabsTrigger value="competency">Competency Mapping</TabsTrigger>
          </TabsList>
          
          <TabsContent value="capability">
            <DashboardColumnCard
              column={column}
              allColumns={dashboardData}
              onAnswerSubmit={handleAnswerSubmit}
              fullWidth
            />
          </TabsContent>
          
          <TabsContent value="competency">
            <PMSkillAssessment />
          </TabsContent>
        </Tabs>
      </div>
    </PillarPageLayout>
  );
};

export default MaturityPage;
