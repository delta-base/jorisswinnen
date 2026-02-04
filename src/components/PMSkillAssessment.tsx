import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight, Download, RotateCcw, Check, ClipboardList } from 'lucide-react';
import { toast } from 'sonner';
import { AssessmentResult, MaturityLevel } from '@/types/skillAssessment';
import { knowledgeAreas, maturityLevels } from '@/data/skillAssessmentData';
import { CompetencyRadarChart } from './CompetencyRadarChart';
import { exportToPdf } from '@/lib/exportPdf';
import { cn } from '@/lib/utils';

type Phase = 'intro' | 'assessment' | 'results';

const levelColors: Record<MaturityLevel, string> = {
  1: 'bg-red-500',
  2: 'bg-orange-500',
  3: 'bg-yellow-500',
  4: 'bg-green-500',
  5: 'bg-teal-500',
};

const levelBorderColors: Record<MaturityLevel, string> = {
  1: 'border-red-500',
  2: 'border-orange-500',
  3: 'border-yellow-500',
  4: 'border-green-500',
  5: 'border-teal-500',
};

export const PMSkillAssessment = () => {
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentStep, setCurrentStep] = useState(0);
  const [results, setResults] = useState<AssessmentResult[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const currentArea = knowledgeAreas[currentStep];
  const currentResult = results.find((r) => r.areaId === currentArea?.id);
  const progress = ((currentStep + 1) / knowledgeAreas.length) * 100;

  const handleStart = () => {
    setPhase('assessment');
    setCurrentStep(0);
    setResults([]);
  };

  const handleSelectLevel = (level: MaturityLevel) => {
    setResults((prev) => {
      const existing = prev.filter((r) => r.areaId !== currentArea.id);
      return [...existing, { areaId: currentArea.id, level }];
    });
  };

  const handleNext = () => {
    if (currentStep < knowledgeAreas.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setPhase('results');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleRetake = () => {
    setPhase('intro');
    setCurrentStep(0);
    setResults([]);
  };

  const handleDownloadReport = async () => {
    if (!reportRef.current) return;
    
    setIsExporting(true);
    try {
      await exportToPdf(reportRef.current, 'PM-Skill-Assessment-Report');
      toast.success('Report downloaded successfully');
    } catch (error) {
      toast.error('Failed to generate PDF');
      console.error(error);
    } finally {
      setIsExporting(false);
    }
  };

  const getStrengths = () => {
    return results
      .filter((r) => r.level >= 4)
      .map((r) => ({
        ...r,
        area: knowledgeAreas.find((a) => a.id === r.areaId)!,
      }))
      .sort((a, b) => b.level - a.level);
  };

  const getFocusAreas = () => {
    return results
      .filter((r) => r.level <= 2)
      .map((r) => ({
        ...r,
        area: knowledgeAreas.find((a) => a.id === r.areaId)!,
      }))
      .sort((a, b) => a.level - b.level);
  };

  // Intro Screen
  if (phase === 'intro') {
    return (
      <Card className="border-0 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <ClipboardList className="h-8 w-8" />
            <h2 className="text-2xl font-bold">PM Skill Assessment</h2>
          </div>
          <p className="text-teal-100">Evaluate your project management competencies</p>
        </div>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="text-3xl font-bold text-teal-600">9</div>
              <div className="text-sm text-muted-foreground">Knowledge Areas</div>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="text-3xl font-bold text-teal-600">5</div>
              <div className="text-sm text-muted-foreground">Maturity Levels</div>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="text-3xl font-bold text-teal-600">~5</div>
              <div className="text-sm text-muted-foreground">Minutes</div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">What you'll assess:</h3>
            <div className="grid grid-cols-2 gap-2">
              {knowledgeAreas.map((area) => (
                <div key={area.id} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{area.icon}</span>
                  <span>{area.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          <Button 
            onClick={handleStart} 
            className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white"
            size="lg"
          >
            Start Assessment
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Assessment Screen
  if (phase === 'assessment') {
    return (
      <Card className="border-0 shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-4 text-white">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-bold">PM Skill Assessment</h2>
            <span className="text-sm font-medium bg-white/20 px-2 py-1 rounded">
              {currentStep + 1}/{knowledgeAreas.length}
            </span>
          </div>
          <p className="text-sm text-teal-100 mb-3">Evaluate your project management competencies</p>
          <Progress value={progress} className="h-2 bg-white/20" />
        </div>
        
        <CardContent className="p-6 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-4xl">{currentArea.icon}</span>
            <h3 className="text-xl font-bold text-foreground">{currentArea.name}</h3>
            <p className="text-sm text-muted-foreground">{currentArea.description}</p>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Rate your current proficiency
            </h4>
            
            <div className="space-y-2">
              {maturityLevels.map((level) => {
                const isSelected = currentResult?.level === level.level;
                
                return (
                  <button
                    key={level.level}
                    onClick={() => handleSelectLevel(level.level)}
                    className={cn(
                      'w-full p-4 rounded-lg border-2 text-left transition-all duration-200',
                      isSelected
                        ? cn('bg-teal-50 dark:bg-teal-900/20', levelBorderColors[level.level])
                        : 'border-border hover:border-muted-foreground/50 hover:bg-muted/50'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        'flex items-center justify-center w-7 h-7 rounded-full text-white text-sm font-bold shrink-0',
                        levelColors[level.level]
                      )}>
                        {isSelected ? <Check className="h-4 w-4" /> : level.level}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-foreground">{level.label}</div>
                        <div className="text-sm text-muted-foreground">{level.description}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={!currentResult}
              className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white"
            >
              {currentStep === knowledgeAreas.length - 1 ? 'View Results' : 'Next'}
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Results Screen
  const strengths = getStrengths();
  const focusAreas = getFocusAreas();

  return (
    <Card className="border-0 shadow-lg overflow-hidden">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-6 text-white">
        <h2 className="text-2xl font-bold">Your Competency Profile</h2>
        <p className="text-teal-100">Based on your self-assessment across 9 knowledge areas</p>
      </div>
      
      <div ref={reportRef} className="bg-background">
        <CardContent className="p-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Radar Chart */}
            <div className="bg-card rounded-lg border p-4">
              <h3 className="font-semibold text-foreground mb-4">Competency Map</h3>
              <CompetencyRadarChart results={results} />
            </div>
            
            {/* Strengths & Focus Areas */}
            <div className="space-y-6">
              {/* Strengths */}
              <div className="bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-200 dark:border-green-900/30 p-4">
                <h3 className="font-semibold text-green-700 dark:text-green-400 mb-3">
                  ✓ Strengths
                </h3>
                {strengths.length > 0 ? (
                  <ul className="space-y-2">
                    {strengths.map((item) => (
                      <li key={item.areaId} className="flex items-center gap-2 text-sm">
                        <span>{item.area.icon}</span>
                        <span className="text-foreground">{item.area.name}</span>
                        <span className={cn(
                          'ml-auto px-2 py-0.5 rounded text-xs font-medium text-white',
                          levelColors[item.level]
                        )}>
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No areas scored at Proficient (4) or Expert (5) level yet.
                  </p>
                )}
              </div>
              
              {/* Focus Areas */}
              <div className="bg-amber-50 dark:bg-amber-900/10 rounded-lg border border-amber-200 dark:border-amber-900/30 p-4">
                <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-3">
                  ⚡ Focus Areas
                </h3>
                {focusAreas.length > 0 ? (
                  <ul className="space-y-2">
                    {focusAreas.map((item) => (
                      <li key={item.areaId} className="flex items-center gap-2 text-sm">
                        <span>{item.area.icon}</span>
                        <span className="text-foreground">{item.area.name}</span>
                        <span className={cn(
                          'ml-auto px-2 py-0.5 rounded text-xs font-medium text-white',
                          levelColors[item.level]
                        )}>
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Great job! No areas need immediate attention.
                  </p>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </div>
      
      <CardContent className="p-6 pt-0">
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button variant="outline" onClick={handleRetake}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Retake Assessment
          </Button>
          <Button 
            onClick={handleDownloadReport}
            disabled={isExporting}
            className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white"
          >
            <Download className="mr-2 h-4 w-4" />
            {isExporting ? 'Generating PDF...' : 'Download Report'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
