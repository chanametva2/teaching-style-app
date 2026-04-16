import { useState } from 'react';
import { IntroPage } from './components/IntroPage';
import { AssessmentPage } from './components/AssessmentPage';
import { ResultsPage } from './components/ResultsPage';
import { calculateScores } from './data/scoring';
import { buildPayload, submitResults } from './services/submission';
import type { TeachingResults } from './data/scoring';

type Page = 'intro' | 'assessment' | 'results';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('intro');
  const [results, setResults] = useState<TeachingResults | null>(null);
  const [rawAnswers, setRawAnswers] = useState<Record<number, number>>({});
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleStartAssessment = () => {
    setCurrentPage('assessment');
  };

  const handleSubmitAssessment = (answers: Record<number, number>) => {
    setRawAnswers(answers);
    const scoreResults = calculateScores(answers);
    setResults(scoreResults);
    setCurrentPage('results');
  };

  const handleAccuracySubmit = (accuracy: number) => {
    if (!results) return;
    setSubmissionStatus('submitting');
    const payload = buildPayload(rawAnswers, accuracy);
    submitResults(payload)
      .then(() => setSubmissionStatus('success'))
      .catch(() => setSubmissionStatus('error'));
  };

  const handleBack = () => {
    setCurrentPage('intro');
  };

  const handleRestart = () => {
    setResults(null);
    setRawAnswers({});
    setSubmissionStatus('idle');
    setCurrentPage('intro');
  };

  return (
    <div className="min-h-screen">
      {currentPage === 'intro' && (
        <IntroPage onStart={handleStartAssessment} />
      )}
      {currentPage === 'assessment' && (
        <AssessmentPage onSubmit={handleSubmitAssessment} onBack={handleBack} />
      )}
      {currentPage === 'results' && results && (
        <ResultsPage
          results={results}
          submissionStatus={submissionStatus}
          onAccuracySubmit={handleAccuracySubmit}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
