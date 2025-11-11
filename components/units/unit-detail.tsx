'use client';

import { BookOpen, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/button';
import type { Unit, Lesson } from '@/types';

interface UnitDetailProps {
  unit: Unit;
  lessons: Lesson[];
}

export default function UnitDetail({ unit, lessons }: UnitDetailProps) {
  return (
    <div className="space-y-8">
      {/* Unit Header */}
      <div className="border-b border-gray-200 pb-6">
        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2 inline-block">
          Ünite {unit.unit_number}
        </span>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">{unit.title}</h1>
        <p className="text-lg text-gray-600">{unit.description}</p>
      </div>

      {/* Lessons Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Dersler</h2>

        <div className="space-y-4">
          {lessons.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <p className="text-gray-600">
                Bu ünite için henüz ders eklenmemiş.
              </p>
            </div>
          ) : (
            lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-600 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-gray-600" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-gray-900">
                        {lesson.title}
                      </h3>
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Ders {index + 1}
                      </span>
                    </div>

                    <div
                      className="prose prose-sm max-w-none text-gray-600"
                      dangerouslySetInnerHTML={{ __html: lesson.content }}
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Start Quiz CTA */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Hazır mısın?
        </h3>
        <p className="text-gray-600 mb-6">
          Öğrendiklerini test et ve puan kazan! Her doğru cevap için puan kazanacaksın.
        </p>
        <div className="flex justify-center">
          <Link href={`/quiz/${unit.id}`}>
            <Button variant="primary" size="lg">
              <PlayCircle className="w-5 h-5" />
              Hemen Teste Başla
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
