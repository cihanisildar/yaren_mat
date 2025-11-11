'use client';

import { useState } from 'react';
import { HelpCircle, Send, CheckCircle, Clock, Eye } from 'lucide-react';
import Button from '@/components/ui/button';
import { submitQuestion } from '@/lib/actions/questions';
import type { Unit } from '@/types';

interface QuestionSubmitFormProps {
  units: Unit[];
  submittedQuestions: {
    id: string;
    question_text: string;
    notes: string | null;
    status: string;
    created_at: string;
    units: { title: string } | null;
  }[];
  userId: string;
}

export default function QuestionSubmitForm({ units, submittedQuestions, userId }: QuestionSubmitFormProps) {
  const [unitId, setUnitId] = useState<string>('');
  const [questionText, setQuestionText] = useState('');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSuccess(false);
    setError('');

    const result = await submitQuestion(
      userId,
      unitId || null,
      questionText,
      notes || null
    );

    if (result.success) {
      setSuccess(true);
      setQuestionText('');
      setNotes('');
      setUnitId('');
      setTimeout(() => setSuccess(false), 5000);
    } else {
      setError(result.error || 'Bir hata oluştu');
    }

    setIsLoading(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3 h-3" />
            Beklemede
          </span>
        );
      case 'reviewed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
            <Eye className="w-3 h-3" />
            İncelendi
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700 border border-green-200">
            <CheckCircle className="w-3 h-3" />
            Onaylandı
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Soru Sor</h1>
            <p className="text-lg text-gray-600 mt-1">Anlamadığın bir konu mu var? Sormaktan çekinme!</p>
          </div>
        </div>
      </div>

      {/* Submit Form */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Yeni Soru Gönder</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Konu (Opsiyonel)
            </label>
            <select
              value={unitId}
              onChange={(e) => setUnitId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors bg-white"
            >
              <option value="">Genel</option>
              {units.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  Ünite {unit.unit_number}: {unit.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sorun Nedir? *
            </label>
            <textarea
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Anlamadığın konuyu veya soruyu buraya yaz..."
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors min-h-[120px] resize-y"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ek Notlar (Opsiyonel)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Varsa ek bilgiler buraya..."
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors min-h-[80px] resize-y"
            />
          </div>

          {success && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
              <CheckCircle className="w-5 h-5 inline mr-2" />
              Sorun başarıyla gönderildi! En kısa sürede cevap vereceğiz.
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isLoading}
            className="w-full"
          >
            <Send className="w-5 h-5" />
            Soruyu Gönder
          </Button>
        </form>
      </div>

      {/* Submitted Questions */}
      {submittedQuestions.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Gönderdiğin Sorular</h2>

          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="divide-y divide-gray-200">
              {submittedQuestions.map((question) => (
                <div
                  key={question.id}
                  className="p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1 min-w-0">
                      {question.units && (
                        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2 inline-block">
                          {question.units.title}
                        </span>
                      )}
                      <p className="text-gray-900 font-semibold mb-2">{question.question_text}</p>
                      {question.notes && (
                        <p className="text-sm text-gray-600 mb-3">{question.notes}</p>
                      )}
                      <p className="text-xs text-gray-500">
                        {new Date(question.created_at).toLocaleDateString('tr-TR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      {getStatusBadge(question.status)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
