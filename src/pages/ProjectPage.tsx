import { PillarPageLayout } from '@/components/PillarPageLayout';
import { ProjectStatusCard } from '@/components/ProjectStatusCard';
import { projectStatusData } from '@/data/projectStatusData';

const ProjectPage = () => {
  return (
    <PillarPageLayout>
      <ProjectStatusCard data={projectStatusData} />
    </PillarPageLayout>
  );
};

export default ProjectPage;
