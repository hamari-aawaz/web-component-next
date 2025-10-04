"use client";
import React, { useState } from "react";

type Question = {
  id: string;
  text: string;
  options?: string[];
};

type SurveyFormProps = {
  title: string;
  subtitle?: string;
  questions: Question[];
  onSubmit?: (answers: Record<string, string>) => void;
};

export default function SurveyForm({ title, subtitle, questions, onSubmit }: SurveyFormProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [current, setCurrent] = useState(0);
  const [showPoll, setShowPoll] = useState(false);

  const q = questions[current];

  // Debug log for visibility
  console.log("Current question:", q);
  console.log("Answers so far:", answers);

  if (!questions || questions.length === 0 || !q) {
    return (
      <div className="bg-red-900 p-6 rounded shadow w-full max-w-xl text-white">
        <h2 className="text-2xl font-bold mb-2">{title}</h2>
        {subtitle && <div className="text-lg mb-6">{subtitle}</div>}
        <div>No questions available.</div>
      </div>
    );
  }

  const handleOptionSelect = (opt: string) => {
    setAnswers(prev => ({ ...prev, [q.id]: opt }));
    setShowPoll(true);
  };

  const handleNext = () => {
    setShowPoll(false);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      if (onSubmit) onSubmit(answers);
      alert("Survey completed!\n" + JSON.stringify(answers, null, 2));
    }
  };

  return (
    <div className="bg-gradient-to-br from-red-900 via-red-800 to-red-900 min-h-[80vh] p-8 rounded-2xl shadow-2xl w-full max-w-2xl mx-auto flex flex-col items-center justify-center">
      <h2 className="text-3xl font-extrabold mb-2 tracking-tight text-white drop-shadow">{title}</h2>
      {subtitle && <div className="text-lg mb-8 text-red-200">{subtitle}</div>}
      {/* Modern glassmorphism post card */}
      <div
        className="mb-8 rounded-2xl shadow-xl p-8 w-full backdrop-blur-md bg-white/10 border border-red-300"
        style={{
          backgroundImage: "url('https://www.transparenttextures.com/patterns/wood.png')",
          backgroundBlendMode: "overlay",
          backgroundSize: "cover",
        }}
      >
        <div className="font-semibold mb-4 whitespace-pre-line text-white text-xl">{q.text}</div>
        {q.options && !showPoll && (
          <div className="space-y-4">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                className={`w-full text-left px-6 py-3 rounded-xl border border-red-400 bg-red-700/80 hover:bg-red-600/90 transition text-white font-medium shadow-md focus:outline-none focus:ring-2 focus:ring-red-300 ${
                  answers[q.id] === opt ? "ring-4 ring-red-400" : ""
                }`}
                onClick={() => handleOptionSelect(opt)}
                disabled={!!answers[q.id]}
              >
                {opt}
              </button>
            ))}
          </div>
        )}
        {/* Show only user's selected option as 100% */}
        {showPoll && q.options && (
          <div className="mt-8">
            <div className="font-bold mb-4 text-white text-lg">Your Response:</div>
            {q.options.map((opt, idx) => (
              <div key={idx} className="flex items-center mb-4">
                <span className={`w-2/5 ${answers[q.id] === opt ? "font-bold text-red-200" : "text-white/70"}`}>{opt}</span>
                <div className="flex-1 mx-2 bg-red-800/70 rounded h-5">
                  {answers[q.id] === opt && (
                    <div
                      className="bg-gradient-to-r from-red-500 to-red-700 h-5 rounded"
                      style={{ width: `100%` }}
                    />
                  )}
                </div>
                <span className="w-12 text-right text-white">
                  {answers[q.id] === opt ? "100%" : ""}
                </span>
              </div>
            ))}
            <button
              className="mt-8 bg-gradient-to-r from-red-600 to-red-800 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
              onClick={handleNext}
            >
              {current < questions.length - 1 ? "Next Question" : "Finish Survey"}
            </button>
          </div>
        )}
      </div>
      <div className="text-right text-sm text-red-200 w-full">
        Question {current + 1} of {questions.length}
      </div>
    </div>
  );
}





