import { useState, useMemo, useEffect } from 'react';
import { toast } from 'sonner';
import { Project, FilterType, PulseAnswers, RAGStatus } from '@/types/project';
import { generateMockProjects } from '@/data/mockProjects';
import { TopNavigation } from '@/components/TopNavigation';
import { HealthGauge } from '@/components/HealthGauge';
import { FilterTabs } from '@/components/FilterTabs';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectDetailDrawer } from '@/components/ProjectDetailDrawer';
import { GuidedPulse } from '@/components/GuidedPulse';
import { DataDropZone } from '@/components/DataDropZone';

const Index = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [simulateData, setSimulateData] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isPulseOpen, setIsPulseOpen] = useState(false);

  // Initialize with mock data
  useEffect(() => {
    if (simulateData) {
      setProjects(generateMockProjects());
      toast.success('Demo data loaded', {
        description: '10 sample projects added to dashboard',
      });
    } else {
      setProjects([]);
    }
  }, [simulateData]);

  // Calculate portfolio health
  const portfolioHealth = useMemo(() => {
    if (projects.length === 0) return 0;
    const totalHealth = projects.reduce((sum, p) => sum + p.healthScore, 0);
    return Math.round(totalHealth / projects.length);
  }, [projects]);

  // Filter counts
  const filterCounts = useMemo(() => ({
    all: projects.length,
    highRisk: projects.filter(p => p.status === 'amber' || p.status === 'red').length,
    critical: projects.filter(p => p.status === 'red').length,
  }), [projects]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    let result = projects;

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.owner.toLowerCase().includes(query) ||
        p.department.toLowerCase().includes(query)
      );
    }

    // Apply filter
    switch (activeFilter) {
      case 'high-risk':
        result = result.filter(p => p.status === 'amber' || p.status === 'red');
        break;
      case 'critical':
        result = result.filter(p => p.status === 'red');
        break;
    }

    return result;
  }, [projects, searchQuery, activeFilter]);

  // Check if project needs update (>7 days)
  const needsUpdate = (project: Project) => {
    const daysSinceUpdate = Math.floor(
      (Date.now() - project.lastUpdated.getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysSinceUpdate > 7;
  };

  // Handle project click
  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsDrawerOpen(true);
  };

  // Handle pulse update
  const handlePulseComplete = (answers: PulseAnswers) => {
    if (!selectedProject) return;

    // Recalculate health score based on answers
    let budgetScore = answers.budgetWithinForecast ? 100 : 50;
    let timelineScore = answers.deadlineRealistic ? selectedProject.timelineProgress : selectedProject.timelineProgress * 0.6;
    let resourceScore = answers.resourcesBlocked ? 50 : 100;

    const newHealthScore = Math.round(budgetScore * 0.3 + timelineScore * 0.4 + resourceScore * 0.3);
    
    let newStatus: RAGStatus = 'green';
    if (newHealthScore < 45) newStatus = 'red';
    else if (newHealthScore < 70) newStatus = 'amber';

    setProjects(prev => prev.map(p => {
      if (p.id === selectedProject.id) {
        return {
          ...p,
          healthScore: newHealthScore,
          status: newStatus,
          lastUpdated: new Date(),
          resourcesBlocked: answers.resourcesBlocked ?? p.resourcesBlocked,
          mitigationPlan: answers.mitigationPlan || p.mitigationPlan,
        };
      }
      return p;
    }));

    toast.success('Pulse updated!', {
      description: `${selectedProject.name} health score: ${newHealthScore}`,
    });

    setIsDrawerOpen(false);
  };

  // Handle add project (demo)
  const handleAddProject = () => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: 'New Initiative',
      owner: 'Project Manager',
      department: 'Strategic',
      budgetTotal: 250000,
      budgetSpent: 0,
      timelineProgress: 0,
      deadlineDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      resourcesBlocked: false,
      status: 'green',
      healthScore: 100,
      lastUpdated: new Date(),
      velocityTrend: [0, 0, 0, 0],
      riskTrend: [0, 0, 0, 0],
    };

    setProjects(prev => [newProject, ...prev]);
    toast.success('Project added', {
      description: 'New project created successfully',
    });
  };

  // Handle data drop
  const handleDataDrop = () => {
    // Add 5 new simulated projects
    const additionalProjects = generateMockProjects().slice(0, 5).map((p, i) => ({
      ...p,
      id: `imported-${Date.now()}-${i}`,
      name: `Imported: ${p.name}`,
    }));
    setProjects(prev => [...prev, ...additionalProjects]);
    toast.success('Data imported', {
      description: '5 projects added from CSV',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <TopNavigation
        portfolioHealth={portfolioHealth}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        simulateData={simulateData}
        onSimulateDataChange={setSimulateData}
        onAddProject={handleAddProject}
      />

      <main className="container mx-auto px-4 lg:px-8 py-8">
        {/* Hero Section - Portfolio Health */}
        <section className="mb-12">
          <div className="card-industrial rounded-2xl p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                  Delivery System Health
                </h2>
                <p className="text-muted-foreground max-w-md">
                  Real-time aggregate score across all active projects. 
                  Click any project to update its pulse.
                </p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-glow-pulse" />
                <HealthGauge score={portfolioHealth} size="lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Filters & Data Drop */}
        <section className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
          <FilterTabs
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            counts={filterCounts}
          />
          <div className="w-full lg:w-64">
            <DataDropZone onDataDrop={handleDataDrop} />
          </div>
        </section>

        {/* Project Grid */}
        <section>
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {simulateData ? 'No projects match your filter' : 'No projects yet'}
              </h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                {simulateData 
                  ? 'Try adjusting your search or filter criteria'
                  : 'Toggle "Demo Data" to see sample projects, or add your own'
                }
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 stagger-children">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={() => handleProjectClick(project)}
                  needsUpdate={needsUpdate(project)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Project Detail Drawer */}
      <ProjectDetailDrawer
        project={selectedProject}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onUpdatePulse={() => {
          setIsPulseOpen(true);
        }}
      />

      {/* Guided Pulse Modal */}
      {selectedProject && (
        <GuidedPulse
          project={selectedProject}
          isOpen={isPulseOpen}
          onClose={() => setIsPulseOpen(false)}
          onComplete={handlePulseComplete}
        />
      )}
    </div>
  );
};

export default Index;
