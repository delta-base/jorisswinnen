import { PillarPageLayout } from '@/components/PillarPageLayout';
import { ProjectStatusCard } from '@/components/ProjectStatusCard';
import { LearningStop } from '@/components/LearningStop';
import { projectStatusData } from '@/data/projectStatusData';

const ProjectPage = () => {
  return (
    <PillarPageLayout>
      <div className="space-y-6">
        <ProjectStatusCard data={projectStatusData} />
        <LearningStop data={projectStatusData.learningStop} />
      </div>
    </PillarPageLayout>
  );
};

export default ProjectPage;
