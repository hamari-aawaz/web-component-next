"use client";
import { surveyStore } from '../data/surveyStore';
import { useEffect, useState } from 'react';

type SurveyResultsProps = {
  questionId: string;
  options: string[];
};

type ResultData = {
  [key: string]: number;
};

export default function SurveyResults({ questionId, options }: SurveyResultsProps) {
  const [results, setResults] = useState<ResultData>({});
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const resultData = surveyStore.getResults(questionId);
      const totalResponses = surveyStore.getTotalResponses();
      setResults(resultData);
      setTotal(totalResponses);
    } catch (err) {
      setError('Failed to load results');
      console.error('Error loading survey results:', err);
    }
  }, [questionId]);

  if (error) {
    return <div className="text-red-300">{error}</div>;
  }

  return (
    <div className="space-y-4">
      {options.map((option) => {
        const count = results[option] || 0;
        const percentage = total ? Math.round((count / total) * 100) : 0;
        
        return (
          <div key={option} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-red-200 flex-1 pr-4">{option}</span>
              <span className="text-red-300 whitespace-nowrap">
                {count} ({percentage}%)
              </span>
            </div>
            <div className="h-2 bg-red-950/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-red-500 to-red-600 histogram-bar transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
