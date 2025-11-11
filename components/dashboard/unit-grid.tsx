'use client';

import Link from 'next/link';
import { Calculator, Percent, BarChart3, Shapes, PieChart, Binary, ArrowRight } from 'lucide-react';
import ProgressBar from '@/components/ui/progress-bar';
import type { UnitWithProgress } from '@/types';

interface UnitGridProps {
  units: UnitWithProgress[];
}

const unitIcons: Record<number, typeof Calculator> = {
  1: Binary,
  2: Calculator,
  3: BarChart3,
  4: Percent,
  5: Shapes,
  6: PieChart,
};

export default function UnitGrid({ units }: UnitGridProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Üniteler</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {units.map((unit) => {
          const Icon = unitIcons[unit.unit_number] || Calculator;

          return (
            <Link key={unit.id} href={`/units/${unit.id}`}>
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-600 hover:shadow-md transition-all h-full flex flex-col group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-50 transition-colors">
                    <Icon className="w-6 h-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Ünite {unit.unit_number}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
                      {unit.title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 text-sm leading-relaxed line-clamp-2 flex-grow">
                  {unit.description}
                </p>

                {unit.progress !== undefined && unit.progress > 0 ? (
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-gray-600">İlerleme</span>
                      <span className="text-xs font-semibold text-blue-600">
                        {Math.round(unit.progress)}%
                      </span>
                    </div>
                    <ProgressBar value={unit.progress} color="blue" showLabel={false} />
                  </div>
                ) : (
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-500">
                        Henüz başlanmamış
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
