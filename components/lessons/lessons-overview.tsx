'use client';

import Link from 'next/link';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import type { UnitWithProgress } from '@/types';

interface LessonsOverviewProps {
  units: UnitWithProgress[];
}

export default function LessonsOverview({ units }: LessonsOverviewProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Öğrenme Yolu</h1>
        <p className="text-lg text-gray-600">
          7. sınıf matematik müfredatını sırayla tamamlayın
        </p>
      </div>

      {/* Path Container */}
      <div className="relative">
        {/* Path Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block" />

        {/* Units Path */}
        <div className="space-y-8">
          {units.map((unit, index) => {
            const isLast = index === units.length - 1;
            const isCompleted = unit.progress !== undefined && unit.progress >= 100;

            return (
              <div key={unit.id} className="relative">
                <Link href={`/units/${unit.id}`}>
                  <div className="flex items-start gap-6 group cursor-pointer">
                    {/* Path Node */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all ${
                          isCompleted
                            ? 'bg-blue-600 border-blue-600'
                            : 'bg-white border-blue-600 group-hover:bg-blue-50'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-8 h-8 text-white" />
                        ) : (
                          <span className="text-xl font-bold text-blue-600">
                            {unit.unit_number}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content Card */}
                    <div className="flex-1 bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-600 hover:shadow-md transition-all group-hover:bg-gray-50">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                              Ünite {unit.unit_number}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {unit.title}
                          </h3>
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {unit.description}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            isCompleted ? 'bg-blue-100' : 'bg-gray-100 group-hover:bg-blue-100'
                          } transition-colors`}>
                            <BookOpen className={`w-5 h-5 ${
                              isCompleted ? 'text-blue-600' : 'text-gray-600 group-hover:text-blue-600'
                            } transition-colors`} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Connector Line (not for last item) */}
                {!isLast && (
                  <div className="absolute left-8 top-16 w-0.5 h-8 bg-gray-200 hidden md:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
