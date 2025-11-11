'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
  color?: 'primary' | 'blue' | 'green' | 'purple';
}

export default function ProgressBar({
  value,
  max = 100,
  className = '',
  showLabel = true,
  color = 'blue'
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const colors = {
    primary: 'bg-blue-600',
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    purple: 'bg-purple-600',
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="relative w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${colors[color]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
      {showLabel && (
        <p className="text-xs text-gray-600 mt-1.5 font-medium">
          {Math.round(percentage)}%
        </p>
      )}
    </div>
  );
}
