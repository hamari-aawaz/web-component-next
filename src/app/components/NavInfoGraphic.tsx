"use client";
import { surveyStore } from '../data/surveyStore';

export default function NavInfoGraphic() {
  const totalResponses = surveyStore.getTotalResponses();
  
  return (
    <div className="flex items-center gap-4 bg-red-900/30 px-4 py-2 rounded-lg">
      <div className="text-center">
        <span className="block text-xl font-bold text-red-200">{totalResponses}</span>
        <span className="text-xs text-red-300">Responses</span>
      </div>
      <div className="h-8 w-px bg-red-800" />
      <div className="text-center">
        <span className="block text-xl font-bold text-red-200">
          {Math.round((totalResponses / 10) * 100)}%
        </span>
        <span className="text-xs text-red-300">Progress</span>
      </div>
    </div>
  );
}
