'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, XCircle, ArrowRight, Trophy } from 'lucide-react';
import Button from '@/components/ui/button';
import ProgressBar from '@/components/ui/progress-bar';
import { saveQuizAttempt, updateUserProgress } from '@/lib/actions/quiz';
import type { Unit, Question } from '@/types';

interface QuizInterfaceProps {
  unit: Unit;
  questions: Question[];
  userId: string;
}

export default function QuizInterface({ unit, questions, userId }: QuizInterfaceProps) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const correct = selectedAnswer.toLowerCase().trim() === currentQuestion.correct_answer.toLowerCase().trim();
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setScore(score + currentQuestion.points);
      setCorrectCount(correctCount + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer('');
      setShowResult(false);
      setIsCorrect(false);
    } else {
      handleFinishQuiz();
    }
  };

  const handleFinishQuiz = async () => {
    setIsSaving(true);
    setSaveError(null);

    const finalScore = score + (isCorrect ? currentQuestion.points : 0);
    const finalCorrect = correctCount + (isCorrect ? 1 : 0);

    // Save quiz attempt
    const attemptResult = await saveQuizAttempt(
      userId,
      unit.id,
      questions.length,
      finalCorrect,
      finalScore
    );

    if (!attemptResult.success) {
      console.error('Failed to save quiz attempt:', attemptResult.error);
      setSaveError(attemptResult.error || 'Test sonucu kaydedilemedi. Lütfen tekrar deneyin.');
      setIsSaving(false);
      return;
    }

    // Update user progress
    const progressResult = await updateUserProgress(
      userId,
      unit.id,
      finalScore,
      true
    );

    if (!progressResult.success) {
      console.error('Failed to update progress:', progressResult.error);
      // Don't block completion if progress update fails, but log it
    }

    setIsSaving(false);
    setIsFinished(true);
  };

  // Show error if save failed
  if (saveError) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white border border-red-200 rounded-lg p-8 text-center">
          <div className="inline-block p-6 bg-red-100 rounded-full mb-6">
            <XCircle className="w-12 h-12 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Hata Oluştu</h2>
          <p className="text-red-600 mb-6">{saveError}</p>
          <div className="text-sm text-gray-600 mb-6 space-y-2">
            <p><strong>Çözüm:</strong></p>
            <ol className="list-decimal list-inside space-y-1 ml-2">
              <li>Supabase Dashboard → SQL Editor'e gidin</li>
              <li><code className="bg-gray-100 px-2 py-1 rounded">docs/fix-missing-profiles.sql</code> dosyasını çalıştırın</li>
              <li>Bu script eksik kullanıcı profillerini oluşturacaktır</li>
            </ol>
          </div>
          <Button onClick={() => router.push('/dashboard')}>
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const finalScore = score + (isCorrect && currentQuestionIndex === questions.length - 1 ? currentQuestion.points : 0);
    const finalCorrect = correctCount + (isCorrect && currentQuestionIndex === questions.length - 1 ? 1 : 0);
    const percentage = (finalCorrect / questions.length) * 100;

    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-lg p-8 md:p-12 text-center">
          <div className="inline-block p-6 bg-blue-600 rounded-full mb-6">
            <Trophy className="w-12 h-12 text-white" />
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-3">Tebrikler!</h2>
          <p className="text-lg text-gray-600 mb-8">Testi tamamladın!</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <p className="text-3xl font-bold text-blue-600">{finalScore}</p>
              <p className="text-sm text-gray-600 mt-1">Toplam Puan</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <p className="text-3xl font-bold text-green-600">{finalCorrect}/{questions.length}</p>
              <p className="text-sm text-gray-600 mt-1">Doğru Cevap</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <p className="text-3xl font-bold text-blue-600">{Math.round(percentage)}%</p>
              <p className="text-sm text-gray-600 mt-1">Başarı Oranı</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" onClick={() => router.push('/dashboard')}>
              Ana Sayfaya Dön
            </Button>
            <Button variant="secondary" size="lg" onClick={() => router.push(`/units/${unit.id}`)}>
              Üniteye Dön
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">{unit.title}</h2>
          <span className="text-sm font-semibold text-blue-600">
            Soru {currentQuestionIndex + 1} / {questions.length}
          </span>
        </div>
        <ProgressBar value={progress} color="blue" showLabel={false} />
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-gray-600">Toplam Puan: {score}</span>
          <span className="text-sm text-gray-600">Doğru: {correctCount}</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
        <div className="mb-6">
          <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium mb-4">
            {currentQuestion.difficulty === 'easy' && 'Kolay'}
            {currentQuestion.difficulty === 'medium' && 'Orta'}
            {currentQuestion.difficulty === 'hard' && 'Zor'}
          </span>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {currentQuestion.question_text}
          </h3>
          <p className="text-sm text-gray-600">{currentQuestion.points} puan</p>
        </div>

        {/* Answer Options */}
        <div className="space-y-3">
          {currentQuestion.question_type === 'multiple_choice' && currentQuestion.options && (
            <>
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-lg text-left font-medium transition-all ${
                    showResult
                      ? option === currentQuestion.correct_answer
                        ? 'bg-green-50 border-2 border-green-500 text-green-900'
                        : selectedAnswer === option
                        ? 'bg-red-50 border-2 border-red-500 text-red-900'
                        : 'bg-gray-50 border-2 border-gray-200 text-gray-600'
                      : selectedAnswer === option
                      ? 'bg-blue-50 border-2 border-blue-500 text-blue-900'
                      : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && option === currentQuestion.correct_answer && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {showResult && selectedAnswer === option && option !== currentQuestion.correct_answer && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </button>
              ))}
            </>
          )}

          {currentQuestion.question_type === 'true_false' && (
            <>
              {['Doğru', 'Yanlış'].map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-lg text-left font-medium transition-all ${
                    showResult
                      ? option === currentQuestion.correct_answer
                        ? 'bg-green-50 border-2 border-green-500 text-green-900'
                        : selectedAnswer === option
                        ? 'bg-red-50 border-2 border-red-500 text-red-900'
                        : 'bg-gray-50 border-2 border-gray-200 text-gray-600'
                      : selectedAnswer === option
                      ? 'bg-blue-50 border-2 border-blue-500 text-blue-900'
                      : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && option === currentQuestion.correct_answer && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {showResult && selectedAnswer === option && option !== currentQuestion.correct_answer && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </button>
              ))}
            </>
          )}

          {currentQuestion.question_type === 'fill_blank' && (
            <input
              type="text"
              value={selectedAnswer}
              onChange={(e) => handleAnswerSelect(e.target.value)}
              disabled={showResult}
              placeholder="Cevabını yaz..."
              className={`w-full p-4 rounded-lg border-2 font-medium ${
                showResult
                  ? isCorrect
                    ? 'border-green-500 bg-green-50 text-green-900'
                    : 'border-red-500 bg-red-50 text-red-900'
                  : 'border-gray-200 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
              }`}
            />
          )}
        </div>

        {/* Explanation */}
        {showResult && currentQuestion.explanation && (
          <div
            className={`mt-6 p-4 rounded-lg border ${
              isCorrect ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-200'
            }`}
          >
            <p className="font-semibold text-gray-900 mb-2">
              {isCorrect ? 'Doğru!' : 'Açıklama:'}
            </p>
            <p className="text-gray-700">{currentQuestion.explanation}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex gap-4">
          {!showResult ? (
            <Button
              variant="primary"
              size="lg"
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer}
              className="flex-1"
            >
              Cevabı Kontrol Et
            </Button>
          ) : (
            <Button
              variant="secondary"
              size="lg"
              onClick={handleNextQuestion}
              isLoading={isSaving}
              className="flex-1"
            >
              {currentQuestionIndex < questions.length - 1 ? (
                <>
                  Sonraki Soru
                  <ArrowRight className="w-5 h-5" />
                </>
              ) : (
                'Testi Bitir'
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
