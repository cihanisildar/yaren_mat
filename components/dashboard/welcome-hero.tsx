'use client';

import { BookOpen, BarChart3, Award } from 'lucide-react';

export default function WelcomeHero() {
  return (
    <div className="border-b border-gray-200 pb-8 mb-8">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 tracking-tight">
          Matematik Eğitimi
        </h1>
        <p className="text-lg text-gray-600">
          7. sınıf matematik müfredatına uyumlu, kapsamlı öğrenme platformu
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border-l-4 border-blue-600 pl-6">
          <div className="mb-3">
            <BookOpen className="w-6 h-6 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">6</p>
          <p className="text-sm text-gray-600 font-medium">Matematik Ünitesi</p>
        </div>

        <div className="border-l-4 border-blue-600 pl-6">
          <div className="mb-3">
            <BarChart3 className="w-6 h-6 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">∞</p>
          <p className="text-sm text-gray-600 font-medium">Sınırsız Test</p>
        </div>

        <div className="border-l-4 border-blue-600 pl-6">
          <div className="mb-3">
            <Award className="w-6 h-6 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">+10</p>
          <p className="text-sm text-gray-600 font-medium">Puan / Soru</p>
        </div>
      </div>
    </div>
  );
}
