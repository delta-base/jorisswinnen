import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { AssessmentResult } from '@/types/skillAssessment';
import { knowledgeAreas, organizationalAverages } from '@/data/skillAssessmentData';

interface CompetencyRadarChartProps {
  results: AssessmentResult[];
  showOrgAverage?: boolean;
}

export const CompetencyRadarChart = ({ results, showOrgAverage = true }: CompetencyRadarChartProps) => {
  const chartData = knowledgeAreas.map((area) => {
    const result = results.find((r) => r.areaId === area.id);
    const orgAvg = organizationalAverages[area.id];
    
    return {
      subject: area.name.replace(' Management', ''),
      score: result?.level || 0,
      orgAverage: orgAvg || 0,
      fullMark: 5,
    };
  });

  return (
    <ResponsiveContainer width="100%" height={350}>
      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={chartData}>
        <PolarGrid stroke="hsl(var(--border))" />
        <PolarAngleAxis 
          dataKey="subject" 
          tick={{ 
            fill: 'hsl(var(--foreground))', 
            fontSize: 11,
            fontWeight: 500,
          }} 
        />
        <PolarRadiusAxis 
          angle={30} 
          domain={[0, 5]} 
          tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
          tickCount={6}
        />
        <Radar
          name="Your Score"
          dataKey="score"
          stroke="hsl(180, 70%, 45%)"
          fill="hsl(180, 70%, 45%)"
          fillOpacity={0.4}
          strokeWidth={2}
        />
        {showOrgAverage && (
          <Radar
            name="Org. Average"
            dataKey="orgAverage"
            stroke="hsl(var(--muted-foreground))"
            fill="hsl(var(--muted-foreground))"
            fillOpacity={0.15}
            strokeWidth={1}
            strokeDasharray="5 5"
          />
        )}
        <Legend 
          wrapperStyle={{ 
            paddingTop: '20px',
            fontSize: '12px',
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
};
