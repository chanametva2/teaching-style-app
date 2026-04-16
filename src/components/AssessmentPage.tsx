import React, { useState, useMemo } from 'react';
import { questions } from '../data/questions';

const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

interface AssessmentPageProps {
  onSubmit: (answers: Record<number, number>) => void;
  onBack: () => void;
}

const likertLabels = [
  'ไม่ตรงกับฉันเลย',
  'ค่อนข้างไม่ตรง',
  'ปานกลาง',
  'ค่อนข้างตรง',
  'ตรงกับฉันมาก',
];

export const AssessmentPage: React.FC<AssessmentPageProps> = ({ onSubmit, onBack }) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showValidation, setShowValidation] = useState(false);

  const shuffledQuestions = useMemo(() => shuffleArray(questions), []);

  const currentQ = shuffledQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / shuffledQuestions.length) * 100;

  const handleAnswer = (questionIndex: number, value: number) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: value }));
    setShowValidation(false);
    if (currentIndex < shuffledQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < shuffledQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (answeredCount < shuffledQuestions.length) {
      setShowValidation(true);
      const firstUnanswered = shuffledQuestions.find(q => !answers[q.index]);
      if (firstUnanswered) {
        const idx = shuffledQuestions.indexOf(firstUnanswered);
        setCurrentIndex(idx);
      }
      return;
    }
    const answerMap: Record<number, number> = {};
    shuffledQuestions.forEach(q => {
      answerMap[q.index] = answers[q.index] ?? 1;
    });
    onSubmit(answerMap);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={onBack}
              className="text-gray-600 hover:text-gray-800 flex items-center gap-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              กลับ
            </button>
            <span className="text-gray-600 text-sm">
              {answeredCount} / {shuffledQuestions.length} ข้อ
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {currentQ && (
          <div className="card mb-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-gray-500 text-sm">
                ข้อ {currentIndex + 1} จาก {shuffledQuestions.length}
              </span>
            </div>

            <p className="text-lg text-gray-800 mb-6 leading-relaxed">
              {currentQ.text}
            </p>

            <div className="flex justify-center gap-2 flex-wrap">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  onClick={() => handleAnswer(currentQ.index, value)}
                  className={`w-14 h-14 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                    answers[currentQ.index] === value
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  <span className="font-bold text-lg">{value}</span>
                  <span className="text-xs text-center mt-0.5 opacity-80">
                    {likertLabels[value - 1].split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>

            {showValidation && !answers[currentQ.index] && (
              <p className="text-red-600 text-sm text-center mt-4">
                กรุณาเลือกคำตอบสำหรับข้อนี้
              </p>
            )}
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`px-4 py-2 rounded-lg ${
              currentIndex === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            ← ข้อก่อนหน้า
          </button>
          <span className="text-gray-600">
            {currentIndex + 1} / {shuffledQuestions.length}
          </span>
          <button
            onClick={handleNext}
            disabled={currentIndex === shuffledQuestions.length - 1}
            className={`px-4 py-2 rounded-lg ${
              currentIndex === shuffledQuestions.length - 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            ข้อถัดไป →
          </button>
        </div>

        {showValidation && answeredCount < shuffledQuestions.length && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-red-700 text-sm">
              กรุณาตอบให้ครบทุกข้อ ({answeredCount}/{shuffledQuestions.length} ข้อ)
            </p>
          </div>
        )}

        <button
          onClick={handleSubmit}
          className="btn-primary w-full text-lg"
        >
          ดูผลลัพธ์
        </button>

        <div className="mt-8">
          <h3 className="text-sm font-medium text-gray-600 mb-3">ข้อที่ตอบแล้ว</h3>
          <div className="flex flex-wrap gap-1">
            {shuffledQuestions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded text-xs font-medium transition-colors ${
                  answers[q.index]
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
