import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { LearningStopData } from '@/types/projectStatus';

interface LearningStopProps {
  data: LearningStopData;
  onChange?: (data: LearningStopData) => void;
}

export const LearningStop = ({ data, onChange }: LearningStopProps) => {
  const [values, setValues] = useState(data);

  useEffect(() => {
    setValues(data);
  }, [data]);

  const updateValue = (key: keyof LearningStopData, value: number) => {
    const newValues = { ...values, [key]: value };
    setValues(newValues);
    onChange?.(newValues);
  };

  // Calculate sticky positions along triangle edges
  // Triangle vertices: Top (100, 10), Bottom-Left (10, 163), Bottom-Right (190, 163)
  const getProductResultPosition = (val: number) => {
    // Left edge: from top vertex (100, 10) toward bottom-left (10, 163)
    const t = val / 5;
    return {
      x: 100 - (90 * t),
      y: 10 + (153 * t),
    };
  };

  const getProcedureMethodologyPosition = (val: number) => {
    // Bottom edge: from bottom-left (10, 163) toward bottom-right (190, 163)
    const t = val / 5;
    return {
      x: 10 + (180 * t),
      y: 163,
    };
  };

  const getProcessTeamworkPosition = (val: number) => {
    // Right edge: from bottom-right (190, 163) toward top (100, 10)
    const t = val / 5;
    return {
      x: 190 - (90 * t),
      y: 163 - (153 * t),
    };
  };

  const productPos = getProductResultPosition(values.productResult);
  const procedurePos = getProcedureMethodologyPosition(values.procedureMethodology);
  const processPos = getProcessTeamworkPosition(values.processTeamwork);

  return (
    <Card className="border-status-purple/30 bg-status-purple/5">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-bold text-status-purple">
          🛑 LEARNING STOP
          <span className="text-sm font-normal text-muted-foreground ml-2">
            Team Reflection Scoring
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Triangle Visualization (SVG) */}
          <div className="relative w-72 h-64 flex-shrink-0">
            <svg viewBox="0 0 200 190" className="w-full h-full">
              {/* Triangle outline */}
              <polygon
                points="100,15 10,168 190,168"
                fill="none"
                stroke="hsl(var(--status-purple))"
                strokeWidth="2"
              />
              
              {/* Edge lines for visual reference */}
              <line x1="100" y1="15" x2="10" y2="168" stroke="hsl(var(--status-purple))" strokeWidth="1" strokeOpacity="0.3" />
              <line x1="10" y1="168" x2="190" y2="168" stroke="hsl(var(--status-purple))" strokeWidth="1" strokeOpacity="0.3" />
              <line x1="190" y1="168" x2="100" y2="15" stroke="hsl(var(--status-purple))" strokeWidth="1" strokeOpacity="0.3" />

              {/* Yellow sticky markers */}
              {/* Product Result sticky (left edge) */}
              <g transform={`translate(${productPos.x - 12}, ${productPos.y - 12})`}>
                <rect
                  width="24"
                  height="24"
                  rx="2"
                  fill="hsl(48, 96%, 53%)"
                  stroke="hsl(45, 93%, 40%)"
                  strokeWidth="1"
                  className="drop-shadow-md"
                />
                <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="hsl(45, 93%, 25%)">
                  {values.productResult}
                </text>
              </g>

              {/* Procedure Methodology sticky (bottom edge) */}
              <g transform={`translate(${procedurePos.x - 12}, ${procedurePos.y - 12})`}>
                <rect
                  width="24"
                  height="24"
                  rx="2"
                  fill="hsl(48, 96%, 53%)"
                  stroke="hsl(45, 93%, 40%)"
                  strokeWidth="1"
                  className="drop-shadow-md"
                />
                <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="hsl(45, 93%, 25%)">
                  {values.procedureMethodology}
                </text>
              </g>

              {/* Process Teamwork sticky (right edge) */}
              <g transform={`translate(${processPos.x - 12}, ${processPos.y - 12})`}>
                <rect
                  width="24"
                  height="24"
                  rx="2"
                  fill="hsl(48, 96%, 53%)"
                  stroke="hsl(45, 93%, 40%)"
                  strokeWidth="1"
                  className="drop-shadow-md"
                />
                <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="hsl(45, 93%, 25%)">
                  {values.processTeamwork}
                </text>
              </g>
            </svg>

            {/* Axis labels positioned around triangle */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 text-center">
              <span className="font-bold text-blue-700 text-sm">Product</span>
              <span className="text-xs block text-blue-600">Result</span>
            </div>
            <div className="absolute bottom-0 left-0 text-center">
              <span className="font-bold text-blue-700 text-sm">Procedure</span>
              <span className="text-xs block text-blue-600">Methodology</span>
            </div>
            <div className="absolute bottom-0 right-0 text-center">
              <span className="font-bold text-blue-700 text-sm">Process</span>
              <span className="text-xs block text-blue-600">Teamwork</span>
            </div>
          </div>

          {/* Sliders Column */}
          <div className="flex-1 space-y-6 min-w-[220px] w-full">
            {/* Product Result Slider */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex justify-between">
                <span>Product Result</span>
                <span className="text-status-purple font-mono">{values.productResult}/5</span>
              </label>
              <Slider
                value={[values.productResult]}
                min={0}
                max={5}
                step={0.5}
                onValueChange={([v]) => updateValue('productResult', v)}
                className="cursor-pointer"
              />
            </div>

            {/* Procedure Methodology Slider */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex justify-between">
                <span>Procedure Methodology</span>
                <span className="text-status-purple font-mono">{values.procedureMethodology}/5</span>
              </label>
              <Slider
                value={[values.procedureMethodology]}
                min={0}
                max={5}
                step={0.5}
                onValueChange={([v]) => updateValue('procedureMethodology', v)}
                className="cursor-pointer"
              />
            </div>

            {/* Process Teamwork Slider */}
            <div className="space-y-2">
              <label className="text-sm font-semibold flex justify-between">
                <span>Process Teamwork</span>
                <span className="text-status-purple font-mono">{values.processTeamwork}/5</span>
              </label>
              <Slider
                value={[values.processTeamwork]}
                min={0}
                max={5}
                step={0.5}
                onValueChange={([v]) => updateValue('processTeamwork', v)}
                className="cursor-pointer"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
