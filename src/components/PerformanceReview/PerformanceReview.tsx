import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { SelfAssessmentStage } from './SelfAssessmentStage';
import { ManagerAssessmentStage } from './ManagerAssessmentStage';
import { ComparisonStage } from './ComparisonStage';
import { DevelopmentActionsStage } from './DevelopmentActionsStage';
import { competencies } from '@/data/performanceReviewData';
import { exportMultiSectionPdf } from '@/lib/exportPdf';
import {
  PerformanceReviewData,
  SelfAssessmentEntry,
  ManagerAssessmentEntry,
  DevelopmentActionEntry,
} from '@/types/performanceReview';

const createInitialSelfAssessment = (): SelfAssessmentEntry[] =>
  competencies.map((c) => ({
    competencyId: c.id,
    score: null,
    evidence: '',
    confidence: null,
  }));

const createInitialManagerAssessment = (): ManagerAssessmentEntry[] =>
  competencies.map((c) => ({
    competencyId: c.id,
    score: null,
    evidence: '',
    confidence: null,
  }));

const createInitialDevelopmentActions = (): DevelopmentActionEntry[] =>
  competencies.map((c) => ({
    competencyId: c.id,
    currentLevel: null,
    targetLevel: null,
    action: '',
    timeline: '',
  }));

export const PerformanceReview = () => {
  const [reviewData, setReviewData] = useState<PerformanceReviewData>({
    role: '',
    reviewPeriod: '',
    projectsAssessed: '',
    selfAssessment: createInitialSelfAssessment(),
    managerAssessment: createInitialManagerAssessment(),
    developmentActions: createInitialDevelopmentActions(),
  });
  const [isExporting, setIsExporting] = useState(false);
  
  const headerRef = useRef<HTMLDivElement>(null);
  const selfAssessmentRef = useRef<HTMLDivElement>(null);
  const managerAssessmentRef = useRef<HTMLDivElement>(null);
  const comparisonRef = useRef<HTMLDivElement>(null);
  const developmentRef = useRef<HTMLDivElement>(null);

  const handleExportAllToPdf = async () => {
    setIsExporting(true);
    try {
      const sections: HTMLElement[] = [];
      
      if (selfAssessmentRef.current) sections.push(selfAssessmentRef.current);
      if (managerAssessmentRef.current) sections.push(managerAssessmentRef.current);
      if (comparisonRef.current) sections.push(comparisonRef.current);
      if (developmentRef.current) sections.push(developmentRef.current);

      if (sections.length === 0) {
        toast.error('No content to export');
        return;
      }

      const filename = `Performance-Review-${reviewData.role || 'PM'}-${new Date().toISOString().split('T')[0]}`;
      await exportMultiSectionPdf(sections, filename, headerRef.current);
      toast.success('All reports downloaded successfully');
    } catch (error) {
      toast.error('Failed to generate PDF');
      console.error(error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Section - visible */}
      <Card className="overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-red-500 via-amber-500 to-green-500" />
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <FileText className="h-7 w-7 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">Performance Review System</h2>
            </div>
            <Button
              onClick={handleExportAllToPdf}
              disabled={isExporting}
              className="bg-gradient-to-r from-primary to-primary/80"
            >
              <Download className="mr-2 h-4 w-4" />
              {isExporting ? 'Generating PDF...' : 'Download All Reports'}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Role
              </label>
              <Input
                placeholder="Enter role title"
                value={reviewData.role}
                onChange={(e) => setReviewData((prev) => ({ ...prev, role: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Review Period
              </label>
              <Input
                placeholder="e.g., Q2 2026"
                value={reviewData.reviewPeriod}
                onChange={(e) => setReviewData((prev) => ({ ...prev, reviewPeriod: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Projects Assessed
              </label>
              <Input
                placeholder="List key projects"
                value={reviewData.projectsAssessed}
                onChange={(e) => setReviewData((prev) => ({ ...prev, projectsAssessed: e.target.value }))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for 4 Stages - Interactive UI */}
      <Tabs defaultValue="self-assessment" className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="self-assessment">Self-Assessment</TabsTrigger>
          <TabsTrigger value="manager-assessment">Manager Assessment</TabsTrigger>
          <TabsTrigger value="comparison">Comparison & Gaps</TabsTrigger>
          <TabsTrigger value="development">Development Actions</TabsTrigger>
        </TabsList>

        <TabsContent value="self-assessment">
          <SelfAssessmentStage
            data={reviewData.selfAssessment}
            onChange={(data) => setReviewData((prev) => ({ ...prev, selfAssessment: data }))}
          />
        </TabsContent>

        <TabsContent value="manager-assessment">
          <ManagerAssessmentStage
            data={reviewData.managerAssessment}
            onChange={(data) => setReviewData((prev) => ({ ...prev, managerAssessment: data }))}
          />
        </TabsContent>

        <TabsContent value="comparison">
          <ComparisonStage
            selfData={reviewData.selfAssessment}
            managerData={reviewData.managerAssessment}
          />
        </TabsContent>

        <TabsContent value="development">
          <DevelopmentActionsStage
            data={reviewData.developmentActions}
            onChange={(data) => setReviewData((prev) => ({ ...prev, developmentActions: data }))}
          />
        </TabsContent>
      </Tabs>

      {/* Off-screen PDF Export Container - always rendered, hidden from view */}
      <div 
        className="fixed -left-[9999px] top-0 w-[210mm] bg-white p-4"
        aria-hidden="true"
      >
        {/* Header for PDF */}
        <div ref={headerRef} className="mb-6">
          <div className="border-b-2 border-primary pb-4 mb-4">
            <h1 className="text-2xl font-bold text-foreground">Performance Review Report</h1>
            <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
              <div><span className="font-semibold">Role:</span> {reviewData.role || 'Not specified'}</div>
              <div><span className="font-semibold">Review Period:</span> {reviewData.reviewPeriod || 'Not specified'}</div>
              <div><span className="font-semibold">Projects:</span> {reviewData.projectsAssessed || 'Not specified'}</div>
            </div>
          </div>
        </div>

        {/* Self Assessment for PDF */}
        <div ref={selfAssessmentRef} className="mb-8">
          <SelfAssessmentStage
            data={reviewData.selfAssessment}
            onChange={() => {}}
          />
        </div>

        {/* Manager Assessment for PDF */}
        <div ref={managerAssessmentRef} className="mb-8">
          <ManagerAssessmentStage
            data={reviewData.managerAssessment}
            onChange={() => {}}
          />
        </div>

        {/* Comparison for PDF */}
        <div ref={comparisonRef} className="mb-8">
          <ComparisonStage
            selfData={reviewData.selfAssessment}
            managerData={reviewData.managerAssessment}
          />
        </div>

        {/* Development Actions for PDF */}
        <div ref={developmentRef}>
          <DevelopmentActionsStage
            data={reviewData.developmentActions}
            onChange={() => {}}
          />
        </div>
      </div>
    </div>
  );
};
