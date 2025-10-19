import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: 'blue' | 'pink' | 'purple';
  delay?: number;
}

const colorClasses = {
  blue: 'from-[#00FFFF] to-[#9b4dff]',
  pink: 'from-[#FF00FF] to-[#9b4dff]',
  purple: 'from-[#9b4dff] to-[#FF00FF]',
};

const textGlowClasses = {
  blue: 'neon-text-blue',
  pink: 'neon-text-pink',
  purple: 'neon-text-purple',
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, color, delay = 0 }) => {
  return (
    <motion.div
      className={`p-[2px] rounded-xl bg-gradient-to-br ${colorClasses[color]} transition-all duration-300 hover:shadow-[0_0_20px_rgba(155,77,255,0.5)]`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="bg-[#0f0f18] rounded-lg p-3 sm:p-4 md:p-6 h-full">
        <div className="flex items-center justify-between">
          <p className="text-xs sm:text-sm md:text-base text-gray-400 font-semibold">{title}</p>
          <div className="text-xl sm:text-2xl">{icon}</div>
        </div>
        <p className={`mt-1.5 sm:mt-2 text-xl sm:text-2xl md:text-3xl font-bold ${textGlowClasses[color]} break-words`}>{value}</p>
      </div>
    </motion.div>
  );
};