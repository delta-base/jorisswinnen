import { useState, useCallback } from 'react';
import { Upload, FileSpreadsheet, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DataDropZoneProps {
  onDataDrop: () => void;
}

export const DataDropZone = ({ onDataDrop }: DataDropZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      onDataDrop();
      
      setTimeout(() => {
        setIsComplete(false);
      }, 2000);
    }, 1500);
  }, [onDataDrop]);

  const handleClick = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
      onDataDrop();
      
      setTimeout(() => {
        setIsComplete(false);
      }, 2000);
    }, 1500);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className={cn(
        'border-2 border-dashed rounded-xl p-6 transition-all duration-300 cursor-pointer',
        'flex flex-col items-center justify-center gap-3 min-h-[140px]',
        isDragging && 'border-primary bg-primary/5 scale-[1.02]',
        isProcessing && 'border-status-amber bg-status-amber/5',
        isComplete && 'border-status-green bg-status-green/5',
        !isDragging && !isProcessing && !isComplete && 'border-border hover:border-primary/50 hover:bg-secondary/30'
      )}
    >
      {isComplete ? (
        <>
          <div className="p-3 rounded-full bg-status-green/10">
            <Check className="h-8 w-8 text-status-green" />
          </div>
          <p className="text-sm font-medium text-status-green">Data imported successfully!</p>
        </>
      ) : isProcessing ? (
        <>
          <div className="p-3 rounded-full bg-status-amber/10 animate-pulse">
            <FileSpreadsheet className="h-8 w-8 text-status-amber" />
          </div>
          <p className="text-sm font-medium text-status-amber">Processing data...</p>
        </>
      ) : (
        <>
          <div className="p-3 rounded-full bg-primary/10">
            <Upload className="h-8 w-8 text-primary" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">Drop CSV here</p>
            <p className="text-xs text-muted-foreground mt-1">Or click to simulate import</p>
          </div>
        </>
      )}
    </div>
  );
};
