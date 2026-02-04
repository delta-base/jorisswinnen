import { PillarPageLayout } from '@/components/PillarPageLayout';
import { ProgramStatusCard } from '@/components/ProgramStatusCard';
import { ProjectStatusCard } from '@/components/ProjectStatusCard';
import { LearningStop } from '@/components/LearningStop';
import { programStatusData } from '@/data/programStatusData';
import { projectStatusData } from '@/data/projectStatusData';

const ProjectPage = () => {
  return (
    <PillarPageLayout>
      <div className="space-y-6">
        <ProgramStatusCard data={programStatusData} />
        <ProjectStatusCard data={projectStatusData} />
        <LearningStop data={projectStatusData.learningStop} />
      </div>
    </PillarPageLayout>
  );
};

export default ProjectPage;
