'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'bordered' | 'elevated' | 'gradient' | 'glass';
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = '',
  variant = 'default',
  hover = false,
  onClick
}: CardProps) {
  const variants = {
    default: 'bg-white border border-gray-200',
    bordered: 'bg-white border-2 border-gray-300',
    elevated: 'bg-white border border-gray-100 shadow-md',
    gradient: 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border border-purple-100',
    glass: 'bg-white/80 backdrop-blur-lg border border-white/20 shadow-lg',
  };

  return (
    <motion.div
      className={`rounded-xl p-6 ${variants[variant]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      whileHover={hover ? { y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' } : {}}
      whileTap={onClick ? { scale: 0.99 } : {}}
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
