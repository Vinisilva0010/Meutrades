import React from 'react';
import { Trade } from '../types';
import { motion } from 'framer-motion';

interface TradeCardProps {
  trade: Trade;
  onClick: () => void;
  onEdit: (e: React.MouseEvent) => void;
}

export const TradeCard: React.FC<TradeCardProps> = ({ trade, onClick, onEdit }) => {
  const isWin = trade.result > 0;
  const resultColor = isWin ? 'text-green-400' : 'text-red-500';
  const resultBorder = isWin ? 'from-green-500/50 to-cyan-500/50' : 'from-red-500/50 to-pink-500/50';
  const resultTextGlow = isWin ? 'shadow-[0_0_8px_#22c55e]' : 'shadow-[0_0_8px_#ef4444]';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`p-[2px] rounded-xl bg-gradient-to-r ${resultBorder} cursor-pointer group`}
    >
      <div className="bg-[#101018] p-3 sm:p-4 rounded-lg transition-colors duration-300 group-hover:bg-[#181820]">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold ${trade.type === 'Long' ? 'bg-green-900/50 text-green-300' : 'bg-red-900/50 text-red-300'}`}>
                {trade.type.toUpperCase()}
              </span>
              <span className="px-2 py-1 rounded-full text-[10px] sm:text-xs font-bold bg-purple-900/50 text-purple-300">
                {trade.leverage}x
              </span>
            </div>
            <p className="font-bold text-lg sm:text-xl neon-text-blue truncate">{trade.pair}</p>
            <p className="text-xs sm:text-sm text-gray-400 truncate">{trade.strategy}</p>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">Capital: ${trade.capital.toFixed(2)}</p>
          </div>
          <div className="text-right flex flex-col items-end flex-shrink-0">
             <p className={`font-bold text-xl sm:text-2xl ${resultColor} ${resultTextGlow}`}>
               {isWin ? '+' : ''}${trade.result.toFixed(2)}
             </p>
             <p className={`text-xs sm:text-sm ${resultColor} font-semibold`}>
               {isWin ? '+' : ''}{trade.resultPercentage.toFixed(2)}%
             </p>
             <p className="text-[10px] sm:text-xs text-gray-500 whitespace-nowrap mt-1">{new Date(trade.date).toLocaleDateString()}</p>
             <motion.button
                onClick={onEdit}
                className="mt-2 bg-purple-500/20 text-purple-300 hover:bg-purple-500/50 hover:text-white px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
             >
                Editar
             </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};